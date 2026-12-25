// Batch 6: alkenes, alkynes, aromatic substitution and diazonium salts.
const {C,figure}=require('./lib.cjs');
const {nu,lg,ink,mute}=C;
const step=(h,cap,H,d,down=['',''])=>({h,cap,H,d,down});
const answer=(h,formula,cap,z=31)=>({h,cap,H:92,end:1,d(g){g.text(formula,360,56,z,ink,'middle',true)}});
const add=(id,title,ex,panels,key,extra)=>figure(id,title,ex,panels,key,[].concat(extra));
const formula=(s,cap='',z=30)=>g=>{g.text(s,360,58,z,ink,'middle');if(cap)g.text(cap,360,106,25,mute,'middle')};
// Triple bond between two atoms on the same height.
const tri=(g,a,b)=>{const m=g.b(a,b),x1=a.x+a.r,x2=b.x-b.l;for(const s of[-10,10])g.ln(x1,a.y+s,x2,a.y+s);return m;};

/* Aromatic substitution. The new group joins V[2], para to the donor on V[5]. */
const CX=250,CY=150,mid=(V,i,k=1)=>{const a=V[i],b=V[(i+1)%6],x=(a.x+b.x)/2,y=(a.y+b.y)/2,L=Math.hypot(x-CX,y-CY);return[x+(x-CX)/L*13*k,y+(y-CY)/L*13*k];};
function donor(g,V,d,order,charge){if(!d)return null;
 let a;
 if(d==='amide'){a=g.at(132,86,'N','f',nu);g.b(g.at(72,86,'Ac','l',ink),a);g.b(a,g.at(132,160,'H'));}
 else a=g.at(135,86,d,'l',nu);
 const m=g.b(a,V[5],order);if(charge)g.ch(charge,d==='O'?106:d==='amide'?112:125,d==='O'?68:48,nu);return{a,m};}
// Ring attack: electrophile E at 420,180 is drawn by e(g) and returns the atom that is attacked.
function attack(g,d,e,charge){const V=g.ring(CX,CY,[0,2,4],60),D=donor(g,V,d,1,charge),t=e(g);
 if(D){g.ar(g.lp(D.a,-70,27,nu),[D.m.x+5,D.m.y-9],16);g.ar(mid(V,4),mid(V,3),-13);}
 const p=mid(V,2);g.ar(p,[t.x-t.l-2,t.y+6],-34);}
// Loss of H from the ring carbon: the C-H pair re-forms the double bond.
function lose(g,d,label,base,lost){
 const V=g.ring(CX,CY,d?[0,3]:[0,4],60),D=donor(g,V,d,2,d&&d!=='O'?'+':'');
 g.b(V[2],g.at(410,142,label,'f',lg));const h=g.at(355,252,'H'),m=g.b(V[2],h);
 const b=g.at(505,252,base[0],'f',nu);if(base[3])g.b(b,g.at(600,252,base[3],'f',nu));if(base[1])g.ch(base[1],base[2],226,nu);
 if(!d)g.ch('+',250,186,ink);
 if(base[3])g.ar([552,243],[372,236],-34);else g.ar(g.lp(b,180,27,nu),[377,250],16);g.ar([m.x-7,m.y+5],mid(V,2),14);
 if(D){g.ar(mid(V,3),mid(V,4),13);g.ar([D.m.x+4,D.m.y-9],[D.a.x+18,D.a.y-20],-14);}}
function product(g,d,label){const V=g.ring(300,110,[0,2,4],55);if(d)g.b(g.at(190,50,d,'l',nu),V[5]);g.b(V[2],g.at(420,170,label,'f',lg));}
const EE=(a,b)=>g=>{const x=g.at(420,180,a,'f',lg),y=g.at(540,180,b,'f',lg),m=g.b(x,y,1,lg);g.ar([m.x,m.y-8],[y.x+4,y.y-25],20);return x;};

/* 1 ozonolysis */
add('ozonolysis','Ozonolysis of an alkene','But-2-ene: 1. O3  2. Zn / H2O',[
 step('Ozone adds across C=C','Three electron pairs move in a ring. Both C–O bonds form in one step.',280,g=>{
  const a=g.at(270,225,'H3CHC','l'),b=g.at(450,225,'CHCH3'),o1=g.at(250,112,'O','f',nu),o2=g.at(360,52,'O','f',nu),o3=g.at(470,112,'O','f',nu);
  const m=g.b(a,b,2);g.b(o1,o2);const n=g.b(o2,o3,2);g.ch('−',220,94,nu);g.ch('+',338,24,nu);
  g.ar(g.lp(o1,90,27,nu),[268,201],16);g.ar([m.x+10,m.y-11],[462,136],-20);g.ar([n.x+8,n.y-13],[384,36],-14);},['','molozonide']),
 step('The first ozonide splits','The C–C pair becomes a C=O π bond on the right. An O lone pair makes C=O^+ on the left as an O–O bond breaks.',270,g=>{
  const a=g.at(270,215,'H3CHC','l'),b=g.at(450,215,'CHCH3'),o1=g.at(270,100,'O','f',nu),o2=g.at(360,50,'O','f',nu),o3=g.at(450,100,'O','f',nu);
  const cc=g.b(a,b),l=g.b(a,o1),r=g.b(b,o3);g.b(o1,o2);const oo=g.b(o2,o3);
  g.ar(g.lp(o1,180,27,nu),[l.x-9,l.y],-24);g.ar([cc.x+14,cc.y-9],[r.x-9,r.y+8],-18);g.ar([oo.x+7,oo.y-9],[384,34],-14);}),
 step('The two pieces join again','The carbonyl oxide on the left is called the Criegee intermediate. It turns round and adds to the aldehyde, which closes the ozonide ring.',290,g=>{
  const c1=g.at(250,225,'H3CHC','l'),o1=g.at(250,105,'O','f',nu),o2=g.at(355,50,'O','f',nu),c2=g.at(470,105,'CHCH3'),o3=g.at(425,225,'O','f',lg);
  const m=g.b(c1,o1,2);g.b(o1,o2);const n=g.b(c2,o3,2);g.ch('+',226,78,nu);g.ch('−',340,18,nu);
  g.ar(g.lp(o2,0,27,nu),[464,80],18);g.ar([n.x-10,n.y],[276,214],-24);g.ar([m.x-10,m.y],[230,124],24);},['','ozonide']),
 step('Zinc and water open the ozonide','Zn takes up the extra oxygen atom, so H2O2 is not left to oxidise the aldehyde. The bond changes here are summarised.',245,g=>{
  const a=g.at(270,190,'H3CHC','l'),o1=g.at(270,85,'O','f',nu),o2=g.at(410,85,'O','f',nu),b=g.at(410,190,'CHCH3'),o3=g.at(340,225,'O','f',lg);
  g.b(a,o1);g.b(o1,o2);g.b(o2,b);g.b(b,o3);g.b(o3,a);g.text('ozonide',340,40,25,mute,'middle');},['Zn, H2O','− Zn(OH)2']),
 answer('Products','2 CH3CHO','Two molecules of ethanal. Each C=C carbon now carries a C=O.')
 ],'Cut the C=C and put O on each end.',['Oxidative work-up with H2O2 gives two molecules of ethanoic acid instead.','An alkene carbon with two alkyl groups gives a ketone.']);

/* 2 hydroboration */
add('hydroboration','Hydroboration–oxidation','Propene: 1. BH3·THF  2. H2O2 / OH^−',[
 step('B and H add together','The π pair bonds to B at the CH2 end while H moves to the middle carbon. Both add to the same face.',280,g=>{
  const a=g.at(260,220,'H2C','l'),b=g.at(410,220,'CH'),bo=g.at(260,85,'H2B','l',lg),h=g.at(410,85,'H','f',nu);
  const m=g.b(a,b,2),n=g.b(bo,h);g.b(b,g.at(520,220,'CH3'));
  g.ar([m.x-20,m.y-11],[270,111],16);g.ar([n.x+20,n.y+9],[402,194],16);}),
 step('Repeat with two more alkenes','Each B–H adds in the same way.',142,formula('3 CH3CH=CH2 + BH3 → (CH3CH2CH2)3B','A trialkylborane',28),['H2O2, OH^−','']),
 step('HOO^− bonds to boron','OH^− takes H^+ from H2O2 to give HOO^−. Boron has an empty orbital and accepts its lone pair. R is CH3CH2CH2.',255,g=>{
  const o=g.at(210,130,'HOO','l',nu),b=g.at(400,130,'B','f',lg);g.b(b,g.at(400,38,'R'));g.b(b,g.at(400,222,'R'));g.b(b,g.at(505,130,'R'));
  g.ch('−',232,96,nu);g.ar(g.lp(o,0,27,nu),[378,128],20);}),
 step('R moves from B to O','The B–C pair shifts to the next oxygen as the weak O–O bond breaks. The group keeps its shape as it moves.',260,g=>{
  const b=g.at(290,140,'B','f',lg),r=g.at(290,46,'R'),o=g.at(410,140,'O','f',nu),oh=g.at(525,140,'OH','f',nu);
  const m=g.b(b,r);g.b(b,g.at(290,232,'R'));g.b(g.at(190,140,'R'),b);g.b(b,o);const n=g.b(o,oh);g.ch('−',262,112,lg);
  g.ar([m.x+9,m.y],[402,115],24);g.ar([n.x,n.y+8],[531,167],-20);},['','− OH^−']),
 step('Free the alcohol','The other two R groups move in the same way. Base and water then cut the B–O bonds, not the C–O bonds. This is summarised.',142,formula('B(OR)3 + 3 H2O → 3 ROH + H3BO3','Boric acid is present as borate in base.')),
 answer('Product','CH3CH2CH2OH','Propan-1-ol. OH is on the end carbon, where B was.')
 ],'B goes to the less crowded carbon, and OH takes its place.',['The alcohol oxygen comes from H2O2. No free carbocation forms.','With 1-methylcyclohexene the added H and OH are cis, so CH3 and OH are trans.']);

/* 3 Baeyer */
add('baeyer-dihydroxylation','Baeyer test: a diol forms','Ethene + cold, dilute, alkaline KMnO4',[
 step('Permanganate adds in one step','Both C–O bonds form on the same face. Mn goes from +7 to +5.',290,g=>{
  const a=g.at(270,230,'H2C','l'),b=g.at(450,230,'CH2'),o1=g.at(270,115,'O','f',nu),mn=g.at(360,75,'Mn','f',lg),o2=g.at(450,115,'O','f',nu);
  const m=g.b(a,b,2),l=g.b(o1,mn,2),r=g.b(mn,o2,2);g.b(mn,g.at(300,18,'O'),2);g.b(mn,g.at(425,18,'O'));g.ch('−',455,8,ink);
  g.ar([l.x+3,l.y+11],[280,206],-26);g.ar([m.x+22,m.y-11],[436,138],-14);g.ar([r.x+7,r.y-13],[394,62],-10);}),
 step('A cyclic manganate ester','Mn is now +5. Both oxygens sit on the same side of the C–C bond.',275,g=>{
  const a=g.at(270,225,'H2C','l'),b=g.at(450,225,'CH2'),o1=g.at(270,120,'O','f',nu),mn=g.at(360,75,'Mn','f',lg),o2=g.at(450,120,'O','f',nu);
  g.b(a,b);g.b(a,o1);g.b(b,o2);g.b(o1,mn);g.b(mn,o2);g.b(mn,g.at(300,18,'O'),2);g.b(mn,g.at(425,18,'O'));g.ch('−',455,8,ink);},['H2O','']),
 step('Water breaks the Mn–O bonds','The C–O bonds stay, so both O atoms remain where they were added. Mn ends at +4 in brown MnO2. These steps are summarised.',142,formula('cyclic ester + H2O → HOCH2–CH2OH','Purple colour fades, brown MnO2 appears.')),
 answer('Overall change','3 C2H4 + 2 KMnO4 + 4 H2O → 3 C2H4(OH)2 + 2 MnO2 + 2 KOH','Ethane-1,2-diol (ethylene glycol) forms.',22)
 ],'Syn addition: both O atoms join the same face of C=C.',['With a ring alkene such as cyclohexene the syn addition shows, because the diol is cis.','Hot or acidic KMnO4 goes further and cuts the carbon chain.']);

/* 4 alkyne + HBr */
add('alkyne-hbr','Adding HBr twice to an alkyne','Ethyne + 2 HBr, no peroxide',[
 step('A π pair takes H from H–Br','The usual simple picture has a vinylic carbocation next. It is not very stable, so the real step may be more concerted.',215,g=>{
  const a=g.at(215,165,'HC','l'),b=g.at(345,165,'CH'),h=g.at(290,55,'H'),x=g.at(410,55,'Br','f',lg);
  tri(g,a,b);const n=g.b(h,x,1,lg);g.ar([278,146],[286,82],16);g.ar([n.x,n.y+8],[414,82],-18);}),
 step('Bromide joins the cation','This gives bromoethene.',165,g=>{
  const a=g.at(230,95,'H2C','l'),b=g.at(345,95,'CH');g.b(a,b,2);g.ch('+',345,58,ink);const x=g.at(520,95,'Br','f',nu);g.ch('−',550,66,nu);
  g.ar(g.lp(x,180,28,nu),[388,95],22);},['','CH2=CHBr']),
 step('A second H–Br is attacked','H goes to the CH2 end, so the + charge is on the carbon that has Br.',215,g=>{
  const a=g.at(235,165,'H2C','l'),b=g.at(365,165,'CHBr'),h=g.at(255,55,'H'),x=g.at(375,55,'Br','f',lg);
  const m=g.b(a,b,2),n=g.b(h,x,1,lg);g.ar([m.x-8,m.y-11],[258,82],18);g.ar([n.x,n.y+8],[379,82],-18);}),
 step('Bromide joins the same carbon','A Br lone pair helps to hold the + charge there.',255,g=>{
  const c=g.at(330,130,'C');g.b(g.at(215,130,'H3C','l'),c);g.b(c,g.at(330,42,'Br','f',lg));g.b(c,g.at(330,220,'H'));g.ch('+',362,108,ink);
  const x=g.at(510,130,'Br','f',nu);g.ch('−',540,101,nu);g.ar(g.lp(x,180,28,nu),[354,136],-22);}),
 answer('Product','CH3–CHBr2','1,1-Dibromoethane, a gem-dihalide.')
 ],'Both Br atoms end on the same carbon.','Ethyne is symmetric, so the first H can join either carbon. With propyne, H goes to the end carbon both times (Markovnikov) and the product is 2,2-dibromopropane.');

/* 5 alkyne + Br2 */
add('alkyne-br2','Adding Br2 twice to an alkyne','Ethyne + excess Br2',[
 step('A π pair attacks bromine','Three pairs move together. The π pair and a Br lone pair make the two C–Br bonds of the ring, and the Br–Br pair leaves with the far bromine.',250,g=>{
  const a=g.at(280,200,'HC','l'),b=g.at(440,200,'CH'),x=g.at(360,80,'Br','f',lg),y=g.at(490,80,'Br','f',lg);
  tri(g,a,b);const n=g.b(x,y,1,lg);g.ar([335,181],[346,105],18);g.ar(g.lp(x,62,29,lg),[430,175],16);g.ar([n.x,n.y-8],[494,54],18);},['','− Br^−']),
 step('Bromide attacks from the other side','It bonds to carbon as one C–Br bond of the ring opens.',275,g=>{
  const a=g.at(285,130,'HC','l'),b=g.at(435,130,'CH'),x=g.at(360,45,'Br','f',lg);g.b(a,b,2);g.b(a,x);const n=g.b(b,x);g.ch('+',360,8,lg);
  const y=g.at(435,250,'Br','f',nu);g.ch('−',466,224,nu);g.ar(g.lp(y,-90,28,nu),[435,156],16);g.ar([n.x+9,n.y-7],[388,38],-14);}),
 step('trans-1,2-Dibromoethene','The two Br atoms are on opposite sides. This is usually the main product with one Br2.',230,g=>{
  const a=g.at(295,120,'C'),b=g.at(425,120,'C');g.b(a,b,2);g.b(g.at(225,50,'Br','f',lg),a);g.b(g.at(225,190,'H'),a);g.b(b,g.at(495,50,'H'));g.b(b,g.at(495,190,'Br','f',lg));},['Br2','']),
 step('A second Br2 adds','It follows the same path as bromine addition to an alkene.',142,formula('BrCH=CHBr + Br2 → Br2CH–CHBr2','A second bromonium ion forms and opens.')),
 answer('Product','Br2CH–CHBr2','1,1,2,2-Tetrabromoethane. Bromine is consumed during addition. Excess bromine leaves a residual orange colour.')
 ],'Each Br2 uses up one π bond.','Alkynes usually react with Br2 more slowly than alkenes do.');

/* 6 dissolving metal */
const bent=(g,right)=>{const a=g.at(290,140,'C'),b=g.at(420,140,'C');g.b(a,b,2);g.b(g.at(220,70,'H'),a);g.b(g.at(215,210,'H3C','l'),a);g.b(b,g.at(490,70,'CH3'));return{a,b};};
add('dissolving-metal','Alkyne to trans alkene with sodium','But-2-yne + Na in liquid NH3',[
 step('Na gives one electron','Half-headed arrows move one electron each. One carbon ends with a pair and a − charge, the other with a single electron.',215,g=>{
  const a=g.at(290,140,'C'),b=g.at(430,140,'C');g.b(g.at(185,140,'H3C','l'),a);tri(g,a,b);g.b(b,g.at(535,140,'CH3'));
  const na=g.at(130,50,'Na','f',nu),p=g.rad(na,0,38,nu);g.fh(p,[280,116],20);g.fh([350,122],[306,116],-14,1);g.fh([370,122],[414,116],14,-1);},['','radical anion']),
 step('It takes H from NH3','The radical anion is bent, with the CH3 groups apart. The lone pair on carbon takes a proton, and the N–H pair stays on N.',260,g=>{
  const a=g.at(290,150,'C'),b=g.at(420,150,'C');g.b(g.at(215,220,'H3C','l'),a);g.b(a,b,2);g.b(b,g.at(490,80,'CH3'));g.rad(b,55,27);g.ch('−',248,152,ink);
  const h=g.at(215,45,'H'),n=g.at(325,45,'NH2','f',lg),m=g.b(h,n);g.ar(g.lp(a,-120,28),[224,70],-16);g.ar([m.x,m.y+8],[329,72],-16);},['','− NH2^−']),
 step('A second Na gives an electron','The vinylic radical becomes a vinylic anion. The two CH3 groups sit on opposite sides, where they are less crowded.',260,g=>{
  const {b}=bent(g);const q=g.rad(b,55,27);const na=g.at(590,215,'Na','f',nu),p=g.rad(na,180,30,nu);g.fh(p,[q[0]+6,q[1]+3],-14);},['','vinylic anion']),
 step('A second proton comes from NH3','The new H joins on the side opposite to the first H.',300,g=>{
  const {b}=bent(g);g.ch('−',462,150,ink);const h=g.at(420,262,'H'),n=g.at(530,262,'NH2','f',lg),m=g.b(h,n);
  g.ar(g.lp(b,90,27),[414,238],-18);g.ar([m.x,m.y-8],[534,236],18);},['','− NH2^−']),
 {h:'Product: trans-but-2-ene',cap:'Overall: CH3C≡CCH3 + 2 Na + 2 NH3 → trans-but-2-ene + 2 NaNH2. Compare: H2 with Lindlar catalyst gives the cis alkene.',H:242,end:1,d(g){const {b}=bent(g);g.b(b,g.at(490,210,'H'));}}
 ],'Two electrons from Na and two protons from NH3.',['With Lindlar catalyst both H atoms come from the metal surface, so they add to the same side.','Under these conditions a terminal alkyne tends to form its acetylide ion, so this reduction is mainly useful for internal alkynes.']);

/* 7 double dehydrohalogenation */
add('double-dehydrohalogenation','Dihalide to alkyne: HBr lost twice','1. Alcoholic KOH  2. excess NaNH2  3. H2O',[
 step('1,2-Dibromoethane loses HBr','KOH in ethanol gives some C2H5O^−. It takes H as Br leaves from the next carbon, all in one step.',260,g=>{
  const a=g.at(310,150,'CH'),b=g.at(450,150,'CH2'),h=g.at(310,55,'H'),x=g.at(450,240,'Br','f',lg);g.b(g.at(200,150,'Br','l'),a);
  const m=g.b(a,b),n=g.b(a,h),q=g.b(b,x);const o=g.at(170,55,'C2H5O','l',nu);g.ch('−',190,24,nu);
  g.ar(g.lp(o,0,28,nu),[288,55],16);g.ar([n.x+8,n.y],[m.x+4,m.y-9],18);g.ar([q.x+8,q.y],[476,232],16);},['','− C2H5OH, Br^−']),
 step('Second loss needs a stronger base','Bromoethene reacts slowly, so NaNH2 is used. The same kind of electron movement makes the second π bond.',260,g=>{
  const a=g.at(310,150,'C'),b=g.at(450,150,'CH'),h=g.at(310,55,'H'),x=g.at(450,240,'Br','f',lg);g.b(g.at(215,150,'H'),a);
  const m=g.b(a,b,2),n=g.b(a,h),q=g.b(b,x);const o=g.at(180,55,'H2N','l',nu);g.ch('−',200,24,nu);
  g.ar(g.lp(o,0,28,nu),[288,55],16);g.ar([n.x+8,n.y],[m.x+4,m.y-13],18);g.ar([q.x+8,q.y],[476,232],16);},['','− NH3, Br^−']),
 step('Extra NaNH2 removes the alkyne H','The H on a terminal alkyne is weakly acidic, so more NaNH2 is needed.',165,g=>{
  const a=g.at(160,90,'HC','l'),b=g.at(280,90,'C'),h=g.at(385,90,'H'),n=g.at(530,90,'NH2','f',nu);tri(g,a,b);const m=g.b(b,h);g.ch('−',566,58,nu);
  g.ar(g.lp(n,180,28,nu),[407,87],16);g.ar([m.x,m.y-8],[288,65],-16);},['','− NH3']),
 step('Water puts the H back','Work-up turns the acetylide ion into ethyne.',142,formula('HC≡C^− + H2O → HC≡CH + OH^−')),
 answer('Product','HC≡CH','Ethyne. Two HBr units have been lost.')
 ],'Each loss of HBr adds one π bond.',['Excess NaNH2 can also carry out both eliminations under suitable conditions.','A dihalide with both Br atoms on one carbon (gem) also gives an alkyne this way.']);

/* 8 zinc */
add('zinc-dehalogenation','Dihalide to alkene with zinc','1,2-Dibromoethane + Zn, heat',[
 step('Zinc supplies two electrons','Zn is oxidised at the metal surface.',142,formula('Zn → Zn^{2+} + 2 e^−')),
 step('Both C–Br bonds break','Zn supplies two electrons overall. Both C–Br bonds break and a C=C bond forms. This is a simplified net picture: no curved arrows are drawn because the surface steps are not fully settled.',235,g=>{
  const a=g.at(130,130,'H2C','l'),b=g.at(235,130,'CH2'),x=g.at(130,38,'Br','f',lg),y=g.at(235,222,'Br','f',lg);g.b(a,b);g.b(a,x,1,lg);g.b(b,y,1,lg);
  g.rx(315,130,395,130);g.text('+ 2 e^−',355,112,26,nu,'middle');
  const c=g.at(465,130,'H2C','l'),d=g.at(560,130,'CH2');g.b(c,d,2);g.text('+ 2 Br^−',520,205,30,lg,'middle');}),
 answer('Net change','BrCH2CH2Br + Zn → CH2=CH2 + ZnBr2','Ethene and zinc bromide form.',29)
 ],'Zn loses two electrons, and the two Br atoms leave as Br^−.','A C–Zn intermediate on the metal surface is one possible pathway.');

/* 9 cold sulphuric acid */
const propH=(g,label)=>{const a=g.at(215,165,'H2C','l'),b=g.at(345,165,'CH');const m=g.b(a,b,2);g.b(b,g.at(455,165,'CH3'));
 const h=g.at(240,55,'H'),o=g.at(365,55,label,'f',lg),n=g.b(h,o);g.ar([m.x-10,m.y-11],[242,82],18);g.ar([n.x,n.y+8],[368,82],-18);};
add('alkene-h2so4','Cold sulphuric acid and an alkene','Propene + cold, conc. H2SO4',[
 step('The alkene takes a proton','H goes to the CH2 end, which leaves the more stable secondary carbocation.',215,g=>propH(g,'OSO3H')),
 step('Hydrogensulphate joins the cation','An O lone pair makes the new C–O bond.',255,g=>{
  const c=g.at(300,130,'C');g.b(g.at(190,130,'H3C','l'),c);g.b(c,g.at(300,42,'CH3'));g.b(c,g.at(300,220,'H'));g.ch('+',330,108,ink);
  const o=g.at(470,130,'OSO3H','f',nu);g.ch('−',476,98,nu);g.ar(g.lp(o,180,28,nu),[324,136],-22);}),
 answer('Product','(CH3)2CH–OSO3H','Isopropyl hydrogen sulphate.'),
 ],'H and OSO3H add across C=C, following Markovnikov’s rule.','Warming the product with water replaces OSO3H by OH and gives propan-2-ol. With ethene the free primary cation is very unstable, so the addition is probably more concerted.');

/* 10 cumene */
const iPr=g=>{const c=g.at(420,180,'C','f',lg);g.b(c,g.at(420,92,'CH3'));g.b(c,g.at(420,268,'CH3'));g.b(c,g.at(515,180,'H'));g.ch('+',446,152,lg);return c;};
add('cumene-alkylation','Making cumene from propene','Benzene + propene, H3PO4 catalyst',[
 step('Acid protonates propene','The more stable secondary carbocation forms.',215,g=>propH(g,'OPO3H2')),
 step('The ring attacks the cation','A ring π pair makes the new C–C bond.',300,g=>attack(g,'',iPr),['slow','']),
 step('H^+ is lost','One resonance form is drawn; the + charge is shared by three ring carbons. The C–H pair restores the ring.',285,g=>lose(g,'','CH(CH3)2',['OPO3H2','−',513]),['','H3PO4 is made again']),
 {h:'Product: cumene',cap:'Cumene is 2-phenylpropane (isopropylbenzene).',H:200,end:1,d(g){product(g,'','CH(CH3)2');}}
 ],'Propene plus acid is a source of the isopropyl cation.','Cumene is made this way on a large scale because it is the starting material for phenol and propanone.');

/* 11 rearrangement */
add('friedel-rearrangement','Friedel–Crafts with rearrangement','Benzene + 1-chloropropane, anhydrous AlCl3',[
 step('AlCl3 binds chlorine','This weakens the C–Cl bond.',130,g=>{
  const a=g.at(290,75,'CH3CH2CH2','l'),x=g.at(400,75,'Cl','f',lg),t=g.at(560,75,'AlCl3');g.b(a,x);g.ar(g.lp(x,0,30,lg),[536,72],20);}),
 step('1,2-Hydride shift as C–Cl breaks','H moves with its bond pair to the end carbon. A free primary cation is not formed.',240,g=>{
  const m0=g.at(130,160,'H3C','l'),c=g.at(240,160,'CH'),e=g.at(375,160,'CH2'),x=g.at(490,160,'Cl','f',lg),t=g.at(590,160,'AlCl3'),h=g.at(240,65,'H','f',nu);
  g.b(m0,c);g.b(c,e);const q=g.b(e,x);g.b(x,t);const m=g.b(c,h);g.ch('+',490,122,lg);g.ch('−',592,122);
  g.ar([m.x+9,m.y],[372,134],28);g.ar([q.x,q.y+8],[492,188],-18);},['','− AlCl4^−']),
 step('The ring attacks the secondary cation','A ring π pair makes the new C–C bond.',300,g=>attack(g,'',iPr),['slow','']),
 step('H^+ is lost','One resonance form is drawn. The Al–Cl pair takes H, which gives HCl and AlCl3 again. The C–H pair restores the ring.',285,g=>lose(g,'','CH(CH3)2',['Cl','−',602,'AlCl3']),['','− HCl, AlCl3']),
 {h:'Main product: cumene',cap:'2-Phenylpropane. Some propylbenzene also forms.',H:200,end:1,d(g){product(g,'','CH(CH3)2');}}
 ],'The chain rearranges before it reaches the ring.','Use acylation followed by reduction of C=O to attach a straight chain. The acylium ion does not rearrange.');

/* 12 sulphonation */
add('sulphonation','Sulphonation of benzene','Benzene + oleum (SO3 in H2SO4), heat',[
 step('The ring attacks SO3','Sulphur is electron-poor because three oxygens pull on it. One S=O π pair moves to oxygen.',300,g=>attack(g,'',g=>{
  const s=g.at(450,170,'S','f',lg);g.b(s,g.at(367,122,'O'),2);g.b(s,g.at(450,266,'O'),2);const o=g.at(533,122,'O'),m=g.b(s,o,2);g.ar([m.x+7,m.y+12],[540,148],-14);return s;})),
 step('H^+ is lost','One resonance form is drawn. HSO4^− takes H, and the C–H pair restores the ring.',285,g=>{lose(g,'','SO3',['OSO3H','−',513]);g.ch('−',476,112,lg);}),
 step('The sulphonate takes a proton','Acid in the mixture gives the final product.',142,formula('C6H5SO3^− + H2SO4 → C6H5SO3H + HSO4^−')),
 {h:'Product: benzenesulphonic acid',cap:'The ring H is replaced by SO3H.',H:200,end:1,d(g){product(g,'','SO3H');}}
 ],'SO3 is the electrophile, and S joins the ring.','Sulphonation is reversible. Heating with dilute aqueous acid can remove the SO3H group. HSO3^+ is also drawn as the electrophile in many books.');

/* 13-15 brominations */
for(const [id,title,ex,d,after,pd,cond,prod,H,prodCap,key,extra] of [
 ['phenol-bromination','Bromination of phenol','Phenol + Br2 in CS2, low temperature','HO','HO','HO','para position','4-bromophenol','2-Bromophenol also forms in smaller amount. Compare: bromine water gives 2,4,6-tribromophenol, a white solid (C6H5OH + 3 Br2 → C6H2Br3OH + 3 HBr).','','OH pushes electrons into the ring, so no Lewis acid is needed.','In water some phenol is present as phenoxide. It pushes electrons into the ring even more strongly, so three Br atoms go in.'],
 ['anisole-bromination','Bromination of anisole','Anisole + Br2 in ethanoic acid','H3CO','H3CO','H3CO','para position','4-bromoanisole','The para product is the major one (about 90%). The ortho product also forms.','','OCH3 activates the ring, so no FeBr3 is needed.','The ether O lone pair is shared with the ring. This stabilises attack at the ortho and para positions, not meta.'],
 ['acetanilide-bromination','Bromination of acetanilide','Acetanilide + Br2 in ethanoic acid','amide','amide','AcHN','para position','4-bromoacetanilide','Hydrolysis then gives 4-bromoaniline. Compare: aniline itself with bromine water gives 2,4,6-tribromoaniline.','','The NHCOCH3 group is large and only moderately activating, so one Br goes in, mainly para.','In the amide, C=O also pulls on the N lone pair, so less electron density reaches the ring than in aniline.']
]) add(id,title,ex,[
 step('The ring attacks bromine','The '+(d==='amide'?'N':'O')+' lone pair feeds the ring, so the '+cond+' becomes electron-rich. The Br–Br bond breaks.'+(d==='amide'?' Ac is CH3CO.':''),d==='amide'?265:260,g=>attack(g,d,EE('Br','Br')),['','− Br^−']),
 step('H^+ is lost','The C–H pair and the ring π electrons move back. The lone pair returns to '+(d==='amide'?'N':'O')+', and the ring is aromatic again.',290,g=>lose(g,after,'Br',['Br','−',537]),['','− HBr']),
 {h:'Product: '+prod,cap:H,H:205,end:1,d(g){product(g,pd,'Br');}}
 ],key,extra);

/* 16-17 azo coupling */
const diaz=g=>{const a=g.at(420,180,'N','f',lg),b=g.at(515,180,'N','f',lg);tri(g,a,b);g.b(b,g.at(610,180,'C6H5'));g.ch('+',515,143,lg);g.ar([468,162],[504,154],20);return a;};
for(const [id,title,ex,d,ch,pd,prod,cond,key,extra] of [
 ['azo-phenol','Azo coupling with phenol','Benzenediazonium chloride + phenol, mild alkali','O','−','HO','p-Hydroxyazobenzene, an orange dye.','Mild alkali turns some phenol into phenoxide, which attacks fastest.','Phenoxide is the nucleophile, and the end N of the diazonium ion is attacked.','Strong alkali must be avoided, because OH^− converts the diazonium ion into a form that does not couple.'],
 ['azo-aniline','Azo coupling with aniline','Benzenediazonium chloride + aniline, weak acid','H2N','','H2N','p-Aminoazobenzene, a yellow dye.','The N lone pair of free aniline feeds the ring.','Free aniline is the nucleophile, so the solution must be only weakly acidic.',['In strong acid, aniline becomes C6H5NH3^+. It has no free lone pair to feed the ring, so coupling is very slow.','Coupling at N can come first. In acid that diazoamino compound can change into the para dye. The direct ring attack shown is a simplified path.']]
]) add(id,title,ex,[
 step('The ring attacks the end nitrogen',cond+' The para carbon bonds to N, and one N≡N π pair moves to N^+.',260,g=>attack(g,d,diaz,ch)),
 step('H^+ is lost','A base takes the ring H. The ring becomes aromatic again.',290,g=>lose(g,d,'N=NC6H5',d==='O'?['OH','−',538]:['OH2','',0]),['',d==='O'?'− H2O':'− H3O^+']),
 ...(d==='O'?[step('The oxygen takes a proton','This depends on the pH. The neutral dye is shown below.',142,formula('^−O–C6H4–N=N–C6H5 + H^+ → HO–C6H4–N=N–C6H5','',27))]:[]),
 {h:'Product: an azo dye',cap:prod,H:205,end:1,d(g){product(g,pd,'N=NC6H5');}}
 ],key,extra);

/* 18 Sandmeyer */
add('sandmeyer','Sandmeyer reaction','Benzenediazonium chloride + CuCl / HCl',[
 step('Copper(I) gives one electron','Cu goes from +1 to +2. This radical sequence is a simplified model, and some details are still discussed.',142,formula('C6H5N2^+ + CuCl2^− → C6H5–N=N• + CuCl2','Extra Cl^− in HCl turns CuCl into CuCl2^−.')),
 step('Nitrogen gas is lost','Half-headed arrows move one electron each. The C–N bond splits evenly, and a very stable N2 molecule forms.',165,g=>{
  const c=g.at(230,105,'H5C6','l'),a=g.at(350,105,'N','f',lg),b=g.at(470,105,'N','f',lg);const m=g.b(c,a);g.b(a,b,2);const p=g.rad(b,0,26,lg);
  g.fh([m.x-6,m.y-8],[232,80],-14,1);g.fh([m.x+6,m.y-8],[400,92],14,-1);g.fh([p[0]-6,p[1]-8],[424,90],-24,1);},['','− N2']),
 step('The phenyl radical takes Cl','It takes a chlorine atom from CuCl2. This gives back copper(I), so CuCl is a catalyst.',165,g=>{
  const c=g.at(170,105,'H5C6','l'),p=g.rad(c,0,42),x=g.at(330,105,'Cl','f',lg),u=g.at(450,105,'CuCl'),m=g.b(x,u,1,lg);
  g.fh([p[0],p[1]-3],[258,86],8,1);g.fh([m.x-6,m.y-9],[276,86],-20,-1);g.fh([m.x+6,m.y-8],[450,79],12,-1);},['','CuCl is made again']),
 answer('Products','C6H5Cl + N2','Chlorobenzene. CuBr with HBr gives bromobenzene in the same way.')
 ],'Cu(I) starts it, N2 leaves, and Cu(II) hands over the halogen.','CuCN gives benzonitrile. Copper powder with HCl or HBr (the Gattermann reaction) gives the same halides, usually in lower yield.');

/* 19 cumene process */
const cum=(g,r,charge)=>{const c=g.at(250,150,'C'),ph=g.at(250,56,'C6H5','f',nu),o=g.at(365,150,'O','f',lg),w=g.at(480,150,r,'f',lg);
 const m=g.b(c,ph);g.b(g.at(145,150,'H3C','l'),c);g.b(c,g.at(250,242,'CH3'));g.b(c,o);const n=g.b(o,w);if(charge)g.ch(charge,506,120,lg);return{c,o,w,m,n};};
add('cumene-process','Cumene to phenol and propanone','Cumene: 1. O2 (air)  2. dilute acid',[
 step('Air oxidises the benzylic C–H','This is a radical chain reaction, summarised here.',142,formula('C6H5CH(CH3)2 + O2 → C6H5C(CH3)2–O–OH','cumene hydroperoxide',28),['H3O^+','']),
 step('Acid protonates the end OH','This prepares water as the leaving group.',265,g=>{
  const {w}=cum(g,'OH');const h=g.at(480,40,'H'),o=g.at(600,40,'OH2'),m=g.b(h,o);g.ch('+',624,12);g.ar(g.lp(w,-90,27,lg),[474,66],16);g.ar([m.x,m.y+8],[602,68],-18);}),
 step('Phenyl moves to O as water leaves','The C–C6H5 pair shifts to oxygen while the O–O bond breaks. An electron-poor oxygen is never set free.',265,g=>{
  const {m,n}=cum(g,'OH2','+');g.ar([m.x+9,m.y],[360,125],26);g.ar([n.x,n.y+8],[484,178],-20);},['','− H2O']),
 step('Oxygen shares the + charge','These are two drawings of one cation. An O lone pair forms the C=O^+ bond.',244,g=>{
  const c=g.at(120,130,'C'),o=g.at(205,130,'O','f',lg);g.b(c,g.at(120,42,'CH3'));g.b(c,g.at(120,218,'CH3'));const m=g.b(c,o);g.b(o,g.at(280,130,'C6H5','f',nu));g.ch('+',92,130,ink);
  g.ar(g.lp(o,-90,27,lg),[m.x,m.y-9],-18);
  g.ln(358,130,390,130);for(const[x,d]of[[348,1],[400,-1]])g.o.push(`<path d="M${x} 130 l${15*d} -8 v16Z" fill="${ink}"/>`);
  const c2=g.at(445,130,'C'),o2=g.at(528,130,'O','f',lg);g.b(c2,g.at(445,42,'CH3'));g.b(c2,g.at(445,218,'CH3'));g.b(c2,o2,2);g.b(o2,g.at(602,130,'C6H5','f',nu));g.ch('+',552,102,lg);}),
 step('Water adds to the cation','Water attacks the carbon that carries the + charge.',290,g=>{
  const c=g.at(330,135,'C');g.b(c,g.at(330,45,'CH3'));g.b(g.at(222,135,'H3C','l'),c);g.b(c,g.at(440,135,'OC6H5','f',lg));g.ch('+',358,108,ink);
  const w=g.at(330,255,'OH2','f',nu);g.ar(g.lp(w,-90,27,nu),[330,161],16);}),
 step('Phenol leaves','A proton first moves from the added water to the O next to the ring. Then an OH lone pair forms C=O.',265,g=>{
  const c=g.at(330,150,'C'),u=g.at(330,56,'OH','f',nu),r=g.at(445,150,'O(H)C6H5','f',lg);const m=g.b(c,u);g.b(g.at(222,150,'H3C','l'),c);g.b(c,g.at(330,240,'CH3'));const n=g.b(c,r);g.ch('+',448,118,lg);
  g.ar(g.lp(u,180,27,nu),[m.x-9,m.y+2],-24);g.ar([n.x,n.y+8],[447,179],-20);},['','− C6H5OH']),
 step('Lose the last proton','Acid is made again, so only a little is needed.',142,formula('(CH3)2C=OH^+ + H2O → (CH3)2C=O + H3O^+')),
 answer('Products','C6H5OH + CH3COCH3','Phenol, with propanone as a useful co-product.')
 ],'The phenyl group migrates from carbon to oxygen (Hock rearrangement).','Phenyl moves more readily than methyl here, because the ring helps to share the + charge as it shifts.');

/* 20 side chain */
add('side-chain-chlorination','Side-chain chlorination of toluene','Toluene + Cl2, light (no Lewis acid)',[
 step('Initiation: light splits Cl–Cl','Half-headed arrows move one electron each.',150,g=>{
  const y=105,a=g.at(150,y,'Cl','f',lg),b=g.at(290,y,'Cl','f',lg),m=g.b(a,b,1,lg);g.fh([m.x-6,m.y-8],[a.x+4,y-26],-12);g.fh([m.x+6,m.y-8],[b.x-4,y-26],12);
  g.rx(360,y,420,y);g.text('light',390,y-18,24,mute,'middle');const c=g.at(490,y,'Cl','f',lg);g.rad(c,0,30,lg);g.text('+',560,y+12,33,ink,'middle');const e=g.at(635,y,'Cl','f',lg);g.rad(e,180,26,lg);}),
 step('Propagation 1: Cl• takes a benzylic H','The CH3 hydrogen is lost, not a ring H, because the benzylic radical is stabilised by the ring.',150,g=>{
  const y=105,cl=g.at(110,y,'Cl','f',lg),p=g.rad(cl,0,30,lg),h=g.at(270,y,'H'),c=g.at(390,y,'CH2'),m=g.b(h,c);g.b(c,g.at(505,y,'C6H5'));
  g.fh([p[0],y-3],[200,y-19],8);g.fh([m.x+8,m.y-8],[388,y-28],10);g.fh([m.x-8,m.y-10],[218,y-19],-20,-1);},['','− HCl']),
 step('Propagation 2: the radical takes Cl','A new Cl• forms and the chain goes on.',150,g=>{
  const y=105,c=g.at(230,y,'CH2'),a=g.at(400,y,'Cl','f',lg),b=g.at(520,y,'Cl','f',lg),m=g.b(a,b,1,lg);g.b(g.at(125,y,'H5C6','l'),c);const p=g.rad(c,0,64);
  g.fh([p[0],y-3],[340,y-19],6);g.fh([m.x+8,m.y-8],[b.x,y-28],12);g.fh([m.x-8,m.y-10],[358,y-19],-20,-1);},['','Cl• is made again']),
 answer('Product','C6H5CH2Cl','Benzyl chloride (chloromethylbenzene).')
 ],'Light: chlorine goes to the side chain. Lewis acid: chlorine goes to the ring.',['The chain ends when two radicals meet, for example 2 Cl• → Cl2.','With more Cl2 the same steps repeat, giving C6H5CHCl2 (benzal chloride) and then C6H5CCl3.']);

module.exports={attack,lose,product,tri,EE,step,answer,add,formula};
