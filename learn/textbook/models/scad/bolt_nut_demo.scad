// Angolon Plus — Giant bolt and nut thread demonstrator (EDUCATIONAL; not a functional fastener). Units: mm.
d = 20; pitch = 4; length = 40; depth = 1.6; clearance = 0.6; head = 32;
module thread_profile(dd){ translate([depth/2,0]) circle(d=dd-depth,$fn=48); }
module screw(len,dd){ linear_extrude(height=len,twist=-360*len/pitch,slices=len*6) thread_profile(dd); }
// bolt
cylinder(d=head,h=8,$fn=6); translate([0,0,8]) screw(length,d);
// nut
translate([head+12,0,0]) difference(){ cylinder(d=head,h=12,$fn=6); translate([0,0,-0.01]) screw(12.02,d+clearance*2); }
