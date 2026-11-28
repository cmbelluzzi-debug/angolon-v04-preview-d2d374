// Angolon Plus — 20 mm measuring cube (first print + caliper practice). Units: mm.
s = 20;
difference(){ cube(s); for(t=[["X",[s/2,-0.01,s/2],[90,0,0]],["Y",[s+0.01,s/2,s/2],[90,0,90]],["Z",[s/2,s/2,s-0.6],[0,0,0]]]) translate(t[1]) rotate(t[2]) linear_extrude(1,center=true) text(t[0],size=9,halign="center",valign="center",font="Liberation Sans:style=Bold"); }
