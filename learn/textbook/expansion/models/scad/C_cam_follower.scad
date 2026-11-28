// AngolOn Expansion Pack C - NOT PHYSICALLY TESTED. Units mm. Parametric (edit top variables).
// Eccentric/heart cam + guide block with follower rod. Cam rotates on 5mm axle; follower rises/falls.
base_r=15; lift=10; thick=8; axle=5.4; rod=6; guide_h=40; $fn=72;
module cam(){ difference(){ linear_extrude(thick) union(){ circle(r=base_r); translate([lift/2,0]) circle(r=base_r-2); } translate([0,0,-1]) cylinder(d=axle,h=thick+2,$fn=40);} }
cam();
translate([50,0,0]) difference(){ translate([-10,-10,0]) cube([20,20,guide_h]); translate([0,0,-1]) cylinder(d=rod+0.5,h=guide_h+2,$fn=40); }
translate([80,0,0]) union(){ cylinder(d=rod,h=guide_h+10,$fn=40); translate([0,0,guide_h+10]) sphere(d=rod+4,$fn=40); }
