// AngolOn Expansion Pack C - NOT PHYSICALLY TESTED. Units mm. Parametric (edit top variables).
// D6 die with pip dimples + round game tokens with number. Print die with 0.12mm layers if possible.
die=18; pip=2.2; tokens=6; tok_d=22; tok_t=3; $fn=32;
module pips(n){ p=die/4; pos=[[],[[0,0]],[[-p,-p],[p,p]],[[-p,-p],[0,0],[p,p]],[[-p,-p],[p,-p],[-p,p],[p,p]],[[-p,-p],[p,-p],[0,0],[-p,p],[p,p]],[[-p,-p],[p,-p],[-p,0],[p,0],[-p,p],[p,p]]];
 for(q=pos[n]) translate([q[0],q[1],die/2-pip*0.5]) sphere(r=pip); }
difference(){ cube(die,center=true);
 pips(1); rotate([180,0,0]) pips(6); rotate([90,0,0]) pips(2); rotate([-90,0,0]) pips(5); rotate([0,90,0]) pips(3); rotate([0,-90,0]) pips(4); }
for(i=[1:tokens]) translate([30+(i-1)*(tok_d+4),0,0]) difference(){ cylinder(d=tok_d,h=tok_t);
 translate([0,0,tok_t-0.8]) linear_extrude(1) text(str(i),size=10,halign="center",valign="center"); }
