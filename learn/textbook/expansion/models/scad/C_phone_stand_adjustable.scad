// AngolOn Expansion Pack C - NOT PHYSICALLY TESTED. Units mm. Parametric (edit top variables).
// Adjustable-angle phone/tablet stand: base with slot + back rest with 3 notch angles. Print 2 parts flat.
width=75; base_d=80; t=5; slot_w=14; rest_h=100; notches=[55,65,75]; $fn=40;
difference(){ cube([width,base_d,t]); translate([10,base_d*0.5,t-3]) cube([width-20,slot_w,3.5]); }
translate([0,0,0]) cube([width,4,18]);                       // front lip
translate([90,0,0]) difference(){ cube([width-22,rest_h,t]); for(i=[0:2]) translate([(width-22)/2,15+i*8,-1]) cylinder(d=3,h=t+2); }
