// Angolon Plus — Lever and fulcrum kit (beam with peg holes every 10 mm + triangular fulcrum). Units: mm.
beam_len = 160; beam_w = 14; beam_t = 5; hole_d = 4; step = 10;
difference(){ cube([beam_len,beam_w,beam_t]); for(x=[step:step:beam_len-step]) translate([x,beam_w/2,-1]) cylinder(d=hole_d,h=beam_t+2,$fn=20); }
translate([0,30,0]) rotate([90,0,0]) translate([0,0,-12]) linear_extrude(24) polygon([[0,0],[30,0],[15,22]]);
for(i=[0:3]) translate([10+i*14,60,0]) union(){ cylinder(d=12,h=6,$fn=30); cylinder(d=hole_d-0.4,h=12,$fn=20); } // 4 equal weights with pegs
