// AngolOn Expansion Pack C - NOT PHYSICALLY TESTED. Units mm. Parametric (edit top variables).
// Class-1 lever: beam + triangular fulcrum with pivot holes at several positions. Pin = 4mm filament/rod.
beam_len=160; beam_w=14; beam_t=6; hole_d=4.4; holes=7; fulcrum_h=30; $fn=40;
difference(){ cube([beam_len,beam_w,beam_t]);
 for(i=[0:holes-1]) translate([10+i*(beam_len-20)/(holes-1),beam_w/2,-1]) cylinder(d=hole_d,h=beam_t+2); }
translate([0,30,0]) difference(){ linear_extrude(beam_w) polygon([[0,0],[40,0],[20,fulcrum_h]]);
 translate([20,fulcrum_h-8,-1]) cylinder(d=hole_d,h=beam_w+2); }
// 4mm x 20mm pin
translate([60,30,0]) cylinder(d=4,h=20);
