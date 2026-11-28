// Angolon Plus — Parametric name tag / key tag (editable). Units: mm.
name = "ANNA";          // change the name
width = 70; height = 22; thickness = 3; text_height = 1.2; corner = 4; hole_d = 5;
text_size = 10; font = "Liberation Sans:style=Bold";
module plate(){ hull(){ for(x=[corner,width-corner]) for(y=[corner,height-corner]) translate([x,y,0]) cylinder(r=corner,h=thickness,$fn=40);} }
difference(){ plate(); translate([corner+3,height/2,-1]) cylinder(d=hole_d,h=thickness+2,$fn=40); }
translate([width/2+4,height/2,thickness]) linear_extrude(text_height) text(name,size=text_size,font=font,halign="center",valign="center");
