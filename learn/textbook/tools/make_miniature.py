"""Convert an existing game-ready GLB character into a printable miniature (watertight STL/3MF/OBJ) on a round base.
Usage: python tools_make_miniature.py <in.glb> <out_basename> [height_mm=50] [pitch_mm=0.35]
Method: load static pose -> scale to height -> voxelise (fills thin/open parts) -> marching cubes -> smooth -> add base.
The original GLB is NOT modified."""
import sys,trimesh,numpy as np
from trimesh.voxel import creation
src,out=sys.argv[1],sys.argv[2]; H=float(sys.argv[3]) if len(sys.argv)>3 else 50; P=float(sys.argv[4]) if len(sys.argv)>4 else 0.35
sc=trimesh.load(src,force='scene')
m=sc.to_geometry() if hasattr(sc,'to_geometry') else sc.dump(concatenate=True)
# glTF is Y-up -> Z-up for printing
m.apply_transform(trimesh.transformations.rotation_matrix(np.pi/2,[1,0,0]))
m.apply_translation(-m.bounds[0]); m.apply_scale(H/m.extents[2]); m.apply_translation([-m.extents[0]/2,-m.extents[1]/2,0])
v=creation.voxelize(m,pitch=P).fill()
mc=v.marching_cubes; mc.apply_transform(v.transform)
trimesh.smoothing.filter_taubin(mc,iterations=8)
if len(mc.faces)>120000:
    mc=mc.simplify_quadric_decimation(face_count=120000)
mc.apply_translation([-mc.bounds[:,0].mean(),-mc.bounds[:,1].mean(),-mc.bounds[0][2]+2.5])
r=max(mc.extents[0],mc.extents[1])*0.55+3
base=trimesh.creation.cylinder(radius=r,height=3,sections=96); base.apply_translation([0,0,1.5])
try:
    import manifold3d
    full=trimesh.boolean.union([base,mc],engine='manifold')
except Exception as e:
    print('boolean failed, concatenating',e); full=trimesh.util.concatenate([base,mc])
full.export(out+'.stl'); full.export(out+'.obj'); full.export(out+'.3mf')
print(out,'watertight',full.is_watertight,'extents',np.round(full.extents,1),'vol cm3',round(full.volume/1000,2),'tris',len(full.faces))
