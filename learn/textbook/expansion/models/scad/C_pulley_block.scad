// AngolOn Expansion Pack C - NOT PHYSICALLY TESTED. Units mm. Parametric (edit top variables).
// Single pulley wheel + two-cheek frame. Axle = 5mm rod. Print wheel flat; frame plates flat.
wheel_d=40; groove=5; wheel_t=10; axle=5.4; frame_w=30; frame_h=60; plate_t=4; $fn=64;
module wheel(){ difference(){ rotate_extrude() translate([0,0]) polygon([[0,0],[wheel_d/2,0],[wheel_d/2-groove,wheel_t/2],[wheel_d/2,wheel_t],[0,wheel_t]]);
 translate([0,0,-1]) cylinder(d=axle,h=wheel_t+2); } }
module plate(){ difference(){ hull(){ translate([0,0]) cylinder(d=frame_w,h=plate_t); translate([0,frame_h]) cylinder(d=14,h=plate_t);} 
 translate([0,0,-1]) cylinder(d=axle,h=plate_t+2); translate([0,frame_h,-1]) cylinder(d=5,h=plate_t+2); } }
wheel(); translate([45,0,0]) plate(); translate([90,0,0]) plate();
