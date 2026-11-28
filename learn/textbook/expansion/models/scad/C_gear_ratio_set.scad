// AngolOn Expansion Pack C - NOT PHYSICALLY TESTED. Units mm. Parametric (edit top variables).
// Two meshing spur gears: ratio = teeth_b/teeth_a. Print with 0.2mm layers, 3 walls.
module_mm=3; teeth_a=12; teeth_b=24; thick=8; bore=5; clearance=0.25; $fn=48;
module gear(n){ r=module_mm*n/2; difference(){ union(){ cylinder(r=r-module_mm*0.9,h=thick);
 for(i=[0:n-1]) rotate(i*360/n) translate([r-module_mm*0.9,-module_mm*0.45+clearance/2,0]) cube([module_mm*1.9,module_mm*0.9-clearance,thick]); }
 translate([0,0,-1]) cylinder(d=bore,h=thick+2); } }
gear(teeth_a);
translate([module_mm*(teeth_a+teeth_b)/2+0.3,0,0]) rotate(180/teeth_b) gear(teeth_b);
// arrow marker on gear A for counting turns
translate([0,0,thick]) linear_extrude(0.6) translate([module_mm*teeth_a/2-5,-1]) square([4,2]);
