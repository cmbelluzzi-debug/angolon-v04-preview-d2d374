// Angolon Plus — Gear ratio demonstrator: two spur gears + base board (editable). Units: mm.
// Simplified trapezoid teeth: EDUCATIONAL model, not an engineering gear.
module_m = 2.5; teeth_a = 12; teeth_b = 24; thickness = 6; axle_d = 5.4; clearance = 0.25;
module gear(z){ r=module_m*z/2; ra=r+module_m; rf=r-1.25*module_m;
  difference(){ linear_extrude(thickness) union(){ circle(r=rf,$fn=z*4);
    for(i=[0:z-1]) rotate(i*360/z) polygon([[rf*cos(-180/z*0.55),rf*sin(-180/z*0.55)],[ra*cos(-180/z*0.22),ra*sin(-180/z*0.22)],[ra*cos(180/z*0.22),ra*sin(180/z*0.22)],[rf*cos(180/z*0.55),rf*sin(180/z*0.55)]]); }
    translate([0,0,-1]) cylinder(d=axle_d+clearance,h=thickness+2,$fn=30);
    translate([module_m*z/4,0,thickness-0.8]) cylinder(d=3,h=1,$fn=20); } } // marker dot to count turns
dist = module_m*(teeth_a+teeth_b)/2;
gear(teeth_a); translate([dist+0.3,0,0]) rotate(180/teeth_b) gear(teeth_b);
// base board with two axles (print separately: set show_base=true)
show_base = true;
if(show_base) translate([0,-module_m*teeth_b/2-20,0]) { translate([-15,-12,0]) cube([dist+30+module_m*teeth_b/2,24,4]); for(x=[0,dist+0.3]) translate([x,0,0]) cylinder(d=axle_d,h=4+thickness+2,$fn=30); }
