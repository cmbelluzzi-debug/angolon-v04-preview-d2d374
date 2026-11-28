// Angolon Plus — Snowflake ornament (editable: arms, branch length). Units: mm.
arms = 6; arm_len = 30; arm_w = 3; branch_len = 9; thickness = 2.4;
module arm(){ translate([0,-arm_w/2]) square([arm_len,arm_w]); for(p=[0.45,0.72]) translate([arm_len*p,0]) for(s=[-1,1]) rotate(s*50) translate([0,-arm_w/2*0.8]) square([branch_len*(1.15-p),arm_w*0.8]); }
difference(){ linear_extrude(thickness) union(){ circle(d=12,$fn=6); for(i=[0:arms-1]) rotate(i*360/arms) arm(); translate([arm_len,0]) circle(d=7,$fn=30);} translate([arm_len,0,-1]) cylinder(d=3.2,h=thickness+2,$fn=30); }
