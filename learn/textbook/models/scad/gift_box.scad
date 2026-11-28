// Angolon Plus — Small gift box with lid (personalised). Units: mm.
size = 45; height = 30; wall = 1.6; lid_h = 10; tol = 0.35; initial = "A";
difference(){ cube([size,size,height]); translate([wall,wall,wall]) cube([size-2*wall,size-2*wall,height]); }
translate([size+10,0,0]) { difference(){ cube([size+2*wall+2*tol,size+2*wall+2*tol,lid_h]); translate([wall,wall,wall]) cube([size+2*tol,size+2*tol,lid_h]); }
 translate([(size+2*wall+2*tol)/2,(size+2*wall+2*tol)/2,0]) mirror([1,0,0]) translate([0,0,-0.01]) linear_extrude(0.6) text(initial,size=20,halign="center",valign="center",font="Liberation Sans:style=Bold"); }
