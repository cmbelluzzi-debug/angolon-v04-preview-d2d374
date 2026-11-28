// AngolOn Expansion Pack C - NOT PHYSICALLY TESTED. Units mm. Parametric (edit top variables).
// Planets at 1:1 billion scale shrunk: diameter_mm = real_km / scale_km_per_mm. Sun omitted (too large) - printed as a size note.
scale_km_per_mm=2500; $fn=48;
names=["Mercury","Venus","Earth","Mars","Jupiter","Saturn","Uranus","Neptune"];
diam_km=[4879,12104,12742,6779,139820,116460,50724,49244];
for(i=[0:7]) {
  d=diam_km[i]/scale_km_per_mm; echo(names[i],d);
  translate([ [0,8,22,36,48,100,160,205][i],0,0]) { sphere(d=d); } }
// A flat label plate is recommended instead of text (sphere sizes: Earth ~5.1mm, Jupiter ~56mm).
