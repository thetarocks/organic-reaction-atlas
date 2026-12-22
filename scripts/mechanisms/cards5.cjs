// Batch 5: carbonyl derivatives, acids, nitriles and alcohols.
const {C,figure}=require('./lib.cjs');
const {nu,lg,ink,mute}=C;
const step=(h,cap,H,d,down=['',''])=>({h,cap,H,d,down});
const answer=(h,formula,cap,z=31)=>({h,cap,H:92,end:1,d(g){g.text(formula,360,56,z,ink,'middle',true)}});
const add=(id,title,ex,panels,key,extra)=>figure(id,title,ex,panels,key,[].concat(extra));
const formula=(s,cap='',z=30)=>g=>{g.text(s,360,58,z,ink,'middle');if(cap)g.text(cap,360,106,25,mute,'middle')};

// A central atom with up to four neighbours. Each neighbour is [label, bond order, colour].
function S(g,spec,x=360,y=142){
 const P={u:[x,y-94,'f'],d:[x,y+94,'f'],l:[x-108,y,'l'],r:[x+108,y,'f']};
 const out={c:g.at(x,y,spec.c||'C')};
 for(const k of 'udlr'){if(!spec[k])continue;const[s,o=1,col=ink]=spec[k];
  out[k]=g.at(P[k][0],P[k][1],s,P[k][2],col);out['m'+k]=g.b(out.c,out[k],o);}
 return out;
}
const pi=(g,m,u)=>g.ar([m.x+10,m.y],[u.x+25,u.y+12],-20);                 // C=O pi pair to O (up)
const back=(g,u,m)=>g.ar(g.lp(u,180,26),[m.x-10,m.y+4],-24);              // lone pair on upper O reforms C=O
const leave=(g,m,r)=>g.ar([m.x,m.y+8],[r.x+6,r.y+27],-24);                // bond pair leaves with right group
// Reagent below the centre attacks upwards with its lone pair.
function below(g,label,charge,col=nu,x=360,y=250){const a=g.at(x,y,label,'f',col);g.ar(g.lp(a,-90,27,col),[x,y-86],16);if(charge)g.ch(charge,x-30,y-20,col);return a;}
// Hydride delivered from an Al-H bond. al is the label carrying the metal.
function hydride(g,al='H3Al',target=[343,162],x=262,y=250){
 const a=g.at(x-84,y,al,'l',nu),h=g.at(x,y,'H','f',nu),m=g.b(a,h);g.ch('−',x-84,y-33,nu);g.ar([m.x,m.y-6],target,22);}
// Remove the H drawn at h (bonded to owner) with a base placed at bx,by.
function pull(g,owner,h,label,bx,by,deg,col=nu){const b=g.at(bx,by,label,deg===0?'l':'f',col),m=g.b(h,owner);
 g.ar(g.lp(b,deg,27,col),[h.x+(deg===0?-22:22),h.y],deg===0?18:-18);return{b,m};}

/* 1 Wolff-Kishner */
const chain=(g,{nh=true,anion=false,cAnion=false,x=250}={})=>{
 const c=g.at(x,150,'C'),a=g.at(x+115,150,'N','f',nu),b=g.at(x+230,150,nh?'NH':'N','f',nu);
 g.b(g.at(x-85,95,'H3C','l'),c);g.b(g.at(x-85,205,'H3C','l'),c);return{c,a,b};};
add('wolff-kishner','Wolff–Kishner reduction','Propanone hydrazone + KOH, ethylene glycol, heat',[
 step('Base removes an N–H proton','The hydrazone is made first from propanone and hydrazine. Hydroxide takes one H from the terminal nitrogen.',250,g=>{
  const c=g.at(190,150,'C'),a=g.at(305,150,'N','f',nu),b=g.at(420,150,'N','f',nu),h=g.at(420,60,'H'),h2=g.at(420,235,'H'),o=g.at(575,60,'OH','f',lg);
  g.b(g.at(105,95,'H3C','l'),c);g.b(g.at(105,205,'H3C','l'),c);g.b(c,a,2);g.b(a,b);g.b(b,h2);const m=g.b(b,h);g.ch('−',602,34,lg);
  g.ar(g.lp(o,180),[443,54],16);g.ar([m.x+8,m.y],[444,136],24);},['','− H2O']),
 step('The anion picks up H on carbon','The electrons move through the N–N=C system, and the carbon takes a proton from water. The two moves are drawn together.',300,g=>{
  const {c,a,b}=chain(g,{x:205});const cn=g.b(c,a,2),nn=g.b(a,b);g.ch('−',458,123,nu);
  const h=g.at(205,268,'H'),o=g.at(330,268,'OH','f',lg);const oh=g.b(h,o);
  g.ar(g.lp(b,-90),[nn.x,nn.y-9],-22);g.ar([cn.x-12,cn.y+9],[h.x+4,h.y-24],16);g.ar([oh.x,oh.y+8],[o.x+4,o.y+28],-20);},['','− OH^−']),
 step('Base takes the second N–H','This gives an anion on the end nitrogen.',220,g=>{
  const c=g.at(150,150,'CH'),a=g.at(270,150,'N','f',nu),b=g.at(385,150,'N','f',nu),h=g.at(385,60,'H'),o=g.at(545,60,'OH','f',lg);
  g.b(g.at(80,95,'H3C','l'),c);g.b(g.at(80,205,'H3C','l'),c);g.b(c,a);g.b(a,b,2);const m=g.b(b,h);g.ch('−',572,34,lg);
  g.ar(g.lp(o,180),[408,54],16);g.ar([m.x+8,m.y],[409,136],24);},['','− H2O']),
 step('Nitrogen gas leaves','N2 forms and the C–N pair stays on carbon. Loss of this very stable molecule drives the reaction.',240,g=>{
  const c=g.at(245,150,'CH'),a=g.at(385,150,'N','f',nu),b=g.at(500,150,'N','f',nu);g.b(g.at(165,95,'H3C','l'),c);g.b(g.at(165,205,'H3C','l'),c);
  const cn=g.b(c,a),nn=g.b(a,b,2);g.ch('−',527,124,nu);g.ar(g.lp(b,-90),[nn.x-2,nn.y-13],-22);g.ar([cn.x,cn.y+8],[c.x+14,c.y+28],24);},['','− N2']),
 step('The carbanion is protonated','The carbon anion takes a proton from the solvent. It is very short lived.',180,g=>{
  const c=g.at(210,100,'CH','f'),h=g.at(385,100,'H'),o=g.at(500,100,'OH','f',lg);g.b(g.at(130,45,'H3C','l'),c);g.b(g.at(130,155,'H3C','l'),c);
  const m=g.b(h,o);g.ch('−',242,72,ink);g.ar(g.lp(c,0,42),[362,98],18);g.ar([m.x,m.y+8],[o.x+4,o.y+28],-20);},['','']),
 answer('Overall change','(CH3)2C=O + NH2NH2 → CH3CH2CH3 + N2 + H2O','C=O becomes CH2. Both new C–H hydrogens arrive by proton transfer from the solvent.',26)
 ],'Base and heat turn a hydrazone into an alkane and N2.','Strongly basic conditions suit compounds that would be damaged by the acid of a Clemmensen reduction.');

/* 2 amide, acid */
const protonate=(g,right,cap)=>{const c=g.at(235,150,'C'),o=g.at(235,56,'O','f',lg),h=g.at(385,56,'H'),w=g.at(500,56,'OH2');
 g.b(g.at(127,150,'H3C','l'),c);g.b(c,g.at(345,150,right,'f',nu));g.b(c,o,2);const m=g.b(h,w);g.ch('+',524,30);
 g.ar(g.lp(o,0),[364,52],22);g.ar([m.x,m.y+8],[w.x+2,w.y+26],-20);};
const protonatedAttack=(g,right)=>{const a=S(g,{u:['OH',2,lg],l:['H3C'],r:[right,1,nu]});g.ch('+',333,28,lg);below(g,'OH2','',nu);pi(g,a.mu,a.u);};
add('amide-acid-hydrolysis','Amide hydrolysis in acid','Ethanamide + dilute HCl, heat',[
 step('Protonate the carbonyl oxygen','Protonation is on O, not N, because the N lone pair is shared with C=O.',190,g=>protonate(g,'NH2')),
 step('Water attacks the carbon','The C=O π pair moves to the protonated oxygen.',292,g=>protonatedAttack(g,'NH2')),
 step('Move a proton onto nitrogen','Proton transfers through the solvent are summarised. The nitrogen becomes a good leaving group as NH3.',146,formula('CH3C(OH)2–NH3^+','One OH came from water.')),
 step('Ammonia leaves','An OH lone pair reforms C=O as the C–N pair goes to nitrogen.',250,g=>{
  const a=S(g,{u:['OH',1,lg],l:['H3C'],r:['NH3',1,nu],d:['OH']});g.ch('+',498,115,nu);back(g,a.u,a.mu);leave(g,a.mr,a.r);},['','− NH3']),
 step('Neutralise the leftover protons','Water takes the O–H proton. In acid the freed NH3 is at once protonated to NH4^+, so this hydrolysis does not reverse.',146,formula('CH3C(=OH^+)OH + NH3 → CH3COOH + NH4^+','Water carries the proton from one to the other.')),
 answer('Overall change','CH3CONH2 + H3O^+ → CH3COOH + NH4^+','The acid is used up, one mole for each amide group.',29)
 ],'Water adds to the protonated amide, then NH3 leaves.','Amides are the least reactive acid derivatives here and usually need prolonged heating.');

/* 3 nitrile, acid */
add('nitrile-acid-hydrolysis','Nitrile hydrolysis in acid','Ethanenitrile + dilute HCl, heat',[
 step('Protonate the nitrogen','This makes the nitrile carbon much more open to attack.',120,g=>{
  const c=g.at(195,66,'C'),n=g.at(305,66,'N','f',nu),h=g.at(455,66,'H'),w=g.at(570,66,'OH2');g.b(g.at(95,66,'H3C','l'),c);
  g.b(c,n);g.ln(213,53,287,53);g.ln(213,79,287,79);const m=g.b(h,w);g.ch('+',594,40);
  g.ar(g.lp(n,-90),[453,44],30);g.ar([m.x,m.y+8],[w.x+2,w.y+26],-20);}),
 step('Water attacks the carbon','One C≡N π pair moves onto the positive nitrogen.',250,g=>{
  const c=g.at(300,90,'C'),n=g.at(420,90,'NH','f',nu),w=g.at(300,200,'OH2','f',nu);g.b(g.at(180,90,'H3C','l'),c);
  g.b(c,n);g.ln(318,77,400,77);g.ln(318,103,400,103);g.ch('+',458,66,nu);
  g.ar(g.lp(w,-90),[300,114],16);g.ar([362,72],[414,68],14);}),
 step('Water removes a proton','The product is an imidic acid, a short-lived form of the amide.',146,formula('CH3C(O^+H2)=NH  →  CH3C(OH)=NH','− H^+')),
 step('Protonate N, then remove the O–H','Nitrogen is protonated first. Then the O–H pair forms C=O and the C=N π pair returns to nitrogen.',270,g=>{
  const c=g.at(260,190,'C'),o=g.at(260,95,'O','f',lg),h=g.at(370,95,'H'),n=g.at(380,190,'NH2','f',nu),w=g.at(520,95,'OH2');
  g.b(g.at(150,190,'H3C','l'),c);const co=g.b(c,o),cn=g.b(c,n,2),oh=g.b(o,h);g.ch('+',450,164,nu);
  g.ar(g.lp(w,180),[392,93],18);g.ar([oh.x,oh.y-8],[co.x-10,co.y],34);g.ar([cn.x,cn.y+12],[n.x+4,n.y+30],-22);},['','− H3O^+']),
 step('The amide is hydrolysed further','Acid-catalysed attack of water and loss of NH3 follow the amide hydrolysis mechanism.',146,formula('CH3CONH2  →  CH3COOH  +  NH4^+','H2O, H3O^+, heat')),
 answer('Overall change','CH3CN + 2 H2O + H^+ → CH3COOH + NH4^+','Stopping at the amide needs milder, controlled conditions.',29)
 ],'A nitrile is hydrolysed through the amide to the acid.','This reaction often follows nitrile formation from R–X to lengthen a chain by one carbon.');

/* 4 nitrile, base */
add('nitrile-base-hydrolysis','Nitrile hydrolysis in base','Ethanenitrile + aqueous NaOH, heat',[
 step('Hydroxide attacks the carbon','One C≡N π pair moves onto nitrogen.',250,g=>{
  const c=g.at(300,90,'C'),n=g.at(420,90,'N','f',nu),o=g.at(300,200,'OH','f',lg);g.b(g.at(180,90,'H3C','l'),c);
  g.b(c,n);g.ln(318,77,402,77);g.ln(318,103,402,103);g.ch('−',266,178,lg);
  g.ar(g.lp(o,-90),[300,114],16);g.ar([362,72],[414,68],14);}),
 step('Water protonates, then N and O exchange H','The imidate anion is protonated and rearranges to the amide through proton transfers, which are summarised.',190,formula('CH3C(OH)=N^−  →  CH3CONH2','H2O and OH^− shuttle the protons')),
 step('Hydroxide attacks the amide','The C=O π pair moves to oxygen.',292,g=>{const a=S(g,{u:['O',2,lg],l:['H3C'],r:['NH2',1,nu]});below(g,'OH','−',lg);pi(g,a.mu,a.u);}),
 step('The C–N bond breaks','NH2^− alone is a very poor leaving group. It leaves with help from water, which protonates N as the bond breaks.',270,g=>{
  const a=S(g,{u:['O',1,lg],l:['H3C'],r:['NH2',1,nu],d:['OH']},300);g.ch('−',330,22,lg);
  const h=g.at(520,225,'H'),o=g.at(622,225,'OH','f',lg);const m=g.b(h,o);
  back(g,a.u,a.mu);g.ar([a.mr.x+4,a.mr.y-8],[a.r.x+12,a.r.y-25],18);g.ar(g.lp(a.r,90),[502,214],-14);g.ar([m.x,m.y+8],[o.x+4,o.y+28],-20);},['','− NH3']),
 step('Base takes the acid proton','This last step is fast and keeps the reaction going. Acidify afterwards to get the free acid.',146,formula('CH3COOH + OH^−  →  CH3COO^− + H2O')),
 answer('Products before acid work-up','CH3COO^−  +  NH3','Adding H^+ gives CH3COOH.')
 ],'In base the product is the carboxylate, not the free acid.','With mild conditions the reaction can be stopped at the amide.');

/* 5 nitrile LiAlH4 */
add('nitrile-lialh4','Nitrile to primary amine','Ethanenitrile + LiAlH4, dry ether, then H2O',[
 step('First hydride adds','A hydride moves from Al to carbon. One C≡N π pair moves to nitrogen.',290,g=>{
  const c=g.at(350,120,'C'),n=g.at(465,120,'N','f',nu);g.b(g.at(230,120,'H3C','l'),c);g.b(c,n);g.ln(368,107,447,107);g.ln(368,133,447,133);
  hydride(g,'H3Al',[345,143]);g.ar([410,101],[458,97],14);}),
 step('Second hydride adds','The imine anion, held on aluminium, accepts another hydride. Aluminium counter-ions are left out of the picture.',290,g=>{
  const c=g.at(350,120,'CH'),n=g.at(465,120,'N','f',nu);g.b(g.at(230,120,'H3C','l'),c);const m=g.b(c,n,2);g.ch('−',492,94,nu);
  hydride(g,'H3Al',[345,143]);g.ar([m.x,m.y-11],[n.x-4,n.y-24],18);}),
 step('Water work-up (formal count)','This line only counts electrons and protons. No free N^{2−} ion is present: N is bonded to aluminium until water replaces those bonds with N–H.',146,formula('CH3CH2–N^{2−}  +  2 H2O','→ CH3CH2NH2 + 2 OH^−')),
 answer('Product','CH3CH2NH2','Ethanamine. The carbon count does not change.')
 ],'Two hydrides and two protons turn C≡N into CH2NH2.','H2 with a Ni catalyst gives the same overall change by a different route on the metal surface.');

/* 6 amide LiAlH4 */
add('amide-lialh4','Amide to amine with LiAlH4','Ethanamide + LiAlH4, dry ether, then H2O',[
 step('Hydride first acts as a base','An N–H is acidic enough to react. Hydrogen gas is given off.',280,g=>{
  const c=g.at(220,160,'C'),n=g.at(340,160,'N','f',nu),h=g.at(340,70,'H'),o=g.at(220,66,'O','f',lg);
  g.b(g.at(110,160,'H3C','l'),c);g.b(c,o,2);g.b(c,n);g.b(n,g.at(340,245,'H'));const nh=g.b(n,h);
  const al=g.at(450,70,'H','f',nu),a=g.at(545,70,'AlH3','f',nu),m=g.b(al,a);g.ch('−',590,40,nu);
  g.ar([m.x,m.y-9],[h.x+10,h.y-22],-28);g.ar([nh.x+8,nh.y-6],[n.x+20,n.y-8],28);},['','− H2']),
 step('The anion has two resonance forms','The N lone pair moves into C–N and the C=O π pair moves to O. These are two drawings of one ion, not a reaction.',215,g=>{
  const c=g.at(170,140,'C'),n=g.at(258,140,'NH','f',nu),o=g.at(170,46,'O','f',lg);g.b(g.at(94,140,'H3C','l'),c);const co=g.b(c,o,2),cn=g.b(c,n);g.ch('−',306,114,nu);
  g.ar(g.lp(n,-90,27,nu),[cn.x,cn.y-10],-20);g.ar([co.x-10,co.y],[o.x-22,o.y+10],20);
  g.ln(334,140,370,140);for(const[x,d]of[[324,1],[380,-1]])g.o.push(`<path d="M${x} 140 l${15*d} -8 v16Z" fill="${ink}"/>`);
  const c2=g.at(530,140,'C'),n2=g.at(622,140,'NH','f',nu),o2=g.at(530,46,'O','f',lg);g.b(g.at(454,140,'H3C','l'),c2);g.b(c2,o2);g.b(c2,n2,2);g.ch('−',560,22,lg);}),
 step('Oxygen binds to aluminium','A simplified model of the aluminium coordination. [Al] stands for the aluminium group.',142,formula('CH3–C(–O^−)=NH + [Al] → CH3–C(–O[Al])=NH','',28)),
 step('A second hydride adds to C','Oxygen is now bonded to aluminium, written [Al]. The C=N π pair moves to nitrogen.',300,g=>{
  const c=g.at(350,130,'C'),n=g.at(465,130,'NH','f',nu),o=g.at(350,40,'O[Al]','f',lg);g.b(g.at(235,130,'H3C','l'),c);g.b(c,o);const m=g.b(c,n,2);
  hydride(g,'H3Al',[343,153],262,255);g.ar([m.x,m.y-11],[n.x-2,n.y-24],18);}),
 step('The C–O bond breaks, not C–N','The nitrogen lone pair forms C=N and pushes the aluminium-bound oxygen out. The NH^− is in fact held on aluminium.',250,g=>{
  const c=g.at(300,140,'CH'),n=g.at(430,140,'NH','f',nu),o=g.at(300,48,'O[Al]','f',lg);g.b(g.at(185,140,'H3C','l'),c);const co=g.b(c,o),cn=g.b(c,n);g.ch('−',480,116,nu);
  g.ar(g.lp(n,-90,27,nu),[cn.x,cn.y-10],-20);g.ar([co.x-8,co.y],[o.x-22,o.y+14],20);},['','− [Al]O^−']),
 step('A third hydride reduces C=N','The imine takes hydride at carbon.',290,g=>{
  const c=g.at(350,120,'CH'),n=g.at(465,120,'NH','f',nu);g.b(g.at(230,120,'H3C','l'),c);const m=g.b(c,n,2);
  hydride(g,'H3Al',[345,143]);g.ar([m.x,m.y-11],[n.x-2,n.y-24],18);}),
 step('Water work-up','Water gives the nitrogen its last proton.',146,formula('CH3CH2–NH^−  +  H2O','→ CH3CH2NH2 + OH^−')),
 answer('Product','CH3CH2NH2','The C=O oxygen is lost and CH2 remains. Nitrogen stays.')
 ],'Amide reduction removes the oxygen and keeps the C–N bond.','Aluminium species change during the reaction. [Al] stands for whichever is present.');

/* 7 ester LiAlH4 */
const esterAdd=(g,al='H3Al')=>{const a=S(g,{u:['O',2,lg],l:['H3C'],r:['OC2H5',1,nu]},340,130);hydride(g,al,[322,153],262,255);pi(g,a.mu,a.u);};
add('ester-lialh4','Ester to alcohols with LiAlH4','Ethyl ethanoate + LiAlH4, dry ether, then H3O^+',[
 step('Hydride adds to the carbonyl','The C=O π pair moves to oxygen, giving a tetrahedral anion.',290,g=>esterAdd(g)),
 step('Ethoxide leaves','C=O reforms. The intermediate is ethanal, which is more reactive than the ester.',260,g=>{
  const a=S(g,{u:['O',1,lg],l:['H3C'],r:['OC2H5',1,nu],d:['H']},340);g.ch('−',370,22,lg);back(g,a.u,a.mu);leave(g,a.mr,a.r);},['','− C2H5O^−']),
 step('A second hydride adds to ethanal','It happens straight away, so ethanal is not usually isolated.',290,g=>{
  const a=S(g,{u:['O',2,lg],l:['H3C'],r:['H']},340,130);hydride(g,'H3Al',[322,153],262,255);pi(g,a.mu,a.u);}),
 step('Acid work-up','Both alkoxides, still bound to aluminium, are protonated.',146,formula('CH3CH2O^−  +  C2H5O^−  +  2 H3O^+','→ 2 CH3CH2OH + 2 H2O',29)),
 answer('Products','2 CH3CH2OH','One alcohol from the acyl part, one from the alkoxy part.')
 ],'An ester takes two hydrides and gives two alcohols.',['With a different alkoxy group, the two alcohols are different.','Ordinary esters generally resist NaBH4 under standard conditions but are reduced by LiAlH4.']);

/* 8 acid LiAlH4 */
add('acid-lialh4','Carboxylic acid to alcohol','Ethanoic acid + LiAlH4, dry ether, then H3O^+',[
 step('Hydride first removes the acid H','The fast acid–base step gives hydrogen gas and a carboxylate.',200,g=>{g.o.push('<g transform="translate(30 0)">');
  const c=g.at(160,120,'C'),o=g.at(280,120,'O','f',lg),h=g.at(385,120,'H'),top=g.at(160,35,'O','f',lg);g.b(g.at(52,120,'H3C','l'),c);g.b(c,top,2);g.b(c,o);const oh=g.b(o,h);
  const hy=g.at(485,120,'H','f',nu),a=g.at(580,120,'AlH3','f',nu),m=g.b(hy,a);g.ch('−',625,90,nu);
  g.ar([m.x,m.y-9],[h.x+6,h.y-22],-30);g.ar([oh.x,oh.y+9],[o.x+8,o.y+22],22);g.o.push('</g>');},['','− H2']),
 step('Hydride adds to the Al carboxylate','The carboxylate bonds to aluminium, written [Al]. This makes the carbon open enough to take a hydride.',290,g=>{
  const a=S(g,{u:['O',2,lg],l:['H3C'],r:['O[Al]',1,lg]},340,130);hydride(g,'H3Al',[322,153],262,255);pi(g,a.mu,a.u);}),
 step('An aluminium-oxygen group leaves','C=O reforms to give ethanal.',260,g=>{
  const a=S(g,{u:['O',1,lg],l:['H3C'],r:['O[Al]',1,lg],d:['H']},340);g.ch('−',370,22,lg);back(g,a.u,a.mu);leave(g,a.mr,a.r);},['','− [Al]O^−']),
 step('Ethanal takes another hydride','Aldehydes are reduced faster than the acid, so none builds up.',290,g=>{
  const a=S(g,{u:['O',2,lg],l:['H3C'],r:['H']},340,130);hydride(g,'H3Al',[322,153],262,255);pi(g,a.mu,a.u);}),
 step('Acid work-up','The alkoxide is freed from aluminium.',146,formula('CH3CH2O^−  +  H3O^+','→ CH3CH2OH + H2O')),
 answer('Product','CH3CH2OH','Both new C–H bonds come from hydride.')
 ],'The acid is first deprotonated, then reduced to a primary alcohol.','This is a simplified path. The real aluminium species are clusters that change as hydrides are used.');

/* 9 ester DIBAL */
const dibalH=(g)=>{const a=S(g,{u:['O',2,lg],l:['H3C'],r:['OC2H5']},330,160);const al=g.at(455,66,'Al(iBu)2','f',nu);g.b(a.u,al,1,nu);
 const h=g.at(515,160,'H','f',nu),m=g.b(al,h);return{a,al,h,m};};
add('ester-dibal','Ester to aldehyde with DIBAL-H','Ethyl ethanoate + DIBAL-H, −78 °C, then H3O^+',[
 step('Oxygen binds to aluminium','Aluminium in DIBAL-H has an empty orbital and accepts a lone pair.',200,g=>{
  const c=g.at(235,150,'C'),o=g.at(235,56,'O','f',lg),al=g.at(400,56,'Al(iBu)2','f',nu),h=g.at(558,56,'H','f',nu);
  g.b(g.at(125,150,'H3C','l'),c);g.b(c,g.at(345,150,'OC2H5'));g.b(c,o,2);g.b(al,h);g.ar(g.lp(o,0),[383,50],26);}),
 step('Hydride moves from Al to carbon','The bound carbonyl is activated. Its π pair ends up on oxygen.',296,g=>{
  const c=g.at(300,180,'C'),o=g.at(300,84,'O','f',lg),al=g.at(455,84,'Al(iBu)2','f',nu),h=g.at(455,180,'H','f',nu);
  g.b(g.at(190,180,'H3C','l'),c);g.b(c,g.at(300,262,'OC2H5'));const co=g.b(c,o,2);g.b(o,al);g.ch('+',277,62,lg);g.ch('−',528,58,nu);const m=g.b(al,h);
  g.ar([m.x-8,m.y],[c.x+22,c.y],24);g.ar([co.x-9,co.y],[o.x-20,o.y+10],20);}),
 step('The intermediate waits at low temperature','This tetrahedral aluminium compound does not lose ethoxide while cold, so no aldehyde is exposed to more DIBAL-H.',146,formula('CH3CH(OC2H5)–O–Al(iBu)2','Stable near −78 °C')),
 step('Aqueous acid work-up','Water destroys the leftover hydride and frees the hemiacetal. Ethanol then leaves. These proton transfers are summarised.',190,formula('CH3CH(OH)OC2H5  →  CH3CHO + C2H5OH','H3O^+')),
 answer('Products','CH3CHO  +  C2H5OH','Ethanal, with ethanol from the alkoxy group.')
 ],'At −78 °C, the tetrahedral aluminium-bound intermediate can persist. Aqueous work-up releases the aldehyde.','Warming before work-up or using excess DIBAL-H lowers the aldehyde yield.');

/* 10 nitrile DIBAL */
add('nitrile-dibal','Nitrile to aldehyde with DIBAL-H','Ethanenitrile + DIBAL-H, then H2O',[
 step('Nitrogen binds to aluminium','The nitrogen lone pair fills the empty orbital on Al.',130,g=>{
  const c=g.at(190,76,'C'),n=g.at(300,76,'N','f',nu),al=g.at(440,76,'Al(iBu)2','f',nu);g.b(g.at(90,76,'H3C','l'),c);g.b(c,n);g.ln(208,63,282,63);g.ln(208,89,282,89);
  g.b(al,g.at(585,76,'H','f',nu));g.ar(g.lp(n,-90),[428,58],34);}),
 step('Hydride moves to carbon','One hydride is delivered and one C≡N π pair moves to nitrogen.',250,g=>{
  const c=g.at(260,190,'C'),n=g.at(380,190,'N','f',nu),al=g.at(400,80,'Al(iBu)2','f',nu),h=g.at(300,80,'H','f',nu);g.b(g.at(150,190,'H3C','l'),c);
  g.b(c,n);g.ln(278,177,362,177);g.ln(278,203,362,203);g.b(n,al);const m=g.b(h,al);g.ch('+',410,172,nu);g.ch('−',480,50,nu);
  g.ar([m.x,m.y+8],[c.x+4,c.y-24],-14);g.ar([318,214],[n.x-2,n.y+27],-16);}),
 step('The imine salt stays put','The C=N compound on aluminium does not readily accept a second hydride.',130,formula('CH3CH=N–Al(iBu)2')),
 step('Water hydrolyses the imine','Water protonates N, adds to the carbon, and the C–N bond breaks. These steps are summarised.',190,formula('CH3CH=NH  +  H2O  →  CH3CHO  +  NH3','Water removes aluminium, then hydrolyses C=N.')),
 answer('Product','CH3CHO','Ethanal. NCERT also gives the Stephen reduction (SnCl2/HCl, then H2O). It reaches the same aldehyde by a different mechanism.')
 ],'One hydride stops at the imine stage, and water makes the aldehyde.','Excess reducing agent can lower the yield.');

/* 11 acid + SOCl2  and 12 alcohol + SOCl2 */
function attackS(g,left,leftLabel){
 const o=g.at(250,142,'O','f',nu);g.b(g.at(150,142,left,'l'),o);g.b(o,g.at(250,230,'H'));
 const s=g.at(440,142,'S','f',lg),top=g.at(440,48,'O','f',lg);g.b(s,top,2);g.b(s,g.at(550,142,'Cl','f',lg));const cl=g.b(s,g.at(440,230,'Cl','f',lg));
 g.ar(g.lp(o,0),[418,139],24);g.ar([449,94],[465,56],-18);
}
function loseCl(g,left){
 const o=g.at(250,142,'O','f',nu);g.b(g.at(150,142,left,'l'),o);g.b(o,g.at(250,230,'H'));g.ch('+',272,116,nu);
 const s=g.at(400,142,'S'),top=g.at(400,48,'O','f',lg),cl=g.at(520,142,'Cl','f',lg);g.b(o,s);const so=g.b(s,top),sc=g.b(s,cl);g.b(s,g.at(400,230,'Cl','f',lg));g.ch('−',432,22,lg);
 g.ar(g.lp(top,180),[so.x-10,so.y+4],-24);g.ar([sc.x,sc.y+8],[cl.x+8,cl.y+27],-24);
}
add('acid-socl2','Acid chloride formation with SOCl2','Ethanoic acid + SOCl2',[
 step('The OH oxygen attacks sulphur','One S=O π pair moves to oxygen.',265,g=>attackS(g,'CH3CO')),
 step('Chloride leaves','S=O reforms and one Cl leaves with its bond pair.',265,g=>loseCl(g,'CH3CO'),['','− Cl^−']),
 step('The O–H proton is lost','An acyl chlorosulfite forms. We show the proton separately for bookkeeping. Chloride from step 2 attacks next.',146,formula('CH3C(=O)–O–S(=O)Cl  +  H^+  +  Cl^−')),
 step('Chloride attacks the carbonyl carbon','Chloride adds to the acyl group. The C=O π pair moves to oxygen.',292,g=>{const a=S(g,{u:['O',2,lg],l:['H3C'],r:['OS(O)Cl']});below(g,'Cl','−',lg);pi(g,a.mu,a.u);}),
 step('SO2 and Cl^− leave','C=O reforms. The C–O pair moves to make S=O. A new Cl^− leaves S and pairs with the H^+ from step 3 as HCl.',280,g=>{
  const c=g.at(250,142,'C'),o=g.at(250,48,'O','f',lg),o2=g.at(380,142,'O','f',lg),s=g.at(490,142,'S'),cl=g.at(600,142,'Cl','f',lg);
  g.b(g.at(140,142,'H3C','l'),c);g.b(c,g.at(250,236,'Cl','f',nu));const co=g.b(c,o),x=g.b(c,o2),os=g.b(o2,s),sc=g.b(s,cl);g.b(s,g.at(490,48,'O','f',lg),2);g.ch('−',282,22,lg);
  g.ar(g.lp(o,180),[co.x-10,co.y+4],-24);g.ar([x.x,x.y-8],[os.x,os.y-6],26);g.ar([sc.x,sc.y+8],[cl.x+4,cl.y+27],-20);},['','− SO2, Cl^−']),
 answer('Products','CH3COOH + SOCl2 → CH3COCl + SO2(g) + HCl(g)','One Cl of SOCl2 ends in the acid chloride and the other in HCl. Both by-products are gases.',25)
 ],'SOCl2 turns OH into a better leaving group, then Cl replaces it.','A trace of DMF catalyses this reaction through another intermediate, not shown.');
add('alcohol-socl2','Alcohol to chloride with SOCl2','Ethanol + SOCl2 (pyridine)',[
 step('The alcohol oxygen attacks sulphur','One S=O π pair moves to oxygen.',265,g=>attackS(g,'CH3CH2')),
 step('Chloride leaves','S=O reforms.',265,g=>loseCl(g,'CH3CH2'),['','− Cl^−']),
 step('Pyridine takes the proton','The product is an alkyl chlorosulfite.',146,formula('CH3CH2–O–S(=O)Cl  +  C5H5NH^+')),
 step('Chloride attacks from the back','It hits the CH2 as the C–O bond breaks. SO2 and Cl^− are formed.',280,g=>{
  const cl=g.at(100,142,'Cl','f',nu),c=g.at(245,142,'CH2'),o=g.at(380,142,'O','f',lg),s=g.at(490,142,'S'),c2=g.at(600,142,'Cl','f',lg);
  g.b(g.at(245,52,'CH3'),c);const x=g.b(c,o),os=g.b(o,s),sc=g.b(s,c2);g.b(s,g.at(490,48,'O','f',lg),2);g.ch('−',76,116,nu);
  g.ar(g.lp(cl,0),[222,142],22);g.ar([x.x,x.y+9],[os.x,os.y+6],-26);g.ar([sc.x,sc.y+8],[c2.x+4,c2.y+27],-20);},['','− SO2, Cl^−']),
 answer('Products','CH3CH2Cl + SO2(g) + C5H5NH^+ Cl^−','The HCl stays in solution as pyridinium chloride.',29)
 ],'The chlorosulfite leaves as SO2 gas and Cl^−.',['With pyridine, S_N2 is common and inverts a chiral carbon. Without pyridine, S_Ni can give retention under suitable conditions.','The result depends on the alcohol and the solvent. Ethanol itself is not chiral.']);

/* 13 PBr3 */
add('alcohol-pbr3','Alcohol to bromide with PBr3','Ethanol + PBr3',[
 step('Oxygen attacks phosphorus','One Br leaves P with its bond pair.',265,g=>{
  const o=g.at(250,142,'O','f',nu);g.b(g.at(150,142,'CH3CH2','l'),o);g.b(o,g.at(250,230,'H'));
  const p=g.at(420,142,'P','f',lg),br=g.at(540,142,'Br','f',lg);const m=g.b(p,br);g.b(p,g.at(420,48,'Br','f',lg));g.b(p,g.at(420,230,'Br','f',lg));
  g.ar(g.lp(o,0),[398,139],24);g.ar([m.x,m.y+8],[br.x+6,br.y+28],-24);},['','']),
 step('Bromide attacks from the back','The oxygen is now a good leaving group. Br^− attacks carbon as the C–O bond breaks.',250,g=>{
  const br=g.at(110,140,'Br','f',nu),c=g.at(275,140,'CH2'),o=g.at(415,140,'O','f',lg);g.b(g.at(275,48,'CH3'),c);const m=g.b(c,o);
  g.b(o,g.at(415,48,'H'));g.b(o,g.at(515,140,'PBr2','f',lg));g.ch('+',440,185,lg);g.ch('−',86,114,nu);
  g.ar(g.lp(br,0),[252,140],22);g.ar([m.x,m.y+9],[o.x+2,o.y+30],-20);},['','− HOPBr2']),
 step('The other two P–Br bonds are used too','HOPBr2 reacts with two more alcohol molecules in the same way.',146,formula('HOPBr2  +  2 ROH  →  2 RBr  +  H3PO3')),
 answer('Overall change','3 CH3CH2OH + PBr3 → 3 CH3CH2Br + H3PO3','One PBr3 can convert three alcohol molecules.',28)
 ],'PBr3 activates OH, then Br^− substitutes in an S_N2 step.',['Backside S_N2 attack inverts a chiral carbon. No free carbocation forms, so carbocation rearrangement is avoided.','Tertiary alcohols do not follow this path well.']);

/* 14 Lucas, secondary */
add('lucas-secondary','Lucas test on a secondary alcohol','Propan-2-ol + conc. HCl, ZnCl2',[
 step('Zinc chloride binds the oxygen','ZnCl2 is a Lewis acid. It makes OH a better leaving group.',225,g=>{
  const c=g.at(190,140,'CH'),o=g.at(310,140,'O','f',nu),zn=g.at(460,140,'ZnCl2','f',lg);g.b(g.at(110,85,'H3C','l'),c);g.b(g.at(110,195,'H3C','l'),c);g.b(c,o);g.b(o,g.at(310,52,'H'));
  g.ar(g.lp(o,0),[440,136],30);}),
 step('The C–O bond breaks slowly','A secondary carbocation forms. This is the slow step, so cloudiness takes a few minutes.',230,g=>{
  const c=g.at(190,140,'CH'),o=g.at(320,140,'O','f',lg),zn=g.at(430,140,'ZnCl2','f',lg);g.b(g.at(110,85,'H3C','l'),c);g.b(g.at(110,195,'H3C','l'),c);const m=g.b(c,o);g.b(o,zn);g.b(o,g.at(320,52,'H'));g.ch('+',294,114,lg);g.ch('−',512,114,lg);
  g.ar([m.x,m.y+9],[o.x+2,o.y+28],-20);},['','− [HOZnCl2]^−']),
 step('Chloride captures the cation','Either face of the flat cation can be attacked.',225,g=>{
  const c=g.at(260,100,'C'),cl=g.at(430,100,'Cl','f',nu);g.b(g.at(180,45,'H3C','l'),c);g.b(g.at(180,155,'H3C','l'),c);g.b(c,g.at(260,180,'H'));g.ch('+',285,72,ink);g.ch('−',462,72,nu);
  g.ar(g.lp(cl,180),[280,101],20);}),
 step('HCl restores the catalyst','The zinc hydroxide complex is protonated to water and ZnCl2 again.',146,formula('[HOZnCl2]^−  +  H^+  →  ZnCl2  +  H2O')),
 answer('Product seen as turbidity','(CH3)2CHCl  +  H2O','The chloride does not dissolve in the reagent, so the mixture turns cloudy, usually in about five minutes.')
 ],'Secondary alcohols usually turn cloudy within minutes.',['For soluble alcohols at room temperature: tertiary usually turns cloudy at once, secondary within minutes, and primary usually stays clear. Benzylic and allylic alcohols can also react fast.','For a secondary alcohol, the path can have some S_N2 character. The carbocation picture is the usual simplification.']);

/* 15 chromic acid */
add('chromic-oxidation','Chromic acid oxidation','Propan-2-ol + acidified K2Cr2O7',[
 step('The alcohol attacks chromic acid','In acid, dichromate gives chromic acid, H2CrO4. Oxygen attacks Cr and a Cr=O π pair moves to O.',265,g=>{g.o.push('<g transform="translate(40 0)">');
  const o=g.at(230,142,'O','f',nu);g.b(g.at(130,142,'(CH3)2CH','l',ink,28),o);g.b(o,g.at(230,230,'H'));
  const cr=g.at(430,142,'Cr','f',lg);g.b(cr,g.at(430,48,'O','f',lg),2);g.b(cr,g.at(430,236,'O','f',lg),2);g.b(cr,g.at(540,100,'OH','f',lg));g.b(cr,g.at(540,190,'OH','f',lg));
  g.ar(g.lp(o,0),[405,140],24);g.ar([439,95],[455,56],-18);g.o.push('</g>');}),
 step('A chromate ester forms','Proton transfers turn one OH on Cr into water, which leaves. These steps are summarised.',146,formula('(CH3)2CH–O–Cr(=O)2OH  +  H2O')),
 step('Water removes the C–H proton','The C–H pair forms C=O. The O–Cr pair moves to chromium, which gains two electrons.',290,g=>{
  const c=g.at(240,170,'C'),o=g.at(370,170,'O','f',lg),cr=g.at(480,170,'CrO2OH','f',lg),h=g.at(240,80,'H'),w=g.at(400,75,'OH2','f',nu);
  g.b(g.at(150,120,'H3C','l'),c);g.b(g.at(150,225,'H3C','l'),c);const ch=g.b(c,h),co=g.b(c,o),oc=g.b(o,cr);
  g.ar(g.lp(w,180),[262,76],18);g.ar([ch.x+10,ch.y],[co.x,co.y-10],-22);g.ar([oc.x,oc.y+9],[cr.x+6,cr.y+28],-26);},['','']),
 answer('Products','(CH3)2C=O  +  H3O^+  +  HCrO3^−','Cr goes from +6 to +4. Further steps reduce it to green Cr^{3+}.',29)
 ],'The key step is loss of the C–H next to oxygen.','A tertiary alcohol has no C–H on that carbon, so it is not oxidised this way.');

/* 16 PCC */
add('pcc-oxidation','PCC oxidation to an aldehyde','Ethanol + PCC in CH2Cl2',[
 step('Oxygen attacks chromium','PCC is pyridinium chlorochromate. A Cr=O π pair moves to O.',265,g=>{
  const o=g.at(230,142,'O','f',nu);g.b(g.at(130,142,'CH3CH2','l'),o);g.b(o,g.at(230,230,'H'));
  const cr=g.at(430,142,'Cr','f',lg);g.b(cr,g.at(430,48,'O','f',lg),2);g.b(cr,g.at(430,236,'O','f',lg),2);g.b(cr,g.at(540,142,'Cl','f',lg));g.b(cr,g.at(525,70,'O','f',lg));g.ch('−',560,48,lg);
  g.ar(g.lp(o,0),[405,140],24);g.ar([439,95],[455,56],-18);}),
 step('Chloride leaves and a proton moves','The O–H proton ends up on an oxygen of chromium. This is simplified. A chromate ester is left.',146,formula('CH3CH2–O–CrO2(OH)  +  Cl^−')),
 step('A base removes the C–H','B is any weak base in the mixture. It becomes BH^+. The C–H pair forms C=O and the O–Cr pair moves to chromium.',290,g=>{
  const c=g.at(240,170,'C'),o=g.at(370,170,'O','f',lg),cr=g.at(480,170,'CrO2OH','f',lg),h=g.at(240,80,'H'),b=g.at(400,75,'B','f',nu);
  g.b(g.at(150,170,'H3C','l'),c);g.b(c,g.at(240,255,'H'));const ch=g.b(c,h),co=g.b(c,o),oc=g.b(o,cr);
  g.ar(g.lp(b,180),[262,76],18);g.ar([ch.x+10,ch.y],[co.x,co.y-10],-22);g.ar([oc.x,oc.y+9],[cr.x+6,cr.y+28],-26);}),
 answer('Products','CH3CHO  +  BH^+  +  HCrO3^−','Ethanal. Cr goes from +6 to +4 in this step.')
 ],'With no water, oxidation stops at the aldehyde.','In water the aldehyde forms a hydrate, which chromium can oxidise again to the acid.');

/* 17 aspirin, 18 alcohol + anhydride */
function anhydride(g,x,y){
 const c=g.at(x,y,'C'),o=g.at(x,y-94,'O','f',lg);g.b(g.at(x-108,y,'H3C','l'),c);g.b(c,g.at(x+108,y,'OCOCH3','f',lg));return{c,o,m:g.b(c,o,2)};
}
const activate=g=>{const c=g.at(200,148,'C'),o=g.at(200,54,'O','f',lg),h=g.at(350,54,'H'),w=g.at(465,54,'OH2');g.b(g.at(92,148,'H3C','l'),c);g.b(c,g.at(315,148,'OCOCH3','f',lg));g.b(c,o,2);const m=g.b(h,w);g.ch('+',489,28);
 g.ar(g.lp(o,0),[329,50],22);g.ar([m.x,m.y+8],[w.x+2,w.y+26],-20);};
function aryl(g,cx,cy,sub){const V=g.ring(cx,cy,[0,2,4]);const v=V[1],w=V[2];
 const a=g.at(v.x+60,v.y-34,'COOH','f');g.b(v,a);const o=g.at(w.x+60,w.y+34,sub,'f',nu);g.b(w,o);return o;}
add('aspirin','Making aspirin','Salicylic acid + ethanoic anhydride, acid catalyst',[
 step('Acid activates the anhydride','One carbonyl oxygen is protonated.',190,activate,['','− H2O']),
 step('The phenol oxygen attacks','The OH on the ring is the nucleophile. The COOH oxygen is a much weaker one.',330,g=>{
  const c=g.at(470,200,'C'),o=g.at(470,106,'OH','f',lg);g.b(c,g.at(578,200,'CH3'));g.b(c,g.at(470,292,'OCOCH3','f',lg));const m=g.b(c,o,2);g.ch('+',444,86,lg);
  const O=aryl(g,160,150,'OH');g.ar(g.lp(O,0,44),[448,206],-22);g.ar([m.x+10,m.y],[o.x+44,o.y+14],-22);}),
 step('Proton transfers','The proton moves from the new C–O oxygen to the leaving ethanoate. These transfers are summarised.',146,formula('Ar–O–C(OH)(CH3)–O^+(H)COCH3','Ar = 2-carboxyphenyl')),
 step('Ethanoic acid leaves','An OH lone pair reforms C=O.',260,g=>{const a=S(g,{u:['OH',1,lg],l:['ArO'],r:['O(H)COCH3',1,lg],d:['CH3']},300);g.ch('+',433,108,lg);back(g,a.u,a.mu);leave(g,a.mr,a.r);},['','− CH3COOH']),
 step('Lose the last proton','This gives the ester and regenerates H^+.',146,formula('ArO–C(=OH^+)CH3  →  ArOCOCH3  +  H^+')),
 {h:'Aspirin (2-acetoxybenzoic acid)',cap:'Ethanoic acid is the other product.',end:1,H:190,d(g){aryl(g,260,95,'OCOCH3');}}
 ],'Mainly the phenol OH is acetylated.','Aspirin is an ester, so moisture slowly hydrolyses it back to salicylic acid and ethanoic acid.');
add('alcohol-anhydride','Ester from an alcohol and anhydride','Ethanol + ethanoic anhydride, catalytic H2SO4',[
 step('Acid activates the anhydride','One carbonyl oxygen is protonated.',190,activate,['','− H2O']),
 step('Ethanol attacks','The C=O π pair moves onto the positive oxygen.',292,g=>{const a=S(g,{u:['OH',2,lg],l:['H3C'],r:['OCOCH3',1,lg]});g.ch('+',333,28,lg);
  const o=g.at(360,250,'O','f',nu);g.b(g.at(252,250,'C2H5','l'),o);g.b(o,g.at(468,250,'H'));g.ar(g.lp(o,-90),[360,164],16);pi(g,a.mu,a.u);}),
 step('Proton transfers','A proton moves from the ethoxy oxygen to the leaving ethanoate oxygen. This is summarised.',146,formula('CH3C(OH)(OC2H5)–O^+(H)COCH3')),
 step('Ethanoic acid leaves','An OH lone pair reforms C=O.',260,g=>{const a=S(g,{u:['OH',1,lg],l:['H3C'],r:['O(H)COCH3',1,lg],d:['OC2H5']},320);g.ch('+',453,108,lg);back(g,a.u,a.mu);leave(g,a.mr,a.r);},['','− CH3COOH']),
 step('Lose the last proton','This gives the ester and regenerates H^+.',146,formula('CH3C(=OH^+)OC2H5  →  CH3COOC2H5  +  H^+',' ',28)),
 answer('Products','CH3COOC2H5  +  CH3COOH','One half of the anhydride ends up in the ester.')
 ],'An anhydride acylates an alcohol and releases one acid molecule.','Pyridine is another way to run this acylation.');

/* 19 Gabriel */
function phth(g,cx,cy,{n='N',nH=false,charge=false}={}){
 g.ring(cx,cy,[2,4,0]);const V1={x:cx+47.6,y:cy-27.5,l:0,r:0,h:0},V2={x:cx+47.6,y:cy+27.5,l:0,r:0,h:0};
 const a={x:cx+100,y:cy-45,l:0,r:0,h:0},b={x:cx+100,y:cy+45,l:0,r:0,h:0},N=g.at(cx+140,cy,n,'f',nu),o1=g.at(cx+100,cy-112,'O','f',lg),o2=g.at(cx+100,cy+112,'O','f',lg);
 g.b(V1,a);g.b(V2,b);const an=g.b(a,N),bn=g.b(b,N);const c1=g.b(a,o1,2);g.b(b,o2,2);return{a,b,N,o1,o2,an,c1};}
add('gabriel','Gabriel synthesis: salt and hydrolysis','Phthalimide + KOH, then R–X, then NaOH (R = ethyl)',[
 step('KOH removes the acidic N–H','The two C=O groups share the negative charge, so this N–H is acidic.',290,g=>{
  const p=phth(g,160,140);const h=g.at(p.N.x+85,p.N.y,'H'),o=g.at(p.N.x+85,40,'OH','f',lg);const m=g.b(p.N,h);g.ch('−',p.N.x+118,18,lg);
  g.ar(g.lp(o,90),[h.x,h.y-24],10);g.ar([m.x,m.y+8],[p.N.x+8,p.N.y+22],22);},['','− H2O']),
 step('The anion does one S_N2 attack','The nitrogen can be alkylated only once, so no secondary amine forms.',290,g=>{
  const p=phth(g,130,140);const c=g.at(430,140,'CH2'),x=g.at(560,140,'Br','f',lg);g.b(g.at(430,52,'CH3'),c);const m=g.b(c,x);g.ch('−',p.N.x+4,p.N.y-38,nu);
  g.ar(g.lp(p.N,0),[406,138],24);g.ar([m.x,m.y+8],[x.x+4,x.y+28],-20);},['','− Br^−']),
 step('Hydroxide attacks a C=O','N-Ethylphthalimide is hydrolysed. The π pair moves to oxygen.',300,g=>{
  const p=phth(g,160,150,{n:'NC2H5'});const o=g.at(p.a.x+130,p.a.y,'OH','f',lg);g.ch('−',o.x+32,o.y-26,lg);
  g.ar(g.lp(o,180),[p.a.x+22,p.a.y-4],22);g.ar([p.c1.x+10,p.c1.y],[p.o1.x+22,p.o1.y+10],-20);}),
 step('The ring opens','C=O reforms and the C–N bond breaks. A proton moves so the products are a carboxylate and an amide.',146,formula('2-(C2H5NHCO)C6H4–COO^−','One C–N bond has broken.',28)),
 step('The second C–N bond is hydrolysed','Hydroxide attacks the amide in the same way. Vigorous heating is needed.',146,formula('2-(C2H5NHCO)C6H4COO^− + OH^−','→ C6H4(COO^−)2  +  C2H5NH2',28)),
 answer('Products','C2H5NH2  +  C6H4(COO^−)2','Ethylamine and the phthalate ion.',29)
 ],'Gabriel synthesis gives a clean primary amine.',['Use an unhindered primary alkyl halide. Tertiary halides block S_N2, and elimination may compete.','Ordinary aryl halides do not take part in step 2, so aniline cannot be made this way.','Hydrazine can be used instead of hydrolysis to release the amine.']);

/* 20 aniline acetylation */
function phNH(g,x,y,rest){const V=g.ring(x,y,[1,3,5]);const n=g.at(x+130,y-27.5,rest,'f',nu);g.b(V[1],n);return n;}
add('aniline-acetylation','Acetylation of aniline','Aniline + ethanoic anhydride, pyridine',[
 step('The nitrogen attacks a C=O','The C=O π pair moves to oxygen.',320,g=>{
  const a=anhydride(g,460,140);const n=phNH(g,90,250,'NH2');pi(g,a.m,a.o);g.ar(g.lp(n,0,54),[444,153],-18);}),
 step('Ethanoate leaves','C=O reforms. The nitrogen is positive until it loses a proton.',260,g=>{const a=S(g,{u:['O',1,lg],l:['H3C'],r:['OCOCH3',1,lg],d:['NH2C6H5',1,nu]},340);g.ch('−',370,22,lg);g.ch('+',300,205,nu);back(g,a.u,a.mu);leave(g,a.mr,a.r);},['','− CH3COO^−']),
 step('Pyridine removes the N–H','The N–H pair stays on nitrogen.',250,g=>{
  const n=g.at(345,142,'N','f',nu),h=g.at(345,52,'H'),b=g.at(500,52,'NC5H5','f',nu),c=g.at(228,142,'C');g.b(c,g.at(228,52,'O','f',lg),2);g.b(g.at(121,142,'H3C','l'),c);g.b(c,n);g.b(n,g.at(345,230,'H'));g.b(n,g.at(455,142,'C6H5'));g.ch('+',318,115,nu);
  const m=g.b(n,h);g.ar(g.lp(b,180),[367,50],18);g.ar([m.x+8,m.y],[n.x+20,n.y-8],22);},['','']),
 answer('Net acetylation','C6H5NH2 + (CH3CO)2O → CH3CONHC6H5 + CH3COOH','Acetanilide forms. Pyridine can accept a proton from ethanoic acid, so pyridinium and ethanoate ions are also present.',23)
 ],'The lone pair on N acts as the nucleophile.','Acetylation lowers the activating power of the NH2 group, which helps to control later ring substitution.');
