// AngolOn Expansion Pack C - NOT PHYSICALLY TESTED. Units mm. Parametric (edit top variables).
// Fraction bars: a 1-whole bar and bars split into 2,3,4,5,6,8 parts (grooved). Same total length for comparison.
bar_len=120; h=12; t=4; parts=[1,2,3,4,5,6,8]; gap=3;
for(k=[0:len(parts)-1]) translate([0,k*(h+gap),0]) { cube([bar_len,h,t]);
 for(j=[1:parts[k]-1]) translate([j*bar_len/parts[k]-0.4,0,t-1.2]) cube([0.8,h,1.3]);
 translate([2,h/2,t]) linear_extrude(0.8) text(parts[k]==1?"1":str("1/",parts[k]),size=5,valign="center"); }
