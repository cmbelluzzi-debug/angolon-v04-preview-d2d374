// Angolon Plus — Christmas star ornament with name (editable). Units: mm.
name = "LILI"; points = 5; r_outer = 32; r_inner = 14; thickness = 3; text_height = 1; text_size = 6.5; font = "Liberation Sans:style=Bold";
function star(n,ro,ri)=[for(i=[0:2*n-1]) let(r=(i%2==0)?ro:ri,a=90+i*180/n) [r*cos(a),r*sin(a)]];
difference(){ linear_extrude(thickness) offset(r=1.5) offset(delta=-1.5) polygon(star(points,r_outer,r_inner)); translate([0,r_outer-7,-1]) cylinder(d=3.5,h=thickness+2,$fn=30); }
translate([0,-2,thickness]) linear_extrude(text_height) text(name,size=text_size,font=font,halign="center",valign="center");
