// Batch 8: aromatic substitution, carbonyl compounds, biomolecules, radicals and hydrocarbons.
const {C}=require('./lib.cjs');
const {nu,lg,ink,mute}=C;
const {attack,lose,product,tri,EE,step,answer,add,formula}=require('./cards6.cjs');
const {S,pi,back,leave,below,depro,sn2,acyl}=require('./cards7.cjs');

const twoLine=(h,a,b,cap)=>({h,cap,H:128,end:1,d(g){g.text(a,360,50,28,ink,'middle',true);g.text(b,360,94,28,ink,'middle',true)}});
/* 1-5 aromatic substitution */
add('iodination','Iodination of benzene','Benzene + I2 with HNO3 (or HIO4)',[
 step('The oxidant makes an active iodine','I2 alone is too weak an electrophile. It is written as I^+ here, though it stays bound to the oxidant in solution.',142,formula('I2 → 2 “I^+” + 2 e^−','The oxidant takes the electrons.')),
 step('The ring attacks iodine','A ring π pair makes the C–I bond.',255,g=>attack(g,'',g=>{const x=g.at(420,180,'I','f',lg);g.ch('+',446,150,lg);return x;})),
 step('H^+ is lost','One resonance form is drawn. The C–H pair restores the ring.',285,g=>lose(g,'','I',['ONO2','−',515]),['','− HNO3']),
 {h:'Product: iodobenzene',cap:'Net change, with [O] for the oxidant: 2 C6H6 + I2 + [O] → 2 C6H5I + H2O. Compare: fluorine reacts too violently for this method.',H:200,end:1,d(g){product(g,'','I');}}
 ],'The oxidant also removes HI, which would otherwise reverse the reaction.','With HNO3 some nitration can also occur, so other oxidants are often preferred.');
const lewis=(x,acid)=>g=>{const a=g.at(405,180,x,'f',lg),b=g.at(492,180,x,'f',lg),t=g.at(580,180,acid),m=g.b(a,b,1,lg);g.b(b,t);g.ch('+',492,146,lg);g.ch('−',620,146);g.ar([m.x,m.y+9],[496,208],-18);return a;};
add('chlorobenzene-substitution','Chlorination of chlorobenzene','Chlorobenzene + Cl2, anhydrous FeCl3',[
 step('The ring attacks chlorine','FeCl3 has made Cl2 more electrophilic. The ring Cl shares a lone pair, which helps attack at the para carbon.',260,g=>attack(g,'Cl',lewis('Cl','FeCl3')),['','− FeCl4^−']),
 step('H^+ is lost','The Fe–Cl pair takes H, which gives HCl and FeCl3 again. The lone pair returns to Cl and the ring is aromatic.',290,g=>lose(g,'Cl','Cl',['Cl','−',602,'FeCl3']),['','− HCl, FeCl3']),
 {h:'Main product: 1,4-dichlorobenzene',cap:'Some 1,2-dichlorobenzene also forms. Net change: C6H5Cl + Cl2 → C6H4Cl2 + HCl. Compare: nitration and sulphonation also give mainly the para product.',H:205,end:1,d(g){product(g,'Cl','Cl');}}
 ],'Cl slows the ring down by pulling on σ electrons, but its lone pair still directs to ortho and para.','The para product is favoured over ortho because the two groups are further apart.');
const linear=(top,down,o='O')=>g=>{const c=g.at(420,180,'C','f',lg),x=g.at(420,82,o,'f',lg);const m=g.b(c,x);for(const s of[-10,10])g.ln(420+s,162,420+s,101);g.b(c,g.at(420,268,down));g.ch('+',450,60,lg);g.ar([436,m.y],[448,90],-14);return c;};
add('gattermann-koch','Gattermann–Koch reaction','Benzene + CO + HCl, anhydrous AlCl3 / CuCl',[
 step('A formyl cation forms','HCO^+ is a simplified picture of the formylating electrophile that CO, HCl and AlCl3 supply together. CuCl helps by holding CO.',142,formula('CO + HCl + AlCl3 → H–C≡O^+ + AlCl4^−')),
 step('The ring attacks carbon','A ring π pair makes the C–C bond, and one C≡O π pair moves to oxygen.',300,g=>attack(g,'',linear('O','H'))),
 step('H^+ is lost','One resonance form is drawn. The Al–Cl pair takes H, which gives HCl and AlCl3 again.',285,g=>lose(g,'','CHO',['Cl','−',602,'AlCl3']),['','− HCl, AlCl3']),
 {h:'Product: benzaldehyde',cap:'Net change: C6H6 + CO → C6H5CHO. HCl and AlCl3 are used and formed again.',H:200,end:1,d(g){product(g,'','CHO');}}
 ],'CO and HCl act together in place of HCOCl, which is too unstable to keep.','Rings with strongly electron-withdrawing groups do not react.');
add('acylation-anhydride','Friedel–Crafts acylation with an anhydride','1. Benzene + (CH3CO)2O, anhydrous AlCl3  2. H2O',[
 step('AlCl3 frees the acylium ion','The Lewis acid takes the ethanoate part.',142,formula('(CH3CO)2O + AlCl3 → CH3–C≡O^+ + CH3COOAlCl3^−','',28)),
 step('The ring attacks carbon','A ring π pair makes the C–C bond, and one C≡O π pair moves to oxygen.',300,g=>attack(g,'',linear('O','CH3'))),
 step('H^+ is lost','B^− is the ethanoate held on aluminium. The C–H pair restores the ring.',285,g=>lose(g,'','COCH3',['B','−',522]),['','− BH']),
 {h:'Product: acetophenone',cap:'Net change: C6H6 + (CH3CO)2O → C6H5COCH3 + CH3COOH.',H:200,end:1,d(g){product(g,'','COCH3');}}
 ],'The ring bonds to the acyl carbon, and only half of the anhydride is used.',['The ketone and the acid both bind AlCl3, so more than one mole is needed. Water at the end sets the ketone free.','The new C=O group deactivates the ring, so only one acyl group goes on.','The acylium ion does not rearrange.']);
add('aniline-tribromination','Aniline with bromine water','Aniline + 3 Br2, water, room temperature',[
 step('The ring attacks bromine','The N lone pair feeds the ring strongly, so no Lewis acid is needed. Attack at the para carbon is drawn.',260,g=>attack(g,'H2N',EE('Br','Br')),['','− Br^−']),
 step('H^+ is lost','Water takes the ring H. The lone pair returns to N and the ring is aromatic again.',290,g=>lose(g,'H2N','Br',['OH2','',0]),['','− H3O^+']),
 step('Both ortho carbons react too','NH2 still activates the ring, so the same two steps happen twice more.',142,formula('4-bromoaniline + 2 Br2 → 2,4,6-tribromoaniline + 2 HBr','',25)),
 {h:'Product: 2,4,6-tribromoaniline',cap:'A white solid. Net change: C6H5NH2 + 3 Br2 → C6H2Br3NH2 + 3 HBr. Compare: to stop at one Br, protect NH2 as NHCOCH3 first, then hydrolyse.',H:240,end:1,d(g){const V=g.ring(360,125,[0,2,4],52);g.b(V[0],g.at(360,28,'NH2','f',nu));g.b(V[1],g.at(450,70,'Br','f',lg));g.b(V[5],g.at(270,70,'Br','f',lg));g.b(V[3],g.at(360,220,'Br','f',lg));}}
 ],'NH2 activates the ring so strongly that all ortho and para H atoms are replaced.','After the first Br goes in, the ring is still far more reactive than benzene.');

/* 6-9 carbonyl compounds */
add('benzal-chloride-hydrolysis','Benzal chloride to benzaldehyde','C6H5CHCl2 + H2O, heat',[
 step('Chloride leaves','The ring and the second Cl both help to share the + charge.',260,g=>{const a=S(g,{u:['Cl'],l:['H5C6'],r:['Cl',1,lg],d:['H']},340);leave(g,a.mr,a.r);},['','− Cl^−']),
 step('Water attacks the cation','An O lone pair makes the C–O bond.',292,g=>{S(g,{u:['Cl'],l:['H5C6'],r:['H']});g.ch('+',390,115,ink);below(g,'OH2','');}),
 step('A proton is lost','This gives a carbon that carries both OH and Cl. It is not stable.',142,formula('C6H5CHCl–OH2^+ + H2O → C6H5CHCl–OH + H3O^+','',28)),
 step('The second chloride leaves','An OH lone pair forms C=O as the C–Cl pair leaves.',260,g=>{const a=S(g,{u:['OH',1,nu],l:['H5C6'],r:['Cl',1,lg],d:['H']},340);back(g,a.u,a.mu);leave(g,a.mr,a.r);},['','− Cl^−']),
 step('The last proton is lost','Water takes it from oxygen.',142,formula('C6H5CH=OH^+ + H2O → C6H5CHO + H3O^+')),
 answer('Net change','C6H5CHCl2 + H2O → C6H5CHO + 2 HCl','Benzaldehyde. This is a commercial method.')
 ],'Two Cl atoms on one carbon become one C=O.','In the same way C6H5CCl3 gives benzoic acid.');
const ketal=(g,h)=>{const c=g.at(210,150,'C'),a=g.at(300,85,'O','f',lg),b=g.at(300,215,'O','f',nu),d=g.at(410,95,'CH2'),e=g.at(410,205,'CH2');g.b(g.at(120,95,'H3C','l'),c);g.b(g.at(120,205,'H3C','l'),c);const m=g.b(c,a),n=g.b(c,b);g.b(a,d);g.b(b,e);g.b(d,e);return{c,a,b,m,n};};
add('ketal-hydrolysis','Taking off a ketal','Cyclic ketal of propanone + dilute acid',[
 step('Acid protonates one oxygen','This turns the C–O bond into one that can break.',265,g=>{const k=ketal(g);const h=g.at(480,28,'H'),w=g.at(590,28,'OH2'),m=g.b(h,w);g.ch('+',656,20);g.ar(g.lp(k.a,-90,27,lg),[457,26],20);g.ar([m.x,m.y+8],[594,56],-16);},['','− H2O']),
 step('The ring opens','The other O pushes in a lone pair as the C–O bond breaks.',265,g=>{const k=ketal(g);g.b(k.a,g.at(300,12,'H'));g.ch('+',330,62,lg);g.ar(g.lp(k.b,165,27,nu),[k.n.x-9,k.n.y+9],-8);g.ar([k.m.x-6,k.m.y-9],[280,66],16);}),
 step('Water attacks C=O^+','The π pair moves back to oxygen.',292,g=>{const a=S(g,{u:['OCH2CH2OH',2,nu],l:['H3C'],r:['CH3']});g.ch('+',333,26,nu);below(g,'OH2','');g.ar([a.mu.x-10,a.mu.y],[338,62],20);}),
 step('The glycol leaves','Protons first move from the added water to the other oxygen. An OH lone pair then forms C=O.',255,g=>{const a=S(g,{u:['OH',1,nu],l:['H3C'],r:['O(H)CH2CH2OH',1,lg],d:['CH3']},270);g.ch('+',402,112,lg);back(g,a.u,a.mu);leave(g,a.mr,a.r);},['','− HOCH2CH2OH']),
 step('The last proton is lost','The acid is made again.',142,formula('(CH3)2C=OH^+ + H2O → (CH3)2C=O + H3O^+')),
 answer('Net change','(CH3)2C(OCH2)2 + H2O → (CH3)2CO + (CH2OH)2','Propanone and ethane-1,2-diol.',27)
 ],'Every step is reversible, and excess water pushes the balance towards the ketone.','Ketals are stable to base, so they can protect a C=O group during a Grignard or LiAlH4 step.');
add('ammonia-imine','Ammonia with an aldehyde','Ethanal + NH3, mild acid',[
 step('Ammonia attacks C=O','The N lone pair bonds to carbon and the π pair moves to oxygen.',292,g=>{const a=S(g,{u:['O',2,lg],l:['H3C'],r:['H']});below(g,'NH3','');pi(g,a.mu,a.u);}),
 step('Proton transfers','Solvent moves H from N to O. Acid then turns OH into a leaving group.',142,formula('CH3CH(OH)NH2 + H3O^+ → CH3CH(NH2)–OH2^+ + H2O','',25)),
 step('Water leaves as C=N forms','The N lone pair makes the π bond.',260,g=>{const a=S(g,{u:['OH2',1,lg],l:['H3C'],r:['NH2',1,nu],d:['H']},330,150);g.ch('+',302,34,lg);g.ar(g.lp(a.r,-90,28,nu),[a.mr.x,a.mr.y-9],-20);g.ar([a.mu.x-8,a.mu.y],[308,68],18);},['','− H2O']),
 step('The last proton is lost','A base takes H^+ from nitrogen.',142,formula('CH3CH=NH2^+ + NH3 → CH3CH=NH + NH4^+')),
 answer('Net change','CH3CHO + NH3 → CH3CH=NH + H2O','Ethanimine.')
 ],'The same path as for other amines: add, move protons, lose water.','Imines with an N–H are usually not stable and react further. Methanal with ammonia, for example, gives hexamethylenetetramine.');
add('aldehyde-oxidation','Aldehyde to carboxylic acid','Ethanal + acidified K2Cr2O7',[
 step('Water adds to the aldehyde','Some of the aldehyde is present as its hydrate, with two OH groups on one carbon.',142,formula('CH3CHO + H2O → CH3CH(OH)2','reversible')),
 step('A chromate ester forms','In acid, dichromate gives chromic acid. One OH of the hydrate bonds to Cr. These steps are summarised.',142,formula('CH3CH(OH)2 + H2CrO4 → CH3CH(OH)–O–CrO3H + H2O','',24)),
 step('Water removes the C–H proton','The C–H pair forms C=O, and the O–Cr pair moves to chromium.',275,g=>{
  const c=g.at(240,160,'C'),o=g.at(370,160,'O','f',lg),cr=g.at(480,160,'CrO2OH','f',lg),h=g.at(240,70,'H'),w=g.at(400,65,'OH2','f',nu);g.b(g.at(135,160,'H3C','l'),c);g.b(c,g.at(240,248,'OH'));const ch=g.b(c,h),co=g.b(c,o),oc=g.b(o,cr);
  g.ar(g.lp(w,180,28,nu),[262,66],18);g.ar([ch.x+10,ch.y],[co.x,co.y-10],-22);g.ar([oc.x,oc.y+9],[cr.x+6,cr.y+28],-26);}),
 answer('Products','CH3COOH + H3O^+ + HCrO3^−','Ethanoic acid. Cr goes from +6 to +4 here, and later steps give green Cr^{3+}.',29)
 ],'The hydrate has an O–H and a C–H on the same carbon, so it is oxidised like an alcohol.','This is why PCC in dry CH2Cl2 stops at the aldehyde: with no water there is no hydrate.');

/* 10 acid-base */
add('acid-neutralisation','Carboxylic acid with a base','Ethanoic acid + NaOH',[
 step('Base takes the O–H proton','The O–H pair stays on oxygen.',215,g=>{const c=g.at(185,145,'C'),o=g.at(290,145,'O','f',lg),h=g.at(390,145,'H'),b=g.at(550,145,'OH','f',nu);g.b(g.at(90,145,'H3C','l'),c);g.b(c,g.at(185,52,'O','f',lg),2);g.b(c,o);const m=g.b(o,h);g.ch('−',584,116,nu);g.ar(g.lp(b,180,28,nu),[412,143],18);g.ar([m.x,m.y+9],[292,172],20);},['','− H2O']),
 step('Two oxygens share the charge','These are two drawings of one ion. Its two C–O bonds are equal.',215,g=>{
  const d=(x,a,b)=>{const c=g.at(x,140,'C'),u=g.at(x,46,'O','f',lg),r=g.at(x+88,140,'O','f',lg);g.b(g.at(x-78,140,'H3C','l'),c);const m=g.b(c,u,a),n=g.b(c,r,b);return{u,r,m,n};};
  const p=d(170,2,1);g.ch('−',286,114,lg);g.ar(g.lp(p.r,-90,27,lg),[p.n.x,p.n.y-10],-18);g.ar([p.m.x-10,p.m.y],[148,56],20);d(520,1,2);g.ch('−',550,22,lg);
  g.ln(334,140,372,140);for(const[x,k]of[[324,1],[382,-1]])g.o.push(`<path d="M${x} 140 l${15*k} -8 v16Z" fill="${ink}"/>`);}),
 answer('Net change','CH3COOH + NaOH → CH3COONa + H2O','Sodium ethanoate. Adding HCl frees the acid again. Compare: NaHCO3 also works and gives off CO2, which most phenols cannot do.')
 ],'The acid gives up H^+ because the carboxylate ion is stabilised by resonance.','In phenoxide, most of the negative charge stays on oxygen and some spreads into the ring. In a carboxylate, two oxygens share the charge equally.');

/* 11-14 biomolecules */
add('peptide-bond','Making a peptide bond','Two glycine molecules (simplified)',[
 step('Read this first','This diagram tracks the bonds that change overall. Mixing two glycine molecules in water does not readily form a peptide. Cells and laboratory syntheses normally activate the carboxyl group first.',142,formula('R–CO–OH → R–CO–X','Activation: X is a better leaving group than OH')),
 step('N attacks the C=O of the next acid','Formal condensation only. The free NH2 form is needed.',292,g=>{const a=S(g,{u:['O',2,lg],l:['H2NCH2'],r:['OH',1,lg]});below(g,'NH2CH2COOH','');pi(g,a.mu,a.u);}),
 step('Proton transfers','Formal condensation only. One proton moves from N to O^−. Another COOH group lends one more, so that water can leave. It is returned at the end.',142,formula('H2NCH2–C(OH)(OH2^+)–NHCH2COOH')),
 step('Water leaves','Formal condensation only. An OH lone pair reforms C=O.',250,g=>{const a=S(g,{u:['OH',1,lg],l:['H2NCH2'],r:['OH2',1,lg],d:['NHCH2COOH',1,nu]},330);g.ch('+',466,114,lg);back(g,a.u,a.mu);leave(g,a.mr,a.r);},['','− H2O, H^+']),
 answer('Net change','2 H2NCH2COOH → H2NCH2CO–NHCH2COOH + H2O','Glycylglycine, a dipeptide. The CO–NH link is the peptide bond.',24)
 ],'A peptide bond is an amide bond between two amino acids.','Two different amino acids can join in either order, so AB and BA are different dipeptides. Protecting groups control the order in the laboratory.');
add('peptide-hydrolysis','Breaking a peptide bond','Peptide + aqueous acid, heat',[
 step('Acid protonates C=O','R and R′ are the two ends of the peptide.',200,g=>{const c=g.at(235,150,'C'),o=g.at(235,56,'O','f',lg),h=g.at(385,56,'H'),w=g.at(500,56,'OH2');g.b(g.at(127,150,'R','l'),c);g.b(c,g.at(345,150,'NHR′','f',nu));g.b(c,o,2);const m=g.b(h,w);g.ch('+',550,34);g.ar(g.lp(o,0),[364,52],22);g.ar([m.x,m.y+8],[502,84],-20);},['','− H2O']),
 step('Water attacks the carbon','The π pair moves to the protonated oxygen.',292,g=>{const a=S(g,{u:['OH',2,lg],l:['R'],r:['NHR′',1,nu]});g.ch('+',333,28,lg);below(g,'OH2','');pi(g,a.mu,a.u);}),
 step('A proton moves to nitrogen','The nitrogen can then leave as a neutral amine. This is summarised.',142,formula('R–C(OH)2–NH2^+–R′')),
 step('The amine leaves','An OH lone pair reforms C=O.',250,g=>{const a=S(g,{u:['OH',1,lg],l:['R'],r:['NH2R′',1,nu],d:['OH']},330);g.ch('+',466,114,nu);back(g,a.u,a.mu);leave(g,a.mr,a.r);},['','− R′NH2']),
 step('The amine is protonated','It can no longer attack, so the reaction does not reverse.',142,formula('RC(=OH^+)OH + R′NH2 → RCOOH + R′NH3^+')),
 answer('Net change','RCO–NHR′ + H3O^+ → RCOOH + R′NH3^+','Full hydrolysis gives the free amino acids, protonated in acid.')
 ],'This is amide hydrolysis, repeated at every peptide bond.','Enzymes break chosen peptide bonds at body temperature by a different path.');
add('zwitterion','Amino acid to zwitterion','Glycine in water',[
 step('The COOH group gives up H^+','Water takes the proton.',215,g=>{const c=g.at(260,145,'C'),o=g.at(360,145,'O','f',lg),h=g.at(455,145,'H'),b=g.at(595,145,'OH2','f',nu);g.b(g.at(165,145,'H2NCH2','l'),c);g.b(c,g.at(260,52,'O','f',lg),2);g.b(c,o);const m=g.b(o,h);g.ar(g.lp(b,180,28,nu),[477,143],18);g.ar([m.x,m.y+9],[367,172],20);}),
 step('The NH2 group takes H^+','The N lone pair picks up a proton from H3O^+.',190,g=>{const n=g.at(190,140,'H2N','l',nu);g.b(n,g.at(300,140,'CH2COO','f'));g.ch('−',425,112,lg);const h=g.at(270,40,'H'),w=g.at(385,40,'OH2'),m=g.b(h,w);g.ch('+',446,14);g.ar(g.lp(n,-80,28,nu),[250,48],18);g.ar([m.x,m.y+8],[388,68],-18);},['','− H2O']),
 answer('Net change','H2NCH2COOH → ^+H3NCH2COO^−','The zwitterion is the main form near neutral pH. Its two formal charges give zero net charge. In strong acid the ion is ^+H3NCH2COOH, and in strong alkali H2NCH2COO^−.')
 ],'An acid group and a basic group in one molecule neutralise each other.','At the isoelectric pH the amino acid does not move in an electric field.');
const gly=(g,lab,plus,dbl)=>{const c=g.at(330,150,'C'),o=g.at(235,90,'O','f',nu),k=g.at(235,210,'C');const m=g.b(c,o,dbl||1);g.b(c,k);g.b(o,g.at(130,90,'',''),'d');g.b(k,g.at(130,210,'',''),'d');g.b({x:130,y:90},{x:130,y:210},'d');g.b(c,g.at(330,240,'H'));g.text('ring',150,158,24,mute);return{c,o,m};};
add('glycoside-hydrolysis','Splitting a disaccharide','Glycosidic bond + dilute acid',[
 step('Acid protonates the linking oxygen','Only the first carbon of one sugar ring is drawn. OR is the other sugar.',275,g=>{const a=gly(g),o=g.at(440,150,'OR','f',lg);g.b(a.c,o);const h=g.at(460,48,'H'),w=g.at(575,48,'OH2'),m=g.b(h,w);g.ch('+',626,28);g.ar(g.lp(o,-90,28,lg),[450,74],14);g.ar([m.x,m.y+8],[578,76],-18);},['','− H2O']),
 step('The second sugar leaves','The ring oxygen pushes in a lone pair as the C–O bond breaks.',275,g=>{const a=gly(g),o=g.at(445,150,'O(H)R','f',lg),m=g.b(a.c,o);g.ch('+',447,116,lg);g.ar(g.lp(a.o,-60,28,nu),[a.m.x+6,a.m.y-10],16);g.ar([m.x,m.y+9],[450,178],-20);},['','− ROH']),
 step('Water attacks the cation','The π pair moves back to the ring oxygen.',275,g=>{const a=gly(g,'','',2);g.ch('+',235,54,nu);const w=g.at(480,150,'OH2','f',nu);g.ar(g.lp(w,180,28,nu),[352,150],20);g.ar([a.m.x+8,a.m.y-14],[259,78],-12);}),
 step('A proton is lost','This gives the free sugar with an OH on that carbon. The acid is made again.',142,formula('sugar–OH2^+ + H2O → sugar–OH + H3O^+')),
 answer('Example: sucrose','C12H22O11 + H2O → C6H12O6 + C6H12O6','Glucose and fructose. Maltose gives two glucose. Lactose gives glucose and galactose.',28)
 ],'A glycosidic bond is an acetal type of bond, so dilute acid and water break it.',['Water can add from either side, so both α and β forms of the sugar result.','Enzymes such as invertase and lactase do the same job without strong acid.']);

/* 15-17 hydrocarbons */
add('calcium-carbide','Ethyne from calcium carbide','CaC2 + H2O',[
 step('The carbide ion takes a proton','CaC2 contains Ca^{2+} and the ion ^−C≡C^−, which is a strong base.',150,g=>{const a=g.at(170,95,'C'),b=g.at(280,95,'C'),h=g.at(420,95,'H'),o=g.at(530,95,'OH','f',lg);tri(g,a,b);g.lp(a,180,28);g.ch('−',170,60,ink);g.ch('−',280,60,ink);const m=g.b(h,o);g.ar(g.lp(b,0,28),[398,93],18);g.ar([m.x,m.y+9],[534,122],-18);},['','− OH^−']),
 step('The second carbon does the same','Another water molecule gives H^+.',150,g=>{const a=g.at(170,95,'HC','l'),b=g.at(280,95,'C'),h=g.at(420,95,'H'),o=g.at(530,95,'OH','f',lg);tri(g,a,b);g.ch('−',280,60,ink);const m=g.b(h,o);g.ar(g.lp(b,0,28),[398,93],18);g.ar([m.x,m.y+9],[534,122],-18);},['','− OH^−']),
 answer('Net change','CaC2 + 2 H2O → HC≡CH + Ca(OH)2','Ethyne gas.')
 ],'Water is a stronger acid than ethyne, so the carbide ion takes its protons.','The smell of ethyne made this way comes from impurities such as phosphine.');
add('ethene-polymerisation','Ethene to polythene','Ethene + a trace of peroxide, heat, pressure',[
 step('Initiation: the peroxide splits','Heat breaks the weak O–O bond evenly. Half-headed arrows move one electron each.',142,g=>{
  const a=g.at(290,85,'RO','l',nu),b=g.at(430,85,'OR','f',nu),m=g.b(a,b);g.fh([m.x-6,m.y-8],[a.x+6,a.y-28],-14,-1);g.fh([m.x+6,m.y-8],[b.x-6,b.y-28],14,1);},['heat','2 RO•']),
 step('Initiation: RO• adds to ethene','One electron from RO• and one from the π bond make the new O–C bond.',160,g=>{
  const r=g.at(130,110,'RO','l',nu),p=g.rad(r,0,28,nu),a=g.at(330,110,'H2C','l'),b=g.at(460,110,'CH2'),m=g.b(a,b,2);g.fh([p[0],p[1]-3],[232,86],8);g.fh([m.x-8,m.y-12],[252,84],-26,-1);g.fh([m.x+8,m.y-12],[464,82],12,1);}),
 step('Propagation: the chain grows','The new radical adds to another ethene. This repeats many times.',160,g=>{
  const r=g.at(205,110,'ROCH2CH2','l'),p=g.rad(r,0,54),a=g.at(445,110,'H2C','l'),b=g.at(575,110,'CH2'),m=g.b(a,b,2);g.fh([p[0],p[1]-3],[343,86],8);g.fh([m.x-8,m.y-12],[363,84],-26,-1);g.fh([m.x+8,m.y-12],[579,82],12,1);}),
 step('Termination: two chains meet','Two radicals join and the growth stops.',142,formula('RO–(CH2)_n–CH2• + •CH2–(CH2)_m–OR','→ one long chain',28)),
 answer('Net change','n CH2=CH2 → –(CH2–CH2)_n–','Polythene. Each C=C becomes a C–C single bond in the chain.')
 ],'Each new σ bond is stronger than the π bond it replaces, so the chain keeps growing.','High pressure and radicals give branched, low-density polythene. Ziegler–Natta catalysts work by a different path and give the straighter, high-density form.');
add('benzene-chlorine-light','Chlorine adds to benzene in light','Benzene + 3 Cl2, ultraviolet light',[
 step('Initiation: light splits Cl–Cl','The two electrons of the bond go one to each Cl.',142,formula('Cl2 → 2 Cl•','ultraviolet light')),
 step('Propagation 1: Cl• adds to the ring','One π electron joins the Cl electron in the new bond. The other stays on the next carbon.',240,g=>{
  const V=g.ring(420,125,[0,2,4],62),x=g.at(170,94,'Cl','f',lg),p=g.rad(x,0,30,lg);g.fh([p[0],p[1]-3],[282,74],8);g.fh([V[5].x-3,120],[304,82],-10,-1);g.fh([V[5].x-10,134],[V[4].x-10,V[4].y+12],-10,-1);}),
 step('Propagation 2: the radical takes Cl','A new Cl• forms, and the chain goes on.',250,g=>{
  const V=g.ring(200,130,[0,2],62);g.b(V[5],g.at(75,70,'Cl','f',lg));g.b(V[5],g.at(150,30,'H'));g.o.push(`<circle cx="${V[4].x-10}" cy="${V[4].y+7}" r="4.2" fill="${ink}"/>`);
  const a=g.at(330,215,'Cl','f',lg),b=g.at(445,215,'Cl','f',lg),m=g.b(a,b,1,lg);g.fh([V[4].x-8,V[4].y+17],[214,222],-14,1);g.fh([m.x-6,m.y+9],[236,224],14,1);g.fh([m.x+6,m.y+9],[448,244],-12,-1);}),
 step('The other two C=C bonds add Cl2','They react in the same way.',142,formula('C6H6Cl2 + 2 Cl2 → C6H6Cl6')),
 answer('Net change','C6H6 + 3 Cl2 → C6H6Cl6','1,2,3,4,5,6-Hexachlorocyclohexane (BHC). Its gamma isomer is the insecticide gammaxane (lindane).')
 ],'Light gives addition by radicals. FeCl3 in the dark gives substitution.','Several stereoisomers form. The use of the gamma isomer is now widely banned.');

/* 18-20 */
add('ethyl-hydrogensulphate','Ethyl hydrogen sulphate to ethanol','C2H5OSO3H + H2O, heat',[
 step('Acid protonates the bridging oxygen','In water the ester is mostly present as its ion. The O that joins C to S takes up H^+.',215,g=>{
  const o=g.at(300,150,'O','f',nu);g.b(g.at(190,150,'C2H5','l'),o);g.b(o,g.at(420,150,'SO3','f',lg));g.ch('−',490,118,lg);
  const h=g.at(330,48,'H'),a=g.at(455,48,'OH2'),m=g.b(h,a);g.ch('+',516,22);g.ar(g.lp(o,-90,28,nu),[322,74],14);g.ar([m.x,m.y+8],[460,76],-18);},['','− H2O']),
 step('The S–O bond breaks','The S–O pair stays on the ethanol oxygen. The C–O bond is not touched.',292,g=>{
  const o=g.at(250,145,'O','f',nu),s=g.at(385,145,'S','f',lg),q=g.at(500,145,'O','f',lg);g.b(g.at(140,145,'C2H5','l'),o);g.b(o,g.at(250,50,'H'));g.ch('+',222,112,nu);
  const m=g.b(o,s),n=g.b(s,q);g.b(s,g.at(385,50,'O','f',lg),2);g.b(s,g.at(385,240,'O','f',lg),2);g.ch('−',532,116,lg);
  g.ar([m.x,m.y+9],[257,173],24);g.ar(g.lp(q,90,28,lg),[n.x+2,n.y+11],20);},['','C2H5OH + SO3']),
 step('Water takes up SO3','This gives back the sulphuric acid.',142,formula('SO3 + H2O → H2SO4')),
 answer('Net change','C2H5–O–SO3H + H2O → C2H5OH + H2SO4','Ethanol. The sulphuric acid used in the first stage is formed again.',28)
 ],'The oxygen in ethanol is the one already bonded to the ethyl group. With the first stage, H2SO4 has added water across C=C.','Labelling with oxygen-18 showed that the S–O bond breaks in acid. In alkali the C–O bond breaks instead. Free SO3 is a simplification, since water takes it up at once.');
add('kolbe-electrolysis','Kolbe electrolysis','Aqueous sodium ethanoate, electric current',[
 step('Anode: the ion loses an electron','Oxidation gives a carboxyl radical.',142,formula('CH3COO^− → CH3COO• + e^−')),
 step('CO2 breaks away','The C–C bond splits evenly. Half-headed arrows move one electron each.',240,g=>{
  const a=g.at(190,145,'H3C','l'),c=g.at(320,145,'C'),o=g.at(450,145,'O','f',lg),m=g.b(a,c),n=g.b(c,o);g.b(c,g.at(320,52,'O','f',lg),2);const p=g.rad(o,0,28,lg);
  g.fh([m.x-6,m.y-8],[196,117],-14,-1);g.fh([m.x+6,m.y+9],[n.x-10,n.y+12],-26,-1);g.fh([p[0]-4,p[1]+8],[n.x+10,n.y+12],22,1);},['','− CO2']),
 step('Two methyl radicals join','Each gives one electron to the new C–C bond.',142,g=>{const a=g.at(280,85,'H3C','l'),b=g.at(440,85,'CH3'),p=g.rad(a,0,26),q=g.rad(b,180,26);g.fh([p[0],p[1]-3],[353,60],12);g.fh([q[0],q[1]-3],[367,60],-12,-1);}),
 step('Cathode: water is reduced','Water is reduced here, not Na^+. This gives H2 and OH^−, so the solution near the cathode becomes more alkaline.',142,formula('2 H2O + 2 e^− → H2 + 2 OH^−')),
 answer('Net change','2 CH3COO^− + 2 H2O → C2H6 + 2 CO2 + H2 + 2 OH^−','Ethane. Methane cannot be made this way, because two R groups join.',25)
 ],'When two identical alkyl radicals couple, the alkane is symmetrical and has an even number of carbon atoms.','With mixed salts, unlike radicals can also couple. Ethanoate and propanoate can give ethane, propane and butane. Propane has an odd number of carbons.');
add('phenol-acylation','Phenol to an ester','Phenol + CH3COCl, pyridine',[
 step('The phenol oxygen attacks C=O','The C=O π pair moves to oxygen.',300,g=>{const o=g.at(240,150,'O','f',nu);g.b(g.at(135,150,'H5C6','l'),o);g.b(o,g.at(240,56,'H'));acyl(g,o);}),
 step('Chloride leaves','C=O reforms.',260,g=>{const a=S(g,{u:['O',1,lg],l:['H3C'],r:['Cl',1,lg],d:['O(H)C6H5',1,nu]},340);g.ch('−',370,22,lg);g.ch('+',306,218,nu);back(g,a.u,a.mu);leave(g,a.mr,a.r);},['','− Cl^−']),
 step('Pyridine takes the proton','The O–H pair stays on oxygen.',215,g=>depro(g,{c:'O',col:nu,l:['CH3CO'],r:['C6H5']},'NC5H5'),['','− C5H5NH^+']),
 twoLine('Net change','C6H5OH + CH3COCl + C5H5N','→ CH3COOC6H5 + C5H5NH^+ Cl^−','Phenyl ethanoate. Pyridine takes up the HCl, which moves the reaction forward. An acid anhydride also works.')
 ],'The O–H bond breaks, and the C–O bond of phenol stays.','Phenol is a weaker nucleophile than an alcohol, because its O lone pair is shared with the ring. Phenoxide reacts faster.');
