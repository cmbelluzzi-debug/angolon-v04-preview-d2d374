// Angolon Plus — Achievement badge token (coin). Change label/icon letter. Units: mm.
label = "SAFETY"; icon = "S"; d = 40; t = 3.2; rim = 2;
difference(){ cylinder(d=d,h=t,$fn=80); translate([0,0,t-0.8]) cylinder(d=d-2*rim,h=1,$fn=80); translate([0,d/2-4.5,-1]) cylinder(d=3.5,h=t+2,$fn=24); }
translate([0,2,t-0.8]) linear_extrude(1.6) text(icon,size=14,halign="center",valign="center",font="Liberation Sans:style=Bold");
translate([0,-11,t-0.8]) linear_extrude(1.2) text(label,size=4.2,halign="center",valign="center",font="Liberation Sans:style=Bold");
