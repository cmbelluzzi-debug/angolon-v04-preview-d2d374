/* Hungarian HELP layer (V5). English stays the main text; when HU is selected, a Hungarian help line follows
   goals, instructions, demos, quizzes, teacher guidance and safety text. Passages, vocabulary, questions, answers and narration stay English.
   To add a lesson: add an entry under lessons[ID] (t = title, st = subtitle, o = goal) and, optionally, s[sectionId] for a section-specific help line.
   Never put quiz answers in these texts. */
window.AP_HU = {
lessons: {
'AP-A-01':{t:'Üdvözlünk az Angolon Plusban',st:'Hogyan működik ez a tankönyv, és a tanulási térképed',o:'Találd meg az angol szintedet, válassz tanulási útvonalat, és tűzz ki egy valódi célt, amit 4 hét múlva be tudsz mutatni.'},
'AP-A-02':{t:'Magyarázd el, hogyan működik',st:'Az utasítások és bemutatók nyelve',o:'Adj világos szóbeli utasításokat, és mondj egy perces magyarázatot egy szerkezetről sorrendet jelző szavakkal és a jelen idejű szenvedő szerkezettel.'},
'AP-B-01':{t:'Mérj úgy, mint egy mérnök',st:'Vonalzó, tolómérő és tűrés',o:'Mérj meg tárgyakat 0,1 mm pontossággal tolómérővel, jegyezd fel helyesen a méreteket, és értsd meg, miért fontos a tűrés a 3D nyomtatásnál.'},
'AP-B-BL1':{t:'3D nyomtató biztonság és felügyelt használat',st:'Bambu Lab 1. szint, biztonsági tanúsítvány',o:'Magyarázd el a 3D nyomtató fő veszélyeit és az osztálytermi szabályokat, és teljesítsd a biztonsági ellenőrzést a tanúsítványhoz.'},
'AP-B-BL2':{t:'Ismerd meg a P1S-t: részek és feladatuk',st:'Bambu Lab 1. szint',o:'Nevezd meg a P1S és az AMS fő részeit, és magyarázd el angolul, mi az egyes részek feladata.'},
'AP-B-BL3':{t:'Az ötlettől a nyomtatásig: CAD, STL, 3MF és Bambu Studio',st:'Bambu Lab 2. szint',o:'Tervezz egy egyszerű tárgyat CAD programban, exportáld, nyisd meg a Bambu Studióban, és készíts nyomtatható fájlt.'},
'AP-B-BL4':{t:'Szeletelési döntések: rétegek, kitöltés, falak, támaszok, tájolás',st:'Bambu Lab 2. szint',o:'Válaszd ki egy tárgyhoz a rétegmagasságot, a kitöltést, a falakat, a támaszokat és a tájolást, és jósold meg, hogyan változtatja meg ez az időt, az erősséget és a minőséget.'},
'AP-B-BL5':{t:'Filament, AMS színek, idő és anyag becslése',st:'Bambu Lab 3. szint',o:'Válassz megfelelő filamentet, tervezz meg egy többszínű AMS nyomtatást, és becsüld meg a nyomtatási időt, a grammot és a költséget nyomtatás előtt.'},
'AP-B-BL6':{t:'Hibaelhárítás, karbantartás és minőségellenőrzés',st:'Bambu Lab 3-4. szint',o:'Fotó alapján állapítsd meg a gyakori nyomtatási hibákat, válaszd ki a jó megoldást, és értsd meg a hivatalos karbantartási ütemtervet.'},
'AP-C-01':{t:'Bicikli fogaskerekek és lánc',st:'Miért könnyű az egyik áttétel, és miért gyors a másik',o:'Magyarázd el, hogyan változtatja a fogaskerék mérete a sebességet és az erőkifejtést, számolj áttételi arányt, és végezz felügyelt lánc-ellenőrzést egy valódi biciklin.'},
'AP-C-02':{t:'Csavarok, anyák és csavaranyák',st:'A menet tartja össze a világot',o:'Ismerd fel a gyakori rögzítőelemeket, válaszd ki a megfelelő szerszámot, és húzd meg vagy lazítsd ki őket helyesen (jobbra szoros, balra laza).'},
'AP-C-03':{t:'Zsanérok és háztartási szerkezetek',st:'Ajtók, szekrények és a nyikorgás megszüntetése',o:'Nevezd meg a zsanér részeit, magyarázd el, hogyan forog, és biztonságosan javíts meg egy nyikorgó vagy laza szekrényajtót.'},
'AP-D-01':{t:'Egy karakter, sok felhasználás',st:'Játékra kész, nyomtatható, csontvázas: mi a különbség?',o:'Magyarázd el a különbséget a játékra kész, nyomtatható, textúrázott, csontvázas és paraméteres 3D modellek között, és kövesd végig, hogyan lett egy TITAN Awakens karakterből nyomtatható miniatűr.'},
'AP-D-02':{t:'Okosan és biztonságosan az MI-vel',st:'Kérdezz, ellenőrizz, hivatkozz',o:'Használj MI-asszisztenst felelősen: fogalmazz világos kérést, ellenőrizd a választ megbízható forrással, védd a személyes adatokat, és mondd el, ha az MI segített.'},
'AP-E-01':{t:'Bobül karaktertervező stúdió',st:'A történettől a rajzon át a miniatűrig',o:'Készíts karakterkártyát egy új Bobül polgárról Novarában: külső, képesség, hang és történet. Tervezd meg rajzként, hangos mondatként és nyomtatható miniatűrként.'},
'AP-E-02':{t:'A jövő hét: különböző képességek, egy csapat',st:'Csapatmunka bobülosan',o:'Alakíts hét szerepből álló projektcsapatot különböző képességekkel, állapodjatok meg a tervben angolul, és osszátok el igazságosan a munkát.'},
'AP-F-01':{t:'Árazd be jól',st:'Mennyibe kerül valójában egy 3D nyomtatott termék?',o:'Számold ki egy nyomtatott termék anyag-, energia- és időköltségét, állapíts meg tisztességes árat, és mutasd be az értékét angolul.'},
'AP-G-01':{t:'Emelők: többet emelj kevesebb erővel',st:'A támaszpont a titok',o:'Hozz egyensúlyba egy emelőt az erő × távolság = teher × távolság szabály szerint, és találj emelőket a hétköznapi eszközökben.'},
'AP-X-01':{t:'Karácsonyi alkotóműhely',st:'Készíts tartalmas ajándékokat, 4 alkalom',o:'Tervezz, nyomtass és adj át egy személyre szabott ajándékot, közben gyakorold a mérést, a CAD-et, az angolt és a csapatmunkát, szerény nyomtatási idővel és filamenttel.'}
},
comp: {
'pathway-picker':'Koppints egy útvonalra, és megnézheted a benne lévő leckéket. Az útvonalak átfedik egymást.',
'level-check':'Válaszolj nyolc rövid kérdésre. Ez csak gyors tájékoztatás, a tanárod a teljes szintfelmérőt használja.',
'sequence-sorter':'A lépések összekeveredtek. Koppints rájuk a helyes sorrendben.',
'ruler-trainer':'A vonalzón megjelenik egy piros vonal. Olvasd le a mérést milliméterben, és írd be. Próbáld ki több mérettel is.',
'hazard-spotter':'Koppints a nyomtató képén az egyes veszélyekre, és megtudod a hozzájuk tartozó szabályt.',
'parts-explorer':'Koppints a nyomtató egyes részeire, és meghallod a nevüket és a feladatukat.',
'format-sorter':'Soroljd be az egyes fájltípusokat a megfelelő dobozba.',
'slicer-sim':'Mozgasd a csúszkákat, és figyeld, hogyan változik a becsült idő, a gramm és az erősség. Ez egy egyszerűsített oktatási modell.',
'filament-chooser':'Válaszd ki a tárgyat és a felhasználási módját. A segéd anyagot javasol, és megmagyarázza, miért.',
'trouble-matcher':'Párosítsd össze az egyes hibákat a legvalószínűbb okkal és megoldással.',
'gear-sim':'Változtasd meg a fogak számát! Figyeld meg, hányszor fordul körbe a kisebb fogaskerék, miközben a nagyobb fogaskerék egy teljes fordulatot tesz. Ez az érték az áttételi arány.',
'thread-demo':'Forgasd a csavart az óramutató járásával megegyező irányba a meghúzáshoz, ellenkező irányba a lazításhoz. Figyeld meg, merre mozdul az anya.',
'hinge-demo':'Húzd a csúszkát az ajtó kinyitásához, és figyeld a szöget. A legtöbb szekrényajtó körülbelül 95 és 110 fokig nyílik.',
'model-viewer':'Forgasd el a modellt ujjal vagy egérrel. Nézd meg minden oldalról, és olvasd el az angol leírást.',
'ai-sorter':'Sorold be az egyes helyzeteket: jó vagy kockázatos az MI használata?',
'character-card':'Válassz nevet, képességet, külsőt és hangot. A kártya kitöltődik, ahogy választasz. Utána mondd el hangosan a karaktered történetét angolul.',
'team-builder':'Húzz egy szerepet mind a hét helyre. Minden projektnek más-más képességű emberekre van szüksége.',
'cost-calculator':'Írd be a grammot, a filament árát, a nyomtatási időt és a saját időd. Megjelenik a költség és egy javasolt ár.',
'lever-sim':'Mozgasd a támaszpontot és a súlyokat. Amikor az erő szorozva a távolsággal egyenlő a teher szorozva a távolsággal, az emelő egyensúlyba kerül.',
'schedule-planner':'Add hozzá az osztály munkáit. A tervező elrendezi őket a nyomtatólapokon, és kiírja az összidőt és a grammot.'
},
gen: {
text:'Olvasd el a szöveget angolul, és hallgasd meg a ▶ gombbal. Ha egy szót nem értesz, nézd meg a Szavak fülön.',
steps:'Kövesd a lépéseket sorban. Koppints egy lépésre, ha elkészültél vele.',
speak:'Mondd ki hangosan angolul a kérdésekre adott válaszodat. Nincs rossz válasz, a beszéd gyakorlása számít. Használd az időzítőt.',
make:'Nézd meg a 3D modellt, forgasd el, és olvasd el az angol leírást. A fájlokat letöltheted.',
interactive:'Próbáld ki az interaktív részt: koppints, húzz vagy írj be értékeket, és figyeld meg, mi történik.',
safety:'Biztonság: mindig olvasd el, és tartsd be. Nyomtatóval és szerszámmal csak felnőtt felügyeletével dolgozz.',
words:'Koppints a ▶ gombra, és hallgasd meg a szavakat. A gombbal átmásolhatod őket az AngolOn Wordsbe (angol = magyar formában).',
quiz:'Válaszolj az angol kérdésekre. Minden válasz után kapsz visszajelzést és magyarázatot angolul. A „Próbáld újra” gombbal újrakezdheted.',
show:'Mutasd meg, mit tudsz: mondd el angolul a beszédfeladatokat, végezd el a gyakorlatokat, és próbáld ki a kihívást. A végén jelöld késznek a leckét.',
teacher:'Tanári nézet: a tanári útmutató, a diákoknak szóló utasítások, az előzetes ismeretek és a válaszkulcs a tanárnak szól. A diákoknak a Lecke fület mutasd.',
goal:'Cél'
}
};
