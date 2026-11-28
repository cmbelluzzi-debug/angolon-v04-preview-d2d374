// Angolon Plus — Hinge demonstrator: two leaves + pin (print flat, assemble). EDUCATIONAL. Units: mm.
leaf=30; w=40; t=3; knuckle_d=8; pin_d=3; tol=0.4; n=5;
module leaf(odd){ difference(){ union(){ cube([leaf,w,t]); for(i=[0:n-1]) if(i%2==odd) translate([0,i*w/n+(tol/2),knuckle_d/2]) rotate([-90,0,0]) cylinder(d=knuckle_d,h=w/n-tol,$fn=30);} translate([0,-1,knuckle_d/2]) rotate([-90,0,0]) cylinder(d=pin_d+tol,h=w+2,$fn=20); for(y=[10,30]) translate([leaf*0.65,y,-1]) cylinder(d=3.5,h=t+2,$fn=20);} }
leaf(0); translate([-5,0,0]) mirror([1,0,0]) leaf(1); translate([-20,-15,0]) cube([w+4,pin_d-0.2,pin_d-0.2]);
