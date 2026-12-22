// Batch 9: the remaining reactions with a settled mechanism and no equivalent card.
const {C}=require('./lib.cjs');
const {nu,lg,ink}=C;
const {tri,step,answer,add,formula}=require('./cards6.cjs');
const {S,pi,back,leave,below,depro}=require('./cards7.cjs');
const twoLine=(h,a,b,cap,z=28)=>({h,cap,H:128,end:1,d(g){g.text(a,360,50,z,ink,'middle',true);g.text(b,360,94,z,ink,'middle',true)}});

/* 1-2 metals: electron counts at a surface */
add('alkoxide-sodium','Alcohol to alkoxide with sodium','Ethanol + Na',[
 step('Sodium gives an electron','Na becomes Na^+. The O–H pair stays on oxygen and H takes the electron from sodium. This happens at the metal surface and is simplified.',170,g=>{
  const na=g.at(130,110,'Na','f',nu),p=g.rad(na,0,36,nu),h=g.at(330,110,'H'),o=g.at(460,110,'OC2H5','f',lg),m=g.b(h,o);g.fh([p[0],p[1]-3],[312,98],22);g.ar([m.x,m.y+9],[462,138],-20);},['','C2H5O^− Na^+ + H•']),
 step('Two H atoms join','Each gives one electron to the new H–H bond, and H2 bubbles off.',142,g=>{const a=g.at(290,85,'H'),b=g.at(430,85,'H'),p=g.rad(a,0,26),q=g.rad(b,180,26);g.fh([p[0],p[1]-3],[353,60],12);g.fh([q[0],q[1]-3],[367,60],-12,-1);}),
 answer('Net change','2 C2H5OH + 2 Na → 2 C2H5ONa + H2','Sodium ethoxide. Potassium reacts in the same way.')
 ],'The O–H bond breaks, not the C–O bond, so the alcohol acts as an acid.','Reactivity falls from primary to secondary to tertiary alcohols, because alkyl groups make the alkoxide less stable in solution.');
add('grignard-formation','Making a Grignard reagent','Bromoethane + Mg, dry ether',[
 step('Magnesium breaks the C–Br bond','Half-headed arrows move one electron each. This happens at the metal surface, so the drawing is a simplified model.',160,g=>{
  const r=g.at(170,110,'CH3CH2','l'),b=g.at(310,110,'Br','f',lg),k=g.at(490,110,'Mg','f',nu),m=g.b(r,b),p=g.lp(k,180,42,nu);
  g.fh([m.x-6,m.y-9],[174,82],-16,-1);g.fh([m.x+6,m.y-9],[372,84],28,1);g.fh([p[0],p[1]-7],[390,84],-12,-1);},['','CH3CH2• + •MgBr']),
 step('The two radicals join','Each gives one electron to the new C–Mg bond.',142,g=>{const a=g.at(265,85,'CH3CH2','l'),b=g.at(455,85,'MgBr','f',nu),p=g.rad(a,0,54),q=g.rad(b,180,34,nu);g.fh([p[0],p[1]-3],[364,58],10);g.fh([q[0],q[1]-3],[378,58],-10,-1);}),
 answer('Net change','CH3CH2Br + Mg → CH3CH2MgBr','Ethylmagnesium bromide. Aryl bromides react in the same way.')
 ],'Carbon was δ+ next to Br. Next to Mg it is δ−, so it can now attack C=O groups.',['Ether molecules hold the reagent in solution by bonding to Mg through oxygen.','The ether must be dry, because water turns the reagent into an alkane.','A few radicals meet each other instead, which gives some butane.']);

/* 3-5 carbonyl compounds */
add('stephen-reduction','Stephen reduction','Ethanenitrile: 1. SnCl2 / HCl  2. H2O',[
 step('Nitrogen takes up H^+','This makes the C≡N carbon easier to reduce.',150,g=>{const a=g.at(120,95,'H3C','l'),c=g.at(220,95,'C'),n=g.at(320,95,'N','f',nu),h=g.at(450,95,'H'),x=g.at(560,95,'Cl','f',lg);g.b(a,c);tri(g,c,n);const m=g.b(h,x);g.ar(g.lp(n,0,27,nu),[431,93],18);g.ar([m.x,m.y+9],[566,123],-18);},['','− Cl^−']),
 step('SnCl2 gives two electrons','Sn(II) becomes Sn(IV). This line is a net count of electrons, not a picture of each step.',142,formula('CH3C≡NH^+ + 2 e^− + 2 H^+ → CH3CH=NH2^+','SnCl2 + 2 Cl^− → SnCl4 + 2 e^−',28),['','iminium salt']),
 step('Water attacks the iminium ion','The C=N π pair moves to nitrogen.',300,g=>{const a=S(g,{u:['NH2',2,lg],l:['H3C'],r:['H']});g.ch('+',418,20,lg);below(g,'OH2','');g.ar([a.mu.x-10,a.mu.y],[a.u.x-21,a.u.y+14],20);}),
 step('A proton moves from O to N','Water carries it across.',142,formula('CH3CH(OH2^+)–NH2 → CH3CH(OH)–NH3^+')),
 step('Ammonia leaves','An OH lone pair makes C=O.',250,g=>{const a=S(g,{u:['OH',1,nu],l:['H3C'],r:['NH3',1,lg],d:['H']},330);g.ch('+',466,114,lg);back(g,a.u,a.mu);leave(g,a.mr,a.r);},['','− NH3']),
 step('The last proton is lost','Ammonia takes it.',142,formula('CH3CH=OH^+ + NH3 → CH3CHO + NH4^+')),
 twoLine('Net change','CH3CN + SnCl2 + 3 HCl + H2O','→ CH3CHO + SnCl4 + NH4Cl','Ethanal. Benzonitrile gives benzaldehyde in the same way.')
 ],'Reduction stops at the iminium salt, and water then turns C=N into C=O.','The iminium salt separates as a solid tin chloride complex, which protects it from more reduction.');
add('organocadmium','Ketone from an acyl chloride','Ethanoyl chloride + (CH3)2Cd',[
 step('Making the reagent','A Grignard reagent swaps its alkyl groups with cadmium chloride.',142,formula('2 CH3MgBr + CdCl2 → (CH3)2Cd + 2 MgBrCl')),
 step('The methyl group attacks C=O','The C–Cd pair makes the new C–C bond, and the C=O π pair moves to oxygen.',300,g=>{
  const k=g.at(150,150,'H3CCd','l',nu),n=g.at(262,150,'CH3','f',nu),m=g.b(k,n),c=g.at(440,150,'C'),o=g.at(440,56,'O','f',lg),q=g.b(c,o,2);g.b(c,g.at(548,150,'CH3'));g.b(c,g.at(440,242,'Cl','f',lg));
  g.ar([m.x,m.y-9],[416,140],38);pi(g,q,o);},['','CH3Cd^+']),
 step('Chloride leaves','C=O reforms. Cadmium takes up the chloride.',260,g=>{const a=S(g,{u:['O',1,lg],l:['H3C'],r:['Cl',1,lg],d:['CH3',1,nu]},340);g.ch('−',370,22,lg);back(g,a.u,a.mu);leave(g,a.mr,a.r);},['','− Cl^−']),
 answer('Net change','2 CH3COCl + (CH3)2Cd → 2 CH3COCH3 + CdCl2','Propanone. Both methyl groups on cadmium can be used.',27)
 ],'The C–Cd bond is less polar than C–Mg, so the reagent is too weak to attack the ketone and the reaction stops there.',['Compare: a Grignard reagent attacks the ketone again and gives a tertiary alcohol.','The attack is drawn in a simple form. Cadmium may also bond to the oxygen of C=O.']);
add('acid-borane','Carboxylic acid to alcohol with BH3','ArCOOH + BH3 in THF, then H2O (Ar = 4-nitrophenyl)',[
 step('The O–H hydrogen leaves as H2','One H comes from the acid and one from boron.',142,formula('ArCOOH + BH3 → ArCOO–BH2 + H2')),
 step('The C=O oxygen bonds to boron','Boron has an empty orbital and accepts the lone pair. A second BH3 is drawn.',245,g=>{S(g,{u:['O',2,nu],l:['Ar'],r:['OBH2']},300,160);const b=g.at(470,66,'BH3','f',lg);g.ar(g.lp({x:300,y:66},0,27,nu),[448,64],20);}),
 step('Hydride moves from B to C','The B–H pair makes the new C–H bond, and the C=O π pair moves to oxygen.',285,g=>{
  const c=g.at(270,150,'C'),o=g.at(270,56,'O','f',nu),b=g.at(420,56,'BH2','f',lg),h=g.at(420,150,'H'),q=g.b(c,o,2);g.b(g.at(162,150,'Ar'),c);g.b(c,g.at(270,244,'OBH2'));g.b(o,b);const m=g.b(b,h);g.ch('+',242,24,nu);g.ch('−',492,24,lg);
  g.ar([m.x-8,m.y],[296,143],22);g.ar([q.x-10,q.y],[245,68],20);}),
 step('An aldehyde forms and is reduced','An O–B group leaves carbon and gives ArCHO. BH3 reduces it at once in the same way.',142,formula('ArCH(OBH2)2 → ArCHO → ArCH2O–B')),
 step('Water frees the alcohol','The O–B bond is broken in the work-up.',142,formula('ArCH2O–B + H2O → ArCH2OH + HO–B')),
 answer('Net change','ArCOOH + 4 [H] → ArCH2OH + H2O','4-Nitrobenzyl alcohol. The NO2 group is not changed. 4 [H] represents four reducing equivalents. Two hydrides form the two new C–H bonds. Water supplies the O–H proton during work-up.',28)
 ],'BH3 looks for electrons, so it reacts quickly with COOH and leaves NO2 alone.',['Compare: LiAlH4 also reduces COOH but can attack the NO2 group. NaBH4 does not reduce COOH.','The exact order of the first steps is still discussed.']);

/* 6 nitro reduction */
add('nitro-reduction','Nitrobenzene to aniline','Nitrobenzene: 1. Sn / HCl  2. NaOH',[
 step('Tin supplies the electrons','The acid supplies H^+. The lines with e^− below are net counts, since the transfer is at the metal surface.',142,formula('Sn → Sn^{4+} + 4 e^−')),
 step('Two electrons and two H^+ add','Both oxygen atoms now carry H.',142,formula('C6H5NO2 + 2 e^− + 2 H^+ → C6H5N(OH)2','',28)),
 step('Water leaves','Acid has put H^+ on one OH, so it can leave as water. A lone pair on nitrogen makes the N=O bond.',215,g=>{
  const n=g.at(310,140,'N','f',nu),w=g.at(440,140,'OH2','f',lg),o=g.at(310,34,'OH');g.b(g.at(200,140,'H5C6','l'),n);const m=g.b(n,w),q=g.b(n,o);g.ch('+',476,106,lg);g.ar(g.lp(n,-38,40,nu),[q.x+8,q.y-6],-14);g.ar([m.x,m.y+9],[446,168],-20);},['','− H2O, H^+']),
 step('Nitrosobenzene is reduced','Two more electrons and two H^+ add across N=O.',142,formula('C6H5N=O + 2 e^− + 2 H^+ → C6H5NHOH','',28)),
 step('The N–O bond breaks','The last two electrons remove oxygen as water.',142,formula('C6H5NHOH + 2 e^− + 2 H^+ → C6H5NH2 + H2O','',27)),
 step('Base frees the amine','In acid the product is present as its salt.',142,formula('C6H5NH3^+ + OH^− → C6H5NH2 + H2O')),
 twoLine('Net change of the acid step','2 C6H5NO2 + 3 Sn + 14 HCl','→ 2 C6H5NH3^+ Cl^− + 3 SnCl4 + 4 H2O','Aniline is freed by NaOH. Fe/HCl is a classical method (only a little HCl is needed, because the FeCl2 formed hydrolyses and gives HCl back). Modern industrial production of aniline mainly uses catalytic hydrogenation of nitrobenzene.')
 ],'Six electrons are needed for each NO2 group: NO2 → NO → NHOH → NH2.','Nitrosobenzene and N-phenylhydroxylamine are intermediates that do not build up in acid. In neutral solution the reaction can be stopped at the hydroxylamine.');

/* 7 chloroform and air */
add('chloroform-oxidation','Chloroform to phosgene','CHCl3 + O2, light',[
 step('Initiation: light makes radicals','Light splits a few C–Cl bonds evenly.',142,formula('CHCl3 → •CHCl2 + Cl•')),
 step('A chlorine atom takes H','Half-headed arrows move one electron each.',160,g=>{const c=g.at(150,110,'Cl','f',lg),p=g.rad(c,0,32,lg),h=g.at(340,110,'H'),k=g.at(470,110,'CCl3'),m=g.b(h,k);g.fh([p[0],p[1]-3],[252,86],10);g.fh([m.x-6,m.y-9],[270,86],-24,-1);g.fh([m.x+6,m.y-9],[474,82],14,1);},['','− HCl']),
 step('Propagation: O2 joins','The new radical bonds to one end of O2.',160,g=>{const c=g.at(170,110,'Cl3C','l'),p=g.rad(c,0,28),a=g.at(350,110,'O','f',nu),b=g.at(470,110,'O','f',nu),m=g.b(a,b,2);g.fh([p[0],p[1]-3],[262,86],8);g.fh([m.x-8,m.y-12],[280,84],-26,-1);g.fh([m.x+8,m.y-12],[474,82],12,1);}),
 step('Propagation: H is taken','A new •CCl3 radical forms, so the chain goes on.',142,formula('Cl3C–O–O• + CHCl3 → Cl3C–O–O–H + •CCl3','',27)),
 step('The peroxide breaks down','Cl3C–O–O–H is unstable. The other products include HCl and Cl2.',142,formula('Cl3C–O–O–H → O=CCl2 + other products','',28)),
 answer('Net change','2 CHCl3 + O2 → 2 COCl2 + 2 HCl','Phosgene, a very poisonous gas. This is the textbook equation and leaves out side products.')
 ],'The chain needs O2 and is started by light, so chloroform is kept in full, closed, dark bottles.','A little ethanol is often added. It slows the decomposition and removes phosgene.');

/* 8-9 nucleic acids */
add('phosphodiester-link','Joining two nucleotides','3′-OH of the chain + a nucleoside triphosphate',[
 step('The 3′ oxygen attacks phosphorus','R is the growing chain and R′ is the new nucleoside. Diphosphate leaves. This is drawn as one step for simplicity.',300,g=>{
  const n=g.at(210,150,'O','f',nu);g.b(g.at(110,150,'R'),n);g.b(n,g.at(210,56,'H'));const p=g.at(390,150,'P'),a=g.at(320,72,'O'),x=g.at(520,150,'OP2O6','f',lg),m=g.b(p,x);g.b(p,a);g.ch('−',296,46);g.b(p,g.at(460,72,'O'),2);g.b(p,g.at(390,244,'OCH2R′'));g.ch('3−',640,118,lg);
  g.ar(g.lp(n,0,27,nu),[368,150],20);g.ar([m.x,m.y+9],[526,178],-20);},['','− P2O7^{4−}']),
 step('The proton is lost','B is a base in the enzyme.',215,g=>{const a=S(g,{c:'O',col:nu,l:['R'],r:['PO2^−–OCH2R′'],u:['H']},270,150);g.ch('+',243,122,nu);const b=g.at(430,56,'B','f',nu);g.ar(g.lp(b,180,28,nu),[293,54],18);g.ar([a.mu.x+8,a.mu.y],[292,141],22);},['','− BH^+']),
 twoLine('Net change','R–OH + ^{3−}O6P2O–PO2^−–OCH2R′','→ R–O–PO2^−–OCH2R′ + P2O7^{4−} + H^+','One phosphate now joins the 3′ carbon of one sugar to the 5′ carbon of the next.',27)
 ],'The link is a phosphodiester: one phosphorus atom with two ester C–O–P bonds.',['DNA and RNA chains both grow in this way, from the 5′ end to the 3′ end.','In cells an enzyme and Mg^{2+} ions hold the groups in place, and later hydrolysis of the diphosphate to two phosphate ions drives the reaction.']);
add('rna-hydrolysis','Breaking an RNA chain with alkali','RNA + OH^−',[
 step('Base removes H^+ from the 2′-OH','Only a small amount of the alkoxide is present.',142,formula('2′-OH + OH^− ⇌ 2′-O^− + H2O')),
 step('The 2′ oxygen attacks phosphorus','It closes a five-membered ring, and the 5′ oxygen of the next sugar leaves. This is drawn as one step for simplicity.',310,g=>{
  const c3=g.at(170,90,'C'),c2=g.at(170,220,'C'),o3=g.at(280,90,'O'),o2=g.at(280,235,'O','f',nu),p=g.at(400,130,'P'),x=g.at(530,175,'OCH2R′','f',lg);g.b(c3,c2);g.b(c3,o3);g.b(c2,o2);g.b(o3,p);g.b(p,g.at(400,36,'O'),2);g.b(p,g.at(500,70,'O'));g.ch('−',530,44);const m=g.b(p,x);g.ch('−',268,272,nu);
  g.text('3′',120,98,25,ink);g.text('2′',120,228,25,ink);g.ar(g.lp(o2,-15,28,nu),[402,152],-26);g.ar([m.x-3,m.y+10],[528,203],-22);},['','− R′CH2O^−']),
 step('A cyclic phosphate has formed','The 2′ and 3′ oxygens now share one phosphorus atom.',225,g=>{
  const c3=g.at(230,55,'C'),c2=g.at(230,185,'C'),o3=g.at(335,45,'O'),o2=g.at(335,195,'O','f',nu),p=g.at(415,120,'P');g.b(c3,c2);g.b(c3,o3);g.b(c2,o2);g.b(o3,p);g.b(o2,p,1,nu);g.b(p,g.at(515,60,'O'),2);g.b(p,g.at(515,180,'O'));g.ch('−',545,152);g.text('3′',180,63,25,ink);g.text('2′',180,193,25,ink);}),
 step('The 5′ oxygen takes a proton','Water gives it H^+, which leaves a free 5′-OH and returns OH^−.',142,formula('R′CH2O^− + H2O → R′CH2OH + OH^−')),
 step('The cyclic phosphate opens','OH^− attacks the same phosphorus, and either ring oxygen can leave.',142,formula('cyclic phosphate + OH^− → 2′- or 3′-phosphate','',28)),
 twoLine('Net change','RNA–O–PO2^−–OCH2R′ + OH^−','→ RNA–O–PO3^{2−} + HOCH2R′','The chain is cut at one link. Acid is needed as well to free the bases from the sugar.')
 ],'RNA has a 2′-OH that attacks its own chain. DNA has only H at 2′, so alkali does not cut it in this way.','This is one reason why DNA is the more stable store of genetic information.');

/* 10-11 */
add('ziegler-natta','Propene to polypropene','Propene + a Ziegler–Natta catalyst',[
 step('Propene joins the chain at titanium','Ti is titanium in the catalyst and R is the growing chain. The π pair bonds CH2 to Ti, and the Ti–R pair bonds R to the other carbon.',270,g=>{
  const t=g.at(230,75,'Ti','f',lg),p=g.at(230,205,'R','f',nu),a=g.at(430,75,'CH2'),b=g.at(430,205,'CHCH3'),m=g.b(t,p),q=g.b(a,b,2);g.ar([q.x-11,q.y-6],[258,82],24);g.ar([m.x+9,m.y+6],[406,204],24);},['','four-centre step']),
 step('The chain is longer by one unit','Ti is again bonded to a CH2 group and has an empty place for the next propene.',142,formula('Ti–CH2–CH(CH3)–R')),
 step('This repeats many times','Each new unit goes in next to titanium.',142,formula('Ti–(CH2–CH(CH3))_n–R')),
 answer('Net change','n CH2=CHCH3 → –(CH2–CH(CH3))_n–','Polypropene. There is one CH3 on every second carbon.')
 ],'The chain grows from the metal end. The catalyst can place all CH3 groups on the same side, which gives a strong solid.','Radical initiators work badly with propene, because the radical takes an allylic H instead of adding to C=C.');
add('butane-isomerisation','Butane to 2-methylpropane','Butane + AlCl3 / HCl, heat',[
 step('A little cation starts the chain','A trace of alkene, present as an impurity, takes up H^+. Only a small amount of cation is needed.',142,formula('CH3CH=CHCH3 + HCl + AlCl3','→ CH3CH2CH^+CH3 + AlCl4^−',28)),
 step('The carbon chain rearranges','Carbon 4 leaves carbon 3 and ends up on carbon 2 (H atoms not shown). A hydride shift alone moves only H, so it cannot branch the chain. One proposed route goes through a cation with a three-membered ring. This step is slow for butane.',205,g=>{
  const c=(x,y,n,col=ink)=>{const a=g.at(x,y,'C','f',col);g.text(n,x+13,y-13,22,col);return a;};
  const a=c(60,115,'1'),b=c(140,115,'2'),d=c(220,115,'3'),e=c(300,115,'4',nu);g.b(a,b);g.b(b,d);g.b(d,e,1,lg);g.ch('+',140,155);g.rx(345,115,415,115);
  const p=c(470,115,'1'),q=c(560,115,'2'),r=c(560,35,'3'),t=c(650,115,'4',nu);g.b(p,q);g.b(q,r);g.b(q,t,1,nu);g.ch('+',560,155);},['','(CH3)3C^+']),
 step('Hydride moves from butane','H leaves butane with its electron pair and bonds to the tertiary cation.',270,g=>{
  const c=g.at(190,140,'C'),h=g.at(390,140,'H','f',nu),k=g.at(500,140,'C');g.b(g.at(90,140,'H3C','l'),c);g.b(c,g.at(190,48,'CH3'));g.b(c,g.at(190,232,'CH3'));g.ch('+',222,108);const m=g.b(h,k,1,nu);g.b(k,g.at(500,48,'H'));g.b(k,g.at(500,232,'CH3'));g.b(k,g.at(600,140,'C2H5'));g.ar([m.x,m.y+9],[214,146],34);},['','CH3CH2CH^+CH3 again']),
 answer('Net change','CH3CH2CH2CH3 ⇌ (CH3)3CH','2-Methylpropane. The chain carrier forms again, so AlCl3 is a catalyst.')
 ],'The chain goes on because each hydride transfer makes a new secondary cation, which can rearrange.','The reaction reaches an equilibrium. A lower temperature favours the branched alkane.');
