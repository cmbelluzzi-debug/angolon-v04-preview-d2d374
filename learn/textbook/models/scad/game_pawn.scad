// Angolon Plus — Board-game pawn (team tokens / the Seven board game). Units: mm.
h = 28; base_r = 11;
rotate_extrude($fn=64) polygon([[0,0],[base_r,0],[base_r,2.5],[7,4],[4.5,h*0.6],[6,h*0.66],[4,h*0.7],[0,h*0.7]]);
translate([0,0,h*0.7+5.5]) sphere(r=6.5,$fn=40);
