/* model-viewer: tiny dependency-free WebGL viewer for binary STL previews.
   Previews are stored as models/preview/<id>.js → window.AP_MODELS[id] = "<base64 binary STL>"
   (script files load from file:// where fetch() is blocked). Drag to rotate, pinch/wheel to zoom. */
(function(){
const {h} = AP; window.AP_MODELS = window.AP_MODELS || {};
function loadScript(src){ return new Promise((res,rej)=>{ const s=document.createElement('script'); s.src=src; s.onload=res; s.onerror=()=>rej(new Error('cannot load '+src)); document.head.append(s); }); }
function parseSTL(b64){ const bin=atob(b64), buf=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) buf[i]=bin.charCodeAt(i);
  const dv=new DataView(buf.buffer); const n=dv.getUint32(80,true); const pos=new Float32Array(n*9), nor=new Float32Array(n*9);
  for(let i=0;i<n;i++){ const o=84+i*50; const nx=dv.getFloat32(o,true),ny=dv.getFloat32(o+4,true),nz=dv.getFloat32(o+8,true);
    for(let v=0;v<3;v++){ for(let c=0;c<3;c++){ pos[i*9+v*3+c]=dv.getFloat32(o+12+v*12+c*4,true); } nor[i*9+v*3]=nx; nor[i*9+v*3+1]=ny; nor[i*9+v*3+2]=nz; } }
  let mn=[1e9,1e9,1e9], mx=[-1e9,-1e9,-1e9]; for(let i=0;i<pos.length;i+=3) for(let c=0;c<3;c++){ mn[c]=Math.min(mn[c],pos[i+c]); mx[c]=Math.max(mx[c],pos[i+c]); }
  return {pos,nor,center:mn.map((v,c)=>(v+mx[c])/2),size:Math.max(mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2])}; }
function mat4(){ return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]); }
function mul(a,b){ const o=new Float32Array(16); for(let i=0;i<4;i++) for(let j=0;j<4;j++){ let s=0; for(let k=0;k<4;k++) s+=a[k*4+j]*b[i*4+k]; o[i*4+j]=s; } return o; }
function rotX(t){ const c=Math.cos(t),s=Math.sin(t); return new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]); }
function rotZ(t){ const c=Math.cos(t),s=Math.sin(t); return new Float32Array([c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]); }
function persp(f,a,n,fa){ const t=1/Math.tan(f/2); return new Float32Array([t/a,0,0,0,0,t,0,0,0,0,(fa+n)/(n-fa),-1,0,0,2*fa*n/(n-fa),0]); }
function viewer(canvas, mesh){
  const gl=canvas.getContext('webgl'); if(!gl) throw new Error('WebGL not available');
  const vs=`attribute vec3 p;attribute vec3 n;uniform mat4 M;uniform mat4 P;varying vec3 vn;void main(){vn=mat3(M)*n;gl_Position=P*M*vec4(p,1.0);}`;
  const fs=`precision mediump float;varying vec3 vn;void main(){float l=max(dot(normalize(vn),normalize(vec3(0.4,0.6,0.8))),0.0);vec3 c=vec3(0.18,0.55,0.62);gl_FragColor=vec4(c*(0.35+0.75*l),1.0);}`;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o;}; const pr=gl.createProgram(); gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs)); gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs)); gl.linkProgram(pr); gl.useProgram(pr);
  const buf=(data,name)=>{ const b=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,b); gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW); const l=gl.getAttribLocation(pr,name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l,3,gl.FLOAT,false,0,0); };
  buf(mesh.pos,'p'); buf(mesh.nor,'n'); gl.enable(gl.DEPTH_TEST);
  let rx=-1.1, rz=0.6, zoom=1, drag=null;
  function draw(){ const w=canvas.clientWidth, hh=canvas.clientHeight; canvas.width=w*devicePixelRatio; canvas.height=hh*devicePixelRatio; gl.viewport(0,0,canvas.width,canvas.height); gl.clearColor(0.97,0.98,1,1); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const s=2.3/mesh.size*zoom; const T=new Float32Array([s,0,0,0,0,s,0,0,0,0,s,0,-mesh.center[0]*s,-mesh.center[1]*s,-mesh.center[2]*s,1]);
    let M=mul(rotZ(rz),T); M=mul(rotX(rx),M); M[14]-=3; gl.uniformMatrix4fv(gl.getUniformLocation(pr,'M'),false,M); gl.uniformMatrix4fv(gl.getUniformLocation(pr,'P'),false,persp(0.8,w/hh,0.1,50)); gl.drawArrays(gl.TRIANGLES,0,mesh.pos.length/3); }
  canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY]; canvas.setPointerCapture(e.pointerId);}; canvas.onpointerup=()=>drag=null;
  canvas.onpointermove=e=>{ if(!drag) return; rz+=(e.clientX-drag[0])*0.01; rx+=(e.clientY-drag[1])*0.01; drag=[e.clientX,e.clientY]; draw(); };
  canvas.onwheel=e=>{ e.preventDefault(); zoom*=e.deltaY<0?1.1:0.9; draw(); }; draw(); return draw;
}
AP.register('model-viewer', (el, {models}) => {
  const list=(models||[]).map(m=>m.includes('/')? m.split('/').pop().replace(/\.(stl|glb)$/,''):m);
  const canvas=h('canvas',{style:'width:100%;height:340px;border-radius:14px;background:#f7f9ff;touch-action:none'}); const cap=h('p',{class:'meta'});
  const img=h('img',{alt:'',style:'display:none;width:100%;max-height:340px;object-fit:contain;border-radius:14px;background:#f7f9ff'});
  const T=(en,hu)=>((window.AP&&AP.lang&&AP.lang()==='hu')||document.documentElement.lang==='hu')?hu:en;
  const show=async id=>{ cap.textContent=T('Loading ','Betöltés: ')+id.replace(/_/g,' ')+'…';
    const m=(AP_DATA.models||[]).find(x=>x.id===id||(x.path||'').includes(id));
    try{ if(!AP_MODELS[id]) await loadScript('models/preview/'+id+'.js'); if(!canvas.getContext('webgl')) throw new Error('WebGL');
      canvas.style.display=''; img.style.display='none'; viewer(canvas, parseSTL(AP_MODELS[id]));
      cap.textContent=(m?m.title:id.replace(/_/g,' '))+T(' — drag to rotate, wheel to zoom. Simplified preview: download the STL/3MF file for printing.',' — húzással forgathatod, görgővel nagyíthatod. Egyszerűsített előnézet: nyomtatáshoz töltsd le az STL/3MF fájlt.'); }
    catch(e){ // fallback: rendered picture of the same model
      const png='models/png/'+id.replace(/_50mm$/,'')+'.png'; img.onerror=()=>{ img.style.display='none'; cap.textContent=T('No preview for this model. The download still works.','Ehhez a modellhez nincs előnézet. A letöltés működik.'); };
      img.src=png; img.style.display='block'; canvas.style.display='none';
      cap.textContent=(m?m.title:id.replace(/_/g,' '))+T(' — picture preview (interactive 3D view not available in this browser).',' — képes előnézet (az interaktív 3D nézet ebben a böngészőben nem érhető el).'); } };
  el.append(h('div',{class:'row'}, list.map(id=>h('button',{class:'btn small alt',onclick:()=>show(id)},id.replace(/_/g,' ')))), canvas, img, cap); show(list[0]);
});
})();
