// Angolon Plus — Personal phone stand (gift project). Side profile extruded across the width. Units: mm.
width = 70; t = 5; base = 85; back_h = 95; angle = 62; lip = 14; label = "ANGOLON";
module profile(){
  // base plate
  square([base,t]);
  // front lip
  translate([0,0]) square([t,lip]);
  // ledge depth 12 mm then the angled back rest
  translate([t+12,0]) rotate(90-angle) square([t,back_h]);   // tilted back rest
  // brace from back rest to rear of base
  hull(){ translate([base-t,0]) square([t,t]); translate([t+12+back_h*0.55*cos(angle)-2,back_h*0.55*sin(angle)]) circle(d=t,$fn=20); }
}
rotate([90,0,0]) translate([0,0,-width]) difference(){ linear_extrude(width) profile(); }
translate([base/2+10,width/2,t]) linear_extrude(1) text(label,size=6,halign="center",valign="center",font="Liberation Sans:style=Bold");
