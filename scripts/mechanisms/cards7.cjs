// Batch 7: substitution at carbon, amines, diazonium salts and acid derivatives.
const {C}=require('./lib.cjs');
const {nu,lg,ink,mute}=C;
const {tri,step,answer,add,formula}=require('./cards6.cjs');

const twoLine=(h,a,b,cap)=>({h,cap,H:128,end:1,d(g){g.text(a,360,50,28,ink,'middle',true);g.text(b,360,94,28,ink,'middle',true)}});
// Central atom with neighbours u, d, l, r. Each neighbour is [label, bond order, colour].
function S(g,spec,x=360,y=142){
 const P={u:[x,y-94,'f'],d:[x,y+94,'f'],l:[x-108,y,'l'],r:[x+108,y,'f']};
 const out={c:g.at(x,y,spec.c||'C','f',spec.col||ink)};
 for(const k of 'udlr'){if(!spec[k])continue;const[s,o=1,col=ink]=spec[k];out[k]=g.at(P[k][0],P[k][1],s,P[k][2],col);out['m'+k]=g.b(out.c,out[k],o);}
 return out;}
const pi=(g,m,u)=>g.ar([m.x+10,m.y],[u.x+25,u.y+12],-20);
const back=(g,u,m)=>g.ar(g.lp(u,180,26),[m.x-10,m.y+4],-24);
const leave=(g,m,r)=>g.ar([m.x,m.y+8],[r.x+6,r.y+27],-24);
function below(g,label,charge,col=nu,x=360,y=250){const a=g.at(x,y,label,'f',col);g.ar(g.lp(a,-90,27,col),[x,y-86],16);if(charge)g.ch(charge,x-30,y-20,col);return a;}
// Loss of H+ from a positive centre: the base takes H and the bond pair stays on the centre.
function depro(g,spec,base,charge){const a=S(g,{...spec,u:['H']},330,150);g.ch('+',303,122,spec.col||nu);
 const b=g.at(490,56,base,'f',nu);if(charge)g.ch(charge,524,28,nu);g.ar(g.lp(b,180,28,nu),[353,54],18);g.ar([a.mu.x+8,a.mu.y],[352,141],22);}
// Backside attack by atom a (at 240,140) on the carbon that carries x.
function sn2(g,a,{top='CH3',c='CH2',x='Br',plus='',d=28}={}){const k=g.at(420,140,c),q=g.at(550,140,x,'f',lg);g.b(k,g.at(420,48,top));const m=g.b(k,q);
 if(plus)g.ch('+',578,110,lg);g.ar(g.lp(a,0,d,nu),[397,140],22);g.ar([m.x,m.y+9],[556,168],-20);}
const invert='Backside S_N2 attack inverts a chiral carbon. Ethyl bromide itself is not chiral.';

/* 1-3 ambident ions */
add('isocyanide-agcn','Haloalkane to isocyanide','Bromoethane + AgCN (alcoholic)',[
 step('Nitrogen attacks carbon','Simplified textbook model. AgCN is mainly covalent, with silver on carbon. The free lone pair is on nitrogen, so N attacks and Br leaves.',225,g=>{
  const s=g.at(65,140,'Ag'),c=g.at(150,140,'C'),n=g.at(240,140,'N','f',nu);g.b(s,c);tri(g,c,n);sn2(g,n);},['','− Br^−']),
 step('Bromide takes silver','Simplified textbook model. The Ag–C pair stays on carbon.',150,g=>{
  const r=g.at(150,95,'CH3CH2','l'),n=g.at(255,95,'N','f',nu),c=g.at(355,95,'C'),s=g.at(460,95,'Ag'),b=g.at(610,95,'Br','f',lg);g.b(r,n);tri(g,n,c);const m=g.b(c,s);g.ch('+',255,60,nu);g.ch('−',640,66,lg);
  g.ar(g.lp(b,180,28,lg),[485,95],18);g.ar([m.x,m.y-8],[362,68],-18);},['','− AgBr']),
 answer('Net change','CH3CH2Br + AgCN → CH3CH2NC + AgBr','Ethyl isocyanide. An ion with two attacking atoms, such as cyanide, is called ambident.',28)
 ],'With AgCN, attack through nitrogen favours the isocyanide, CH3CH2–N^+≡C^−. With KCN, attack through carbon favours the nitrile, CH3CH2–C≡N.',[invert,'Tertiary halides tend to eliminate or ionise instead.']);
add('nitroalkane-agno2','Haloalkane to nitroalkane','Bromoethane + AgNO2',[
 step('Nitrogen attacks carbon','Simplified textbook model. AgNO2 is mainly covalent, with silver on oxygen. The lone pair on N attacks as Br leaves.',290,g=>{
  const n=g.at(240,140,'N','f',nu);g.b(n,g.at(190,58,'O'),2);g.b(n,g.at(190,222,'OAg'));sn2(g,n);},['','− Br^−']),
 step('Bromide takes silver','The O–Ag pair stays on oxygen. This leaves the nitro group.',290,g=>{
  const n=g.at(260,130,'N','f',nu),o=g.at(310,212,'O'),s=g.at(425,212,'Ag'),b=g.at(570,212,'Br','f',lg);g.b(g.at(152,130,'CH3CH2','l'),n);g.b(n,g.at(310,48,'O'),2);g.b(n,o);const m=g.b(o,s);g.ch('+',250,94,nu);g.ch('−',600,183,lg);
  g.ar(g.lp(b,180,28,lg),[450,212],18);g.ar([m.x,m.y+8],[316,239],20);},['','− AgBr']),
 answer('Net change','CH3CH2Br + AgNO2 → CH3CH2NO2 + AgBr','Nitroethane.',28)
 ],'Nitrite can react through N or O. In this textbook example, AgNO2 favours nitroethane (CH3CH2–NO2), while KNO2 favours ethyl nitrite (CH3CH2–O–N=O). Both products can form.',['The nitro group has two equal N–O bonds. N is +, and each O carries part of the −.',invert,'Tertiary halides tend to eliminate or ionise instead.']);
add('alkyl-nitrite','Haloalkane to alkyl nitrite','Bromoethane + KNO2',[
 step('Oxygen attacks carbon','KNO2 is ionic, so the nitrite ion is free. Its negative oxygen attacks as Br leaves.',225,g=>{
  const a=g.at(110,64,'O'),n=g.at(155,140,'N'),o=g.at(240,140,'O','f',nu);g.b(a,n,2);g.b(n,o);g.ch('−',240,104,nu);sn2(g,o);},['','− Br^−']),
 answer('Net change','CH3CH2Br + KNO2 → CH3CH2–O–N=O + KBr','Ethyl nitrite.',28)
 ],'Nitrite can react through N or O. In this textbook example, KNO2 favours ethyl nitrite (CH3CH2–O–N=O), while AgNO2 favours nitroethane (CH3CH2–NO2). Both products can form.',[invert,'Tertiary halides tend to eliminate or ionise instead.']);

/* 4-7 oxygen, hydride and sulphur nucleophiles */
add('carboxylate-alkylation','Ester from a silver carboxylate','Bromoethane + CH3COOAg',[
 step('Carboxylate attacks carbon','The negative oxygen attacks from the back as Br leaves. Ag^+ helps by taking up the bromide.',225,g=>{
  const c=g.at(160,140,'C'),o=g.at(240,140,'O','f',nu);g.b(g.at(85,140,'H3C','l'),c);g.b(c,g.at(160,48,'O'),2);g.b(c,o);g.ch('−',240,104,nu);sn2(g,o);},['','− AgBr']),
 answer('Net change','CH3CH2Br + CH3COOAg → CH3COOCH2CH3 + AgBr','Ethyl ethanoate. Solid AgBr separates.',26)
 ],'Here the acid part is the nucleophile and the alkyl halide is attacked.',[invert,'Tertiary halides tend to eliminate or ionise instead.']);
add('hydride-substitution','Haloalkane to alkane with LiAlH4','Bromoethane + LiAlH4, dry ether',[
 step('Hydride attacks carbon','The Al–H pair forms the new C–H bond from the back, and Br leaves.',225,g=>{
  const a=g.at(130,140,'H3Al','l',nu),h=g.at(240,140,'H','f',nu),m=g.b(a,h);g.ch('−',120,106,nu);const k=g.at(420,140,'CH2'),q=g.at(550,140,'Br','f',lg);g.b(k,g.at(420,48,'CH3'));const n=g.b(k,q);
  g.ar([m.x,m.y-9],[399,130],26);g.ar([n.x,n.y+9],[556,168],-20);},['','− Br^−, AlH3']),
 answer('Net change','4 CH3CH2Br + LiAlH4 → 4 CH3CH3 + LiBr + AlBr3','Ethane. All four hydrides can be used.',25)
 ],'Halogen is replaced by hydrogen, with the carbon chain unchanged.',['The aluminium species change as hydrides are used up. The net line shows the simplest count.',invert,'Primary halides work best. Tertiary halides mostly eliminate.']);
add('thiol-hs','Haloalkane to thiol','Bromoethane + NaSH',[
 step('HS^− attacks carbon','Sulphur is a strong nucleophile. It attacks from the back as Br leaves.',225,g=>{const s=g.at(240,140,'HS','l',nu);g.ch('−',240,104,nu);sn2(g,s);},['','− Br^−']),
 answer('Net change','CH3CH2Br + NaSH → CH3CH2SH + NaBr','Ethanethiol.',30)
 ],'One S_N2 step makes the C–S bond.',[invert,'The thiol can lose H^+ and react with a second halide to give a sulphide. Excess NaSH reduces this.']);
add('water-nucleophile','Water as the nucleophile','Bromoethane + H2O',[
 step('Water attacks carbon','A neutral nucleophile attacks from the back. This is slower than with OH^−, a stronger nucleophile.',225,g=>sn2(g,g.at(240,140,'H2O','l',nu)),['','− Br^−']),
 step('The oxonium ion loses H^+','Another water molecule takes the proton. The O–H pair stays on oxygen.',215,g=>depro(g,{c:'O',col:nu,l:['CH3CH2'],r:['H']},'OH2'),['','− H3O^+']),
 answer('Net change','CH3CH2Br + H2O → CH3CH2OH + HBr','Ethanol. In water the HBr is present as H3O^+ and Br^−.')
 ],'Neutral nucleophile: attack first, then lose a proton.',[invert,'Tertiary halides react with water by S_N1, through a carbocation.']);

/* 8-9 amines */
add('secondary-amine','Primary to secondary amine','Methylamine + bromoethane, then NaOH',[
 step('The amine attacks carbon','The N lone pair attacks from the back as Br leaves.',290,g=>{const n=g.at(240,140,'N','f',nu);g.b(g.at(135,140,'H3C','l'),n);g.b(n,g.at(240,48,'H'));g.b(n,g.at(240,232,'H'));sn2(g,n);},['','− Br^−']),
 step('Base frees the amine','OH^− takes H^+ from the ammonium ion. The N–H pair stays on N.',270,g=>depro(g,{c:'N',col:nu,l:['H3C'],r:['CH2CH3'],d:['H']},'OH','−'),['','− H2O']),
 answer('Net change','CH3NH2 + C2H5Br + NaOH → CH3NHC2H5 + NaBr + H2O','N-Methylethanamine.',23)
 ],'Each alkylation replaces one N–H by N–C.',['The product still has a lone pair, so it can react again. A mixture is common unless the amine is in excess.',invert]);
add('tertiary-amine','Secondary to tertiary amine','Dimethylamine + bromoethane, then NaOH',[
 step('The amine attacks carbon','The N lone pair attacks from the back as Br leaves.',290,g=>{const n=g.at(240,140,'N','f',nu);g.b(g.at(135,140,'H3C','l'),n);g.b(n,g.at(240,48,'H'));g.b(n,g.at(240,232,'CH3'));sn2(g,n);},['','− Br^−']),
 step('Base frees the amine','The last N–H proton is removed.',270,g=>depro(g,{c:'N',col:nu,l:['H3C'],r:['CH2CH3'],d:['CH3']},'OH','−'),['','− H2O']),
 answer('Net change','(CH3)2NH + C2H5Br + NaOH → (CH3)2NC2H5 + NaBr + H2O','N,N-Dimethylethanamine.',23)
 ],'A secondary amine has one N–H, so it can give a tertiary amine.',['A tertiary amine can react once more to give a quaternary ammonium salt. That salt has no N–H, so base cannot free an amine by removing H^+.',invert]);

/* 10-11 */
add('benzylic-hydrolysis','Benzyl chloride to benzyl alcohol','C6H5CH2Cl + aqueous KOH',[
 step('Hydroxide attacks the CH2','OH^− attacks from the back as Cl leaves. The ring speeds this up by stabilising the transition state.',225,g=>{const o=g.at(240,140,'HO','l',nu);g.ch('−',240,104,nu);sn2(g,o,{top:'C6H5',x:'Cl'});},['','− Cl^−']),
 answer('Net change','C6H5CH2Cl + KOH → C6H5CH2OH + KCl','Benzyl alcohol. Compare: chlorobenzene, with Cl on the ring, does not react under these mild conditions. Benzylic halides can also react by S_N1, because the ring shares the + charge.',28)
 ],'Cl on the side chain is easy to replace. Cl on the ring is not.',['Weak nucleophiles and polar protic solvents favour the S_N1 path.','A chiral carbon is inverted by S_N2 and largely racemised by S_N1.']);
add('iodide-from-alcohol','Alcohol to alkyl iodide','Ethanol + NaI, 95% H3PO4, heat',[
 step('Acid protonates OH','OH^− is a poor leaving group. After protonation it can leave as water.',215,g=>{
  const c=g.at(190,150,'CH3CH2','l'),o=g.at(300,150,'OH','f',lg);g.b(c,o);const h=g.at(330,48,'H'),a=g.at(455,48,'OPO3H2','f'),m=g.b(h,a);g.ar(g.lp(o,-90,28,lg),[322,74],14);g.ar([m.x,m.y+8],[460,76],-18);},['','− H2PO4^−']),
 step('Iodide attacks carbon','I^− attacks from the back as water leaves.',225,g=>{const i=g.at(240,140,'I','f',nu);g.ch('−',240,104,nu);sn2(g,i,{x:'OH2',plus:'+'});},['','− H2O']),
 answer('Net change','C2H5OH + NaI + H3PO4 → C2H5I + NaH2PO4 + H2O','Iodoethane. Conc. H2SO4 is avoided because it oxidises iodide to I2.',26)
 ],'Acid makes the leaving group, then iodide substitutes.','Primary alcohols follow S_N2 as drawn, which inverts a chiral carbon. Tertiary alcohols react through a carbocation.');

/* 12-15 loss of nitrogen */
const loseN2=(g,left,plus)=>{const c=g.at(250,100,left,'l'),a=g.at(370,100,'N','f',lg),b=g.at(480,100,'N','f',lg);const m=g.b(c,a);tri(g,a,b);g.ch('+',370,64,lg);g.ar([m.x,m.y+9],[374,128],-20);};
const phCation=(g,y)=>{const V=g.ring(200,y,[0,2,4],50);g.ch('+',V[1].x+16,V[1].y-20,ink);return V[1];};
const phCat=g=>{const v=phCation(g,95),w=g.at(420,v.y,'OH2','f',nu);g.ar(g.lp(w,180,28,nu),[v.x+7,v.y+3],22);};
add('diazonium-hydrolysis','Diazonium salt to phenol','Benzenediazonium chloride + warm water',[
 step('Nitrogen gas leaves','The C–N pair leaves with N2. Loss of this very stable molecule drives the step.',150,g=>loseN2(g,'H5C6'),['','− N2']),
 step('Water attacks the phenyl cation','The + charge sits in the plane of the ring and is not shared with the π electrons, so this cation is very reactive.',170,g=>phCat(g)),
 step('The proton is lost','Water takes H^+ and the O–H pair stays on oxygen.',215,g=>depro(g,{c:'O',col:nu,l:['H5C6'],r:['H']},'OH2'),['','− H3O^+']),
 answer('Net change','C6H5N2Cl + H2O → C6H5OH + N2 + HCl','Phenol. This is why diazonium solutions are kept at 273–278 K and used at once.')
 ],'N2 is an excellent leaving group.','The free phenyl cation is the usual textbook picture. It is far less stable than a benzyl cation.');
add('balz-schiemann','Balz–Schiemann reaction','Benzenediazonium chloride: 1. HBF4  2. heat',[
 step('The fluoroborate salt separates','This diazonium salt is a solid and can be filtered off and dried.',142,formula('C6H5N2^+ Cl^− + HBF4 → C6H5N2^+ BF4^− + HCl','',28)),
 step('Heat drives out N2','The C–N pair leaves with nitrogen.',150,g=>loseN2(g,'H5C6'),['heat','− N2']),
 step('BF4^− gives a fluoride','A B–F pair makes the new C–F bond.',170,g=>{const v=phCation(g,100),f=g.at(390,v.y,'F','f',nu),b=g.at(510,v.y,'BF3','f',nu),m=g.b(f,b);g.ch('−',552,v.y-28,nu);g.ar([m.x,m.y+9],[v.x+7,v.y+6],32);},['','− BF3']),
 answer('Net change','C6H5N2^+ BF4^− → C6H5F + N2 + BF3','Fluorobenzene. This is a common way to put one F on the ring.',28)
 ],'The fluorine comes from BF4^−.','The free phenyl cation is a simplification. In the solid, F may be passed on as N2 leaves.');
add('deamination-h3po2','Removing NH2 through a diazonium salt','Benzenediazonium chloride + H3PO2 / H2O',[
 step('An electron starts the chain','A reducing agent, such as a trace of Cu^+, gives the first electron. The radical formed loses N2. This radical sequence is a simplified model.',142,formula('C6H5N2^+ + e^− → C6H5• + N2')),
 step('The phenyl radical takes H','H comes from a P–H bond. Half-headed arrows move one electron each.',160,g=>{
  const c=g.at(170,105,'H5C6','l'),p=g.rad(c,0,42),h=g.at(340,105,'H'),q=g.at(460,105,'PH(O)OH','f',lg),m=g.b(h,q);g.fh([p[0],p[1]-3],[262,86],8);g.fh([m.x-6,m.y-9],[282,86],-22,-1);g.fh([m.x+6,m.y-8],[462,79],12,1);}),
 step('The chain goes on','The phosphorus radical gives an electron to the next diazonium ion. Water then turns it into H3PO3.',142,formula('•PH(O)OH + C6H5N2^+ → ^+PH(O)OH + C6H5• + N2','',27)),
 answer('Net change','C6H5N2Cl + H3PO2 + H2O → C6H6 + N2 + H3PO3 + HCl','Benzene. H3PO2 is oxidised to H3PO3. Compare: warm ethanol also replaces N2 by H and is oxidised to ethanal.',24)
 ],'H replaces N2, so an NH2 group can be used to direct and then be removed.','Only a little initiator is needed, because each cycle makes a new phenyl radical.');
add('aliphatic-deamination','Aliphatic amine to alcohol','Benzylamine + NaNO2 / HCl',[
 step('A diazonium ion forms','The steps are those of diazotisation.',142,formula('C6H5CH2NH2 + NaNO2 + 2 HCl','→ C6H5CH2N2^+ Cl^− + NaCl + 2 H2O',28)),
 step('Nitrogen leaves at once','An alkyl diazonium ion has no ring conjugation to stabilise it, so it loses N2 even in the cold.',150,g=>loseN2(g,'C6H5CH2'),['','− N2']),
 step('Water attacks the cation','The benzylic + charge is shared with the ring.',250,g=>{S(g,{l:['H5C6'],u:['H'],d:['H']},300,130);g.ch('+',326,102,ink);const w=g.at(470,130,'OH2','f',nu);g.ar(g.lp(w,180,28,nu),[323,134],-22);}),
 step('The proton is lost','Water takes H^+ and the O–H pair stays on oxygen.',215,g=>depro(g,{c:'O',col:nu,l:['C6H5CH2'],r:['H']},'OH2'),['','− H3O^+']),
 answer('Net change','C6H5CH2NH2 + HNO2 → C6H5CH2OH + N2 + H2O','Benzyl alcohol. The N2 given off can be measured to estimate amines.',27)
 ],'An aliphatic diazonium ion gives N2 straight away. An aromatic one survives in the cold.','With simple primary amines such as propylamine a free primary cation is unlikely. Water can attack as N2 leaves, and mixtures with alkenes and rearranged alcohols are common.');

/* 16-17 Hinsberg */
const sulf=(g,n)=>{const s=g.at(420,140,'S','f',lg);g.b(s,g.at(350,66,'O'),2);g.b(s,g.at(490,66,'O'),2);g.b(s,g.at(420,234,'C6H5'));const x=g.at(550,140,'Cl','f',lg),m=g.b(s,x);g.ar(g.lp(n,0,28,nu),[397,140],22);g.ar([m.x,m.y-9],[556,112],18);};
// Side-by-side Hinsberg observations for the three classes of amine.
const hinsbergTable={h:'Compare the three amines',H:222,alt:'Primary: the sulphonamide dissolves in alkali, and it separates on adding acid. Secondary: the sulphonamide does not dissolve in alkali and remains insoluble in acid. Tertiary: no sulphonamide forms, and the amine dissolves in dilute acid as an ammonium salt.',d(g){
 const X=[265,430,595],row=(y,k,v,b)=>{k.forEach((t,i)=>g.text(t,44,y+i*30,25,mute,'start',true));v.forEach((c,i)=>c.forEach((t,j)=>g.text(t,X[i],y+j*30,25,ink,'middle',b)));};
 row(36,['Amine'],[['Primary'],['Secondary'],['Tertiary']],true);g.ln(44,54,676,54,C.rule,2);
 row(92,['With KOH'],[['clear','solution'],['does not','dissolve'],['no','sulphonamide']]);g.ln(44,142,676,142,C.rule,2);
 row(180,['Then','dilute acid'],[['sulphonamide','separates'],['remains','insoluble'],['amine','dissolves']]);}};
add('hinsberg-primary','Hinsberg test: primary amine','Ethylamine + C6H5SO2Cl, aqueous KOH',[
 step('Nitrogen attacks sulphur','The N lone pair bonds to S and Cl leaves. This is drawn as one step for simplicity.',290,g=>{const n=g.at(240,140,'N','f',nu);g.b(g.at(135,140,'C2H5','l'),n);g.b(n,g.at(240,46,'H'));g.b(n,g.at(240,234,'H'));sulf(g,n);},['','− Cl^−']),
 step('Base removes the first N–H','This gives the sulphonamide.',270,g=>depro(g,{c:'N',col:nu,l:['C2H5'],r:['SO2C6H5',1,lg],d:['H']},'OH','−'),['','− H2O']),
 step('Base removes the second N–H','The SO2 group shares the negative charge, so this N–H is acidic. The salt dissolves in alkali.',215,g=>{const a=S(g,{c:'N',col:nu,l:['C2H5'],r:['SO2C6H5',1,lg],u:['H']},330,150);const b=g.at(490,56,'OH','f',nu);g.ch('−',524,28,nu);g.ar(g.lp(b,180,28,nu),[353,54],18);g.ar([a.mu.x+8,a.mu.y],[352,141],22);},['','− H2O']),
 twoLine('Net change','C2H5NH2 + C6H5SO2Cl + 2 KOH','→ C6H5SO2N^−(C2H5) K^+ + KCl + 2 H2O','A clear solution. On adding acid the sulphonamide separates. p-Toluenesulphonyl chloride behaves in the same way.'),
 hinsbergTable
 ],'Primary amine: the product still has an acidic N–H, so it dissolves in alkali.','The attack on S may go through a short-lived five-bonded intermediate, not shown.');
add('hinsberg-secondary','Hinsberg test: secondary amine','Diethylamine + C6H5SO2Cl, aqueous KOH',[
 step('Nitrogen attacks sulphur','The N lone pair bonds to S and Cl leaves. This is drawn as one step for simplicity.',290,g=>{const n=g.at(240,140,'N','f',nu);g.b(g.at(135,140,'C2H5','l'),n);g.b(n,g.at(240,46,'H'));g.b(n,g.at(240,234,'C2H5'));sulf(g,n);},['','− Cl^−']),
 step('Base removes the only N–H','No N–H is left after this.',270,g=>depro(g,{c:'N',col:nu,l:['C2H5'],r:['SO2C6H5',1,lg],d:['C2H5']},'OH','−'),['','− H2O']),
 twoLine('Net change','(C2H5)2NH + C6H5SO2Cl + KOH','→ C6H5SO2N(C2H5)2 + KCl + H2O','The sulphonamide does not dissolve in alkali.'),
 hinsbergTable
 ],'Secondary amine: no N–H remains, so the product stays insoluble in alkali.','A tertiary amine can attack S, but it cannot lose H^+. Water in the alkali then breaks the salt up and the amine is recovered.');

/* 18 tertiary amide, 19 amide, 20 cyclic anhydride */
const acyl=(g,n)=>{const c=g.at(430,150,'C'),o=g.at(430,56,'O','f',lg);const m=g.b(c,o,2);g.b(c,g.at(538,150,'CH3'));g.b(c,g.at(430,242,'Cl','f',lg));g.ar(g.lp(n,0,28,nu),[407,150],22);pi(g,m,o);};
add('tertiary-amide','Secondary amine to amide','Dimethylamine + CH3COCl, pyridine',[
 step('Nitrogen attacks C=O','The C=O π pair moves to oxygen.',300,g=>{const n=g.at(240,150,'N','f',nu);g.b(g.at(135,150,'H3C','l'),n);g.b(n,g.at(240,56,'H'));g.b(n,g.at(240,242,'CH3'));acyl(g,n);}),
 step('Chloride leaves','C=O reforms.',260,g=>{const a=S(g,{u:['O',1,lg],l:['H3C'],r:['Cl',1,lg],d:['NH(CH3)2',1,nu]},340);g.ch('−',370,22,lg);g.ch('+',306,218,nu);back(g,a.u,a.mu);leave(g,a.mr,a.r);},['','− Cl^−']),
 step('Pyridine takes the N–H proton','The N–H pair stays on nitrogen.',270,g=>depro(g,{c:'N',col:nu,l:['CH3CO'],r:['CH3'],d:['CH3']},'NC5H5'),['','− C5H5NH^+']),
 twoLine('Net change','(CH3)2NH + CH3COCl + C5H5N','→ CH3CON(CH3)2 + C5H5NH^+ Cl^−','N,N-Dimethylethanamide.')
 ],'The amine must have an N–H to lose, so a tertiary amine gives no amide.','Without pyridine, half of the amine is used up as its hydrochloride salt.');
add('amide-from-acid','Acid to amide with ammonia','Ethanoic acid + NH3, then heat',[
 step('A salt forms first','Proton transfer is fast. On strong heating a little free acid and NH3 are present again.',142,formula('CH3COOH + NH3 → CH3COO^− NH4^+','reversible on heating'),['heat','']),
 step('Ammonia attacks C=O','The C=O π pair moves to oxygen.',292,g=>{const a=S(g,{u:['O',2,lg],l:['H3C'],r:['OH',1,lg]});below(g,'NH3','');pi(g,a.mu,a.u);}),
 {h:'The adduct just after attack',cap:'Nitrogen now has four bonds and a + charge. Oxygen has gained the π pair and a − charge.',H:250,down:['',''],d(g){S(g,{u:['O',1,lg],l:['H3C'],r:['OH',1,lg],d:['NH3',1,nu]},345);g.ch('−',375,22,lg);g.ch('+',405,206,nu);}},
 step('Proton transfers','One proton moves from N to O^−. An NH4^+ ion from the salt lends one more, so that water can leave. It is returned at the end.',142,formula('CH3C(OH)(NH2)–OH2^+')),
 step('Water leaves','An OH lone pair reforms C=O.',250,g=>{const a=S(g,{u:['OH',1,lg],l:['H3C'],r:['OH2',1,lg],d:['NH2',1,nu]},330);g.ch('+',466,114,lg);back(g,a.u,a.mu);leave(g,a.mr,a.r);},['','− H2O']),
 step('The last proton is lost','A base such as NH3 takes it.',142,formula('CH3C(=OH^+)NH2 + NH3 → CH3CONH2 + NH4^+')),
 answer('Net change','CH3COOH + NH3 → CH3CONH2 + H2O','Ethanamide. Heating drives off the water.')
 ],'NH3 does not attack the carboxylate salt. Heating gives back some free acid, which reacts, and drives off water.','The proton-transfer order is simplified. Acid chlorides give amides much faster, without heating.');
const two=(g,{a='O',b='O',ao=2,top=''}={})=>{const V=g.ring(140,170,[0,2,4],55);const p=g.at(270,110,'C'),q=g.at(270,230,'C');g.b(V[1],p);g.b(V[2],q);return{p,q};};
add('phthalic-anhydride','Phthalic acid to its anhydride','Benzene-1,2-dicarboxylic acid, heat',[
 step('One OH attacks the next C=O','The two COOH groups are side by side, so the attack closes a five-membered ring.',335,g=>{
  const {p,q}=two(g),o=g.at(270,25,'O','f',lg),m=g.b(p,o,2);g.b(p,g.at(375,85,'OH','f',lg));g.b(q,g.at(270,310,'O'),2);const n=g.at(375,215,'OH','f',nu);g.b(q,n);g.ar(g.lp(n,-110,28,nu),[296,122],16);g.ar([m.x+10,m.y],[295,34],-20);}),
 step('Water leaves','A proton borrowed from another COOH group turns one OH into OH2^+. It is returned at the end. A lone pair on the other OH reforms C=O.',335,g=>{
  const {p,q}=two(g),u=g.at(270,25,'OH','f',lg),m=g.b(p,u),w=g.at(385,75,'OH2','f',lg),n=g.b(p,w),r=g.at(360,170,'O','f',nu);g.b(p,r);g.b(q,r);g.b(q,g.at(270,310,'O'),2);g.ch('+',410,45,lg);
  g.ar(g.lp(u,180,27,lg),[m.x-9,m.y+3],-18);g.ar([n.x+3,n.y+9],[392,103],-16);},['','− H2O']),
 {h:'Product: phthalic anhydride',cap:'The last O–H proton is lost. Net change: C6H4(COOH)2 → C6H4(CO)2O + H2O.',H:330,end:1,d(g){const {p,q}=two(g),r=g.at(360,170,'O','f',nu);g.b(p,r);g.b(q,r);g.b(p,g.at(270,25,'O','f',lg),2);g.b(q,g.at(270,310,'O'),2);}}
 ],'Two COOH groups on neighbouring carbons can lose water to close a ring.','The 1,4-isomer (terephthalic acid) cannot do this, because its COOH groups are too far apart.');
module.exports={S,pi,back,leave,below,depro,sn2,acyl};
