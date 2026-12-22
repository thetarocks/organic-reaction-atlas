// Written by scripts/mechanisms/render.mjs. Edit cards.cjs instead.
export const mechanismText = {
 "sn2": {
  "title": "SN​2: backside attack",
  "example": "Example: 2-bromooctane + OH⁻ (aqueous NaOH)",
  "height": 1761,
  "steps": [
   [
    "One step, no intermediate",
    "OH⁻ attacks carbon from the side opposite Br. The C–O bond forms while the C–Br bond breaks."
   ],
   [
    "Transition state (cannot be isolated)",
    "The three other groups lie in one plane. C is partly bonded to both O and Br."
   ],
   [
    "Product: octan-2-ol, inverted",
    "The groups flip like an umbrella in the wind: inversion of configuration."
   ]
  ],
  "key": "Rate = k[R–X][OH⁻].  CH3X > 1° > 2° > 3°",
  "beyond": [
   "(CH3)3C–CH2Br is 1° but reacts very slowly: the bulky group next door blocks the backside.",
   "In water or alcohol: I⁻ > Br⁻ > Cl⁻ > F⁻ as nucleophile. In polar aprotic solvents such as DMSO or DMF the trend can reverse because small halide ions are less strongly solvated."
  ]
 },
 "sn1": {
  "title": "SN​1: carbocation first",
  "example": "Example: 2-bromo-2-methylpropane + H2O (aqueous solvolysis)",
  "height": 2235,
  "steps": [
   [
    "Step 1 (slow): C–Br breaks",
    "Br leaves with the bond pair. This step alone sets the rate."
   ],
   [
    "Step 2 (fast): H2O attacks the carbocation",
    "The planar (sp²) carbocation can be attacked from either face. The water oxygen gains a bond and becomes positively charged."
   ],
   [
    "Step 3: water removes a proton",
    "The O–H bond pair returns to oxygen. Neutral alcohol and hydronium form."
   ],
   [
    "Product: 2-methylpropan-2-ol",
    ""
   ]
  ],
  "key": "Rate = k[R–X].  3° > 2° > 1° > CH3X",
  "beyond": [
   "A carbocation can rearrange: H or CH3 shifts from the next carbon if that gives a more stable one.",
   "Racemisation is often not complete: the leaving X⁻ shields its own side for a moment, so there is slightly more inversion.",
   "A strong base with a 3° halide gives mostly alkene (E​2), so SN​1 is best with a weak nucleophile such as water."
  ]
 },
 "sn1-vs-sn2": {
  "title": "SN​2 or SN​1?",
  "example": "Same reaction, R–X → R–Nu, by two routes",
  "height": 1431,
  "steps": [
   [
    "Key steps",
    "SN​2: One. SN​1: Two; proton loss if needed."
   ],
   [
    "Rate",
    "SN​2: k[R–X][Nu⁻]. SN​1: k[R–X]."
   ],
   [
    "In between",
    "SN​2: transition state only. SN​1: carbocation (intermediate)."
   ],
   [
    "Best substrate",
    "SN​2: CH3X > 1° > 2° > 3° (less crowding). SN​1: 3° > 2° > 1° > CH3X (stabler carbocation)."
   ],
   [
    "Also fast",
    "SN​2: unhindered allylic and benzylic. SN​1: allylic and benzylic."
   ],
   [
    "At a chiral C",
    "SN​2: inversion. SN​1: both faces can react (often some inversion bias)."
   ],
   [
    "Nucleophile",
    "SN​2: strong one helps. SN​1: strength does not change the rate."
   ],
   [
    "Solvent",
    "SN​2: polar aprotic (acetone, DMSO). SN​1: polar protic (water, alcohol)."
   ]
  ],
  "key": "With secondary halides, check the nucleophile and solvent. A strong base can favour elimination.",
  "beyond": []
 },
 "e2": {
  "title": "E​2: H and X leave together",
  "example": "Example: 2-bromopentane + alcoholic KOH, heat",
  "height": 1345,
  "steps": [
   [
    "One step: three arrows at once",
    "The base takes a β-H. Its bond pair becomes the C=C as Br leaves. H–C–C–Br is anti-periplanar, with a dihedral angle of 180°."
   ],
   [
    "Product: trans-pent-2-ene (major)",
    "Zaitsev: the alkene with more alkyl groups on C=C is the major product."
   ]
  ],
  "key": "Alcoholic KOH: OH⁻ and C2H5O⁻ act as the base. Rate = k[R–X][base]",
  "beyond": [
   "A bulky base such as (CH3)3CO⁻ takes the easier-to-reach H, so the less substituted alkene can be major (Hofmann product).",
   "In a cyclohexane ring, H and X must both be axial, on opposite faces. This can overrule Zaitsev."
  ]
 },
 "dehydration": {
  "title": "NCERT model: ethanol dehydration",
  "example": "Ethanol, conc. H2SO4, 443 K",
  "height": 1934,
  "steps": [
   [
    "Step 1: O picks up H⁺",
    "OH⁻ is a poor leaving group. Protonation turns it into water, a good one."
   ],
   [
    "Step 2 (slow): water leaves",
    "In the textbook model, the C–O bond pair goes with oxygen, leaving a carbocation."
   ],
   [
    "Step 3 (fast): a β-H is lost",
    "Water takes H⁺. The C–H bond pair becomes the C=C."
   ],
   [
    "Product: ethene (acid is given back)",
    ""
   ]
  ],
  "key": "Ease of acid dehydration generally follows 3° > 2° > 1°.",
  "beyond": [
   "The free ethyl cation is part of NCERT’s model. Primary alcohols are usually explained by concerted loss of water and β-H. Secondary and tertiary examples can proceed by E​1 through a carbocation.",
   "Watch for rearrangement: 3,3-dimethylbutan-2-ol gives mainly 2,3-dimethylbut-2-ene, after a CH3 shift.",
   "At 413 K ethanol gives ethoxyethane instead (SN​2)."
  ]
 },
 "aldol": {
  "title": "Aldol condensation",
  "example": "Example: ethanal, dilute NaOH, then heat",
  "height": 2718,
  "steps": [
   [
    "Step 1: OH⁻ takes an α-H",
    "The α-H is acidic: the negative charge left on C is shared with O (enolate ion)."
   ],
   [
    "Step 2: the enolate attacks another C=O",
    "The C-centred resonance form shows the bond from the donor’s α-C to the acceptor’s carbonyl carbon."
   ],
   [
    "Step 3: O⁻ takes H from water",
    "OH⁻ is given back, so it is a catalyst."
   ],
   [
    "Aldol: 3-hydroxybutanal. Step 4: heat",
    "On heating, OH⁻ takes another α-H from the same carbon."
   ],
   [
    "Step 5: OH⁻ leaves, C=C forms",
    "The new C=C is conjugated with C=O, which is why water is lost easily."
   ],
   [
    "Product: but-2-enal",
    ""
   ]
  ],
  "key": "The donor needs an α-H for addition and another at that same carbon for the shown dehydration.",
  "beyond": [
   "OH⁻ is a poor leaving group. It can leave in step 5 because the carbanion pushes it out (called E​1cB).",
   "If one molecule has two C=O groups, it can attack itself. 5- and 6-membered rings form best."
  ]
 },
 "cannizzaro": {
  "title": "Cannizzaro reaction",
  "example": "Example: benzaldehyde, hot conc. NaOH (no α-H)",
  "height": 2002,
  "steps": [
   [
    "Step 1: OH⁻ adds to C=O",
    "With no α-H to take, OH⁻ attacks the carbonyl carbon."
   ],
   [
    "Step 2 (slow): hydride (H⁻) shifts",
    "As C=O re-forms, the C–H bond transfers hydride directly to the second aldehyde carbonyl."
   ],
   [
    "Step 3 (fast): H⁺ transfer",
    "The acid gives H⁺ to the stronger base, the alkoxide."
   ],
   [
    "Products: one oxidised, one reduced",
    ""
   ]
  ],
  "key": "The hydrogen transferred to carbon comes from the donor aldehyde.",
  "beyond": [
   "A solvent isotope label can exchange at the alcohol’s O–H; the hydride-transfer step supplies H at carbon.",
   "Crossed Cannizzaro with HCHO: Formaldehyde usually serves as the hydride donor and gives formate. The other aldehyde gives the alcohol."
  ]
 },
 "reimer-tiemann": {
  "title": "Reimer–Tiemann reaction",
  "example": "Phenol + CHCl3 + aqueous NaOH, then H3O⁺",
  "height": 3137,
  "steps": [
   [
    "Step 1: OH⁻ takes H from CHCl3",
    "Three Cl atoms make this H acidic."
   ],
   [
    "Step 2: Cl⁻ leaves, giving :CCl2",
    "Dichlorocarbene has only 6 electrons on C, so it is the electrophile."
   ],
   [
    "Step 3: phenoxide attacks :CCl2",
    "O⁻ pushes electrons into the ring; the ortho carbon attacks. (NaOH has already turned phenol into phenoxide.)"
   ],
   [
    "Step 4: proton transfer restores aromaticity",
    "The arrows summarise proton transfer from the ring carbon to the dichloromethyl group. Solvent can mediate proton transfer."
   ],
   [
    "Step 5: OH⁻ replaces both Cl",
    "Each Cl is swapped for OH. Two OH on one carbon is a gem-diol, which is unstable."
   ],
   [
    "Step 6: net loss of water",
    "The circled OH and H leave together as H2O, and C=O forms. So the aldehyde O comes from OH⁻, not from CHCl3. (In base, one O–H first loses H⁺, then OH⁻ leaves.)"
   ],
   [
    "Product: salicylaldehyde (ortho, major)",
    ""
   ]
  ],
  "key": "The electrophile is neutral dichlorocarbene, :CCl2.",
  "beyond": []
 },
 "e1": {
  "title": "E​1: carbocation, then alkene",
  "example": "Example: 2-bromo-2-methylbutane, warm ethanol (weak base)",
  "height": 1691,
  "steps": [
   [
    "Step 1 (slow): C–Br breaks",
    "Same first step as SN​1."
   ],
   [
    "Step 2 (fast): a β-H is lost",
    "Ethanol takes H⁺. The C–H bond pair becomes the C=C."
   ],
   [
    "Major alkene: 2-methylbut-2-ene",
    "Zaitsev: the more substituted alkene."
   ]
  ],
  "key": "Rate = k[R–X].  3° > 2° > 1°",
  "beyond": [
   "SN​1 and E​1 share the same carbocation, so both products form. Here the ether from SN​1 forms too. Heating raises the share of alkene.",
   "The carbocation can rearrange before it loses H.",
   "H and X need not be anti, because X has already left."
  ]
 },
 "e1-vs-e2": {
  "title": "E​2 or E​1?",
  "example": "Two pathways for β-elimination",
  "height": 1213,
  "steps": [
   [
    "Steps",
    "E​2: One. E​1: Two."
   ],
   [
    "Rate",
    "E​2: k[R–X][base]. E​1: k[R–X]."
   ],
   [
    "In between",
    "E​2: transition state only. E​1: carbocation (can rearrange)."
   ],
   [
    "Base",
    "E​2: strong (alc. KOH, C2H5O⁻). E​1: weak (water, alcohol)."
   ],
   [
    "Substrate",
    "E​2: 3° > 2° > 1°. E​1: 3° > 2° > 1° (1° almost never)."
   ],
   [
    "Position of H and X",
    "E​2: anti-periplanar. E​1: no requirement."
   ],
   [
    "Main alkene",
    "E​2: Zaitsev; Hofmann with a bulky base. E​1: Zaitsev."
   ],
   [
    "Competes with",
    "E​2: SN​2. E​1: SN​1."
   ],
   [
    "Typical case",
    "E​2: R–X + alc. KOH. E​1: 2°, 3° alcohol + acid, heat."
   ]
  ],
  "key": "A strong base favours E​2. E​1 requires a substrate that can form a carbocation.",
  "beyond": []
 },
 "br2-addition": {
  "title": "Br2 + alkene: opposite sides",
  "example": "Example: cyclohexene + Br2 in CCl4",
  "height": 1740,
  "steps": [
   [
    "Step 1: a bromonium ion forms",
    "The π bond attacks one Br, the other leaves as Br⁻. A lone pair on Br closes the ring at the same time, so there is no open carbocation."
   ],
   [
    "Step 2: Br⁻ attacks from behind",
    "Br⁺ covers the front face. Br⁻ can only reach a carbon from the back, like SN​2."
   ],
   [
    "Product: trans-1,2-dibromocyclohexane",
    "The two bromines are trans. Attack on either face of cyclohexene gives a racemic pair; one enantiomer is shown."
   ]
  ],
  "key": "Bromonium ion → anti addition (opposite sides)",
  "beyond": [
   "trans-But-2-ene gives the meso dibromide; cis-but-2-ene gives a racemic mixture.",
   "With bromine water, H2O opens the ring instead. OH goes to the more substituted carbon, Br to the other, still anti.",
   "Same-side (syn) additions: H2/Ni, hydroboration, cold dilute KMnO4. These have no bromonium ion."
  ]
 },
 "neighbouring-br": {
  "title": "Neighbouring bromine participation",
  "example": "Example: (2S,3R)-3-bromobutan-2-ol + HBr",
  "height": 1940,
  "steps": [
   [
    "Step 1: the neighbouring Br attacks",
    "H⁺ has turned OH into OH2⁺. Br on the next carbon pushes water out from the back. First inversion."
   ],
   [
    "Step 2: Br⁻ opens the bromonium ion",
    "Br⁻ must come from the side opposite the ring. Second inversion at the same carbon."
   ],
   [
    "Product: new Br where OH was",
    "Two inversions = retention. Here the product is meso-2,3-dibromobutane."
   ]
  ],
  "key": "Retention = two SN​2-type inversions, one after the other",
  "beyond": [
   "This is neighbouring group participation. Intramolecular attack can speed up substitution by holding the attacking group close to the reaction centre.",
   "Other groups that do this: –S–R, –O⁻, –COO⁻, –I.",
   "For the backside attack shown here, the participating Br must approach opposite the leaving group."
  ]
 },
 "imine": {
  "title": "Imine formation",
  "example": "Ethanal + methylamine • Mild acid catalysis",
  "height": 2844,
  "steps": [
   [
    "The nitrogen lone pair attacks",
    "The free amino group attacks neutral ethanal. The C=O π pair moves to oxygen."
   ],
   [
    "Proton transfers in solution",
    "One N–H proton is removed and the alkoxide is protonated. The neutral addition product has OH and NH on the same carbon."
   ],
   [
    "Prepare the leaving group",
    "Acid protonates OH. These proton transfers are summarised. Water can now leave."
   ],
   [
    "Water leaves as C=N forms",
    "The N lone pair forms the π bond as the C–O bond pair goes to oxygen."
   ],
   [
    "Remove the last H on the imine N",
    "Water takes H from the positively charged nitrogen. The N–H pair stays on N, regenerating the acid catalyst."
   ],
   [
    "Overall products",
    "N-methylethanimine forms. The original carbonyl oxygen leaves in the water shown here."
   ]
  ],
  "key": "A primary amine gives a C=N bond.",
  "beyond": [
   "A secondary amine lacks the final N–H after dehydration. With an available α-H it can give an enamine instead."
  ]
 },
 "hydrazone": {
  "title": "Hydrazone formation",
  "example": "Ethanal + hydrazine • Mild acid catalysis",
  "height": 2844,
  "steps": [
   [
    "The nitrogen lone pair attacks",
    "The free amino group attacks neutral ethanal. The C=O π pair moves to oxygen."
   ],
   [
    "Proton transfers in solution",
    "One N–H proton is removed and the alkoxide is protonated. The neutral addition product has OH and NH on the same carbon."
   ],
   [
    "Prepare the leaving group",
    "Acid protonates OH. These proton transfers are summarised. Water can now leave."
   ],
   [
    "Water leaves as C=N forms",
    "The N lone pair forms the π bond as the C–O bond pair goes to oxygen."
   ],
   [
    "Remove the last H on the imine N",
    "Water takes H from the positively charged nitrogen. The N–H pair stays on N, regenerating the acid catalyst."
   ],
   [
    "Overall products",
    "Ethanal hydrazone forms. The original carbonyl oxygen leaves in the water shown here."
   ]
  ],
  "key": "The N–N bond survives condensation.",
  "beyond": [
   "Hydrazine has two reactive ends. A second carbonyl molecule can react at the remaining NH2 to give an azine."
  ]
 },
 "phenylhydrazone": {
  "title": "Phenylhydrazone formation",
  "example": "Ethanal + phenylhydrazine • Mild acid catalysis",
  "height": 2844,
  "steps": [
   [
    "The nitrogen lone pair attacks",
    "The free amino group attacks neutral ethanal. The C=O π pair moves to oxygen."
   ],
   [
    "Proton transfers in solution",
    "One N–H proton is removed and the alkoxide is protonated. The neutral addition product has OH and NH on the same carbon."
   ],
   [
    "Prepare the leaving group",
    "Acid protonates OH. These proton transfers are summarised. Water can now leave."
   ],
   [
    "Water leaves as C=N forms",
    "The N lone pair forms the π bond as the C–O bond pair goes to oxygen."
   ],
   [
    "Remove the last H on the imine N",
    "Water takes H from the positively charged nitrogen. The N–H pair stays on N, regenerating the acid catalyst."
   ],
   [
    "Overall products",
    "Ethanal phenylhydrazone forms. The original carbonyl oxygen leaves in the water shown here."
   ]
  ],
  "key": "The terminal NH2 supplies the imine nitrogen.",
  "beyond": [
   "The other nitrogen is attached to the phenyl ring. Delocalisation into the ring reduces its nucleophilicity."
  ]
 },
 "dnph": {
  "title": "The 2,4-DNPH test",
  "example": "Ethanal + 2,4-dinitrophenylhydrazine • Acidic medium",
  "height": 2844,
  "steps": [
   [
    "The nitrogen lone pair attacks",
    "The free amino group attacks neutral ethanal. The C=O π pair moves to oxygen."
   ],
   [
    "Proton transfers in solution",
    "One N–H proton is removed and the alkoxide is protonated. The neutral addition product has OH and NH on the same carbon."
   ],
   [
    "Prepare the leaving group",
    "Acid protonates OH. These proton transfers are summarised. Water can now leave."
   ],
   [
    "Water leaves as C=N forms",
    "The N lone pair forms the π bond as the C–O bond pair goes to oxygen."
   ],
   [
    "Remove the last H on the imine N",
    "Water takes H from the positively charged nitrogen. The N–H pair stays on N, regenerating the acid catalyst."
   ],
   [
    "Overall products",
    "2,4-Dinitrophenylhydrazone forms. The original carbonyl oxygen leaves in the water shown here."
   ]
  ],
  "key": "Ar is the 2,4-dinitrophenyl group.",
  "beyond": [
   "A coloured precipitate supports the presence of an aldehyde or ketone. Its colour alone cannot distinguish the two classes."
  ]
 },
 "semicarbazone": {
  "title": "Semicarbazone formation",
  "example": "Ethanal + semicarbazide • Mild acid catalysis",
  "height": 2973,
  "steps": [
   [
    "The nitrogen lone pair attacks",
    "The terminal NH2 of H2N–NH– attacks ethanal. The amide NH2 stays attached to C=O. The C=O π pair moves to oxygen."
   ],
   [
    "Proton transfers in solution",
    "One N–H proton is removed and the alkoxide is protonated. The neutral addition product has OH and NH on the same carbon."
   ],
   [
    "Prepare the leaving group",
    "Acid protonates OH. These proton transfers are summarised. Water can now leave."
   ],
   [
    "Water leaves as C=N forms",
    "The N lone pair forms the π bond as the C–O bond pair goes to oxygen."
   ],
   [
    "Remove the last H on the imine N",
    "Water takes H from the positively charged nitrogen. The N–H pair stays on N, regenerating the acid catalyst."
   ],
   [
    "Overall products",
    "Ethanal semicarbazone forms. The original carbonyl oxygen leaves in the water shown here."
   ]
  ],
  "key": "The terminal hydrazine nitrogen attacks.",
  "beyond": [
   "Both N atoms bonded directly to the carbonyl carbon delocalise their lone pairs into C=O. The terminal NH2 has the available lone pair and attacks."
  ]
 },
 "hemiacetal": {
  "title": "Hemiacetal formation",
  "example": "Ethanal + methanol, acid catalyst",
  "height": 1969,
  "steps": [
   [
    "Activate the carbonyl",
    "A carbonyl oxygen lone pair takes H from hydronium. The O–H pair returns to water."
   ],
   [
    "Methanol attacks",
    "The methanol oxygen forms a C–O bond. The carbonyl π pair moves onto the protonated oxygen."
   ],
   [
    "Remove H from the incoming oxygen",
    "Water removes H from the positively charged methoxy oxygen. Acid is regenerated."
   ],
   [
    "Hemiacetal",
    "OH and OCH3 are both bonded to the former carbonyl carbon."
   ]
  ],
  "key": "A hemiacetal has OH and OR on the same carbon.",
  "beyond": [
   "This addition is reversible. A simple open-chain hemiacetal is often present only in equilibrium."
  ]
 },
 "acetal": {
  "title": "From hemiacetal to acetal",
  "example": "CH3CH(OH)OCH3 + methanol, acid catalyst",
  "height": 2188,
  "steps": [
   [
    "Protonate the OH group",
    "Protonation converts OH into a water leaving group. The methoxy group stays attached."
   ],
   [
    "Expel water",
    "A lone pair on the methoxy oxygen helps water leave. The oxocarbenium ion is shown in one resonance form."
   ],
   [
    "A second methanol attacks",
    "The new C–O bond forms as the π pair returns to the original methoxy oxygen."
   ],
   [
    "Regenerate the acid",
    "Water removes H from the incoming oxygen. This proton transfer is summarised."
   ],
   [
    "Dimethyl acetal of ethanal",
    "Both methoxy groups are attached to the same carbon."
   ]
  ],
  "key": "Removing water favours acetal formation.",
  "beyond": [
   "The acetal can protect an aldehyde during many reactions under basic conditions."
  ]
 },
 "acetal-hydrolysis": {
  "title": "Acetal hydrolysis",
  "example": "CH3CH(OCH3)2 + H2O, acid catalyst",
  "height": 2648,
  "steps": [
   [
    "Protonate one methoxy oxygen",
    "Acid makes the first methoxy group a neutral methanol leaving group."
   ],
   [
    "The first methanol leaves",
    "The remaining oxygen donates a lone pair to form an oxocarbenium ion."
   ],
   [
    "Water adds",
    "Water attacks the carbon of the oxocarbenium ion. Its oxygen becomes the new OH after deprotonation."
   ],
   [
    "Convert the hemiacetal into a carbonyl",
    "After proton transfers, the remaining methoxy oxygen is protonated. The OH lone pair forms C=O as methanol leaves."
   ],
   [
    "Return H to water",
    "Deprotonating the carbonyl oxygen regenerates the acid catalyst. Both methanol molecules are counted below."
   ],
   [
    "Overall products",
    "The original aldehyde is recovered."
   ]
  ],
  "key": "Excess water favours hydrolysis.",
  "beyond": [
   "Acetals usually survive aqueous base because unprotonated alkoxide is a poor leaving group."
  ]
 },
 "cyclic-ketal": {
  "title": "Closing a cyclic ketal",
  "example": "Propanone + ethylene glycol, acid catalyst",
  "height": 2191,
  "steps": [
   [
    "The first OH adds",
    "One end of the diol attacks protonated propanone. Deprotonation gives the hemiketal."
   ],
   [
    "Turn the original carbonyl OH into water",
    "The proton transfers are summarised. Protonation of the central OH and loss of water give the oxocarbenium ion below."
   ],
   [
    "The second OH closes the ring",
    "The tethered OH attacks the same carbon. The C=O π pair returns to the other oxygen."
   ],
   [
    "Cyclic ketal after deprotonation",
    "Both ring oxygens came from ethylene glycol. One water molecule also forms overall."
   ]
  ],
  "key": "A two-carbon diol gives a five-membered ring.",
  "beyond": [
   "Dilute aqueous acid reverses the protection and regenerates propanone."
  ]
 },
 "aldehyde-reduction": {
  "title": "Ethanal reduction",
  "example": "Ethanal + NaBH4, then aqueous workup",
  "height": 1559,
  "steps": [
   [
    "Transfer H from a B–H bond",
    "The B–H bond supplies a pair to the carbonyl carbon. The C=O π pair moves to oxygen. One hydride transfer is shown."
   ],
   [
    "Protonate the alkoxide",
    "Water supplies the O–H proton. The drawing uses a free alkoxide to summarise workup of the boron-bound species."
   ],
   [
    "Primary alcohol",
    "Only the organic product is shown. The original carbonyl oxygen stays in the alcohol."
   ]
  ],
  "key": "The aldehyde carbon gains a second H.",
  "beyond": [
   "Using NaBD4 places D on carbon. The O–H hydrogen can exchange with the solvent."
  ]
 },
 "ketone-reduction": {
  "title": "Propanone reduction",
  "example": "Propanone + NaBH4, then aqueous workup",
  "height": 1594,
  "steps": [
   [
    "Transfer H from a B–H bond",
    "The B–H bond supplies a pair to the carbonyl carbon. The C=O π pair moves to oxygen. One hydride transfer is shown."
   ],
   [
    "Protonate the alkoxide",
    "Water supplies the O–H proton. The drawing uses a free alkoxide to summarise workup of the boron-bound species."
   ],
   [
    "Secondary alcohol",
    "Only the organic product is shown. The original carbonyl oxygen stays in the alcohol."
   ]
  ],
  "key": "Two carbon groups stay attached to the alcohol carbon.",
  "beyond": [
   "Using NaBD4 places D on carbon. The O–H hydrogen can exchange with the solvent."
  ]
 },
 "ethyne-enol": {
  "title": "Ethyne to ethanal",
  "example": "Enol stage of hydration with HgSO4 and dilute H2SO4",
  "height": 2060,
  "steps": [
   [
    "Start with the enol",
    "The mercury-catalysed hydration steps are summarised. Water adds across the triple bond and gives an enol."
   ],
   [
    "Protonate the terminal CH2",
    "The C=C pair takes H from hydronium. An oxygen lone pair forms C=O. The hydronium ion becomes water."
   ],
   [
    "Water removes the O–H proton",
    "The O–H pair returns to oxygen. The carbonyl is now neutral."
   ],
   [
    "Ethanal",
    "The enol and the carbonyl compound have the same molecular formula."
   ]
  ],
  "key": "Keto–enol tautomerisation moves H and shifts a π bond.",
  "beyond": [
   "The net H shift occurs by two proton transfers through the solvent. The H added to carbon can be different from the H removed from oxygen."
  ]
 },
 "propyne-enol": {
  "title": "Propyne to propanone",
  "example": "Enol stage of hydration with HgSO4 and dilute H2SO4",
  "height": 2060,
  "steps": [
   [
    "Start with the enol",
    "The mercury-catalysed hydration steps are summarised. Water adds across the triple bond and gives an enol."
   ],
   [
    "Protonate the terminal CH2",
    "The C=C pair takes H from hydronium. An oxygen lone pair forms C=O. The hydronium ion becomes water."
   ],
   [
    "Water removes the O–H proton",
    "The O–H pair returns to oxygen. The carbonyl is now neutral."
   ],
   [
    "Propanone",
    "The enol and the carbonyl compound have the same molecular formula."
   ]
  ],
  "key": "Keto–enol tautomerisation moves H and shifts a π bond.",
  "beyond": [
   "The net H shift occurs by two proton transfers through the solvent. The H added to carbon can be different from the H removed from oxygen."
  ]
 },
 "acetylide": {
  "title": "Removing a terminal alkyne proton",
  "example": "Propyne + NaNH2 in liquid ammonia",
  "height": 1040,
  "steps": [
   [
    "Amide ion takes the terminal H",
    "The N lone pair forms an N–H bond. The C–H pair remains on the terminal carbon."
   ],
   [
    "Propynide ion",
    "The triple bond remains intact. Na⁺ is omitted on both sides."
   ]
  ],
  "key": "An internal alkyne has no terminal C≡C–H.",
  "beyond": [
   "The lone pair occupies an sp orbital with 50% s character. Hydroxide is too weak to give appreciable acetylide in water."
  ]
 },
 "ethanol-hbr": {
  "title": "Ethanol to bromoethane",
  "example": "Ethanol + HBr",
  "height": 1568,
  "steps": [
   [
    "Make water the leaving group",
    "The alcohol oxygen takes H from HBr. The H–Br pair stays on bromine."
   ],
   [
    "Bromide attacks the primary carbon",
    "The C–Br bond forms while the C–O pair goes to oxygen. Water leaves in this same step."
   ],
   [
    "Bromoethane",
    "The oxygen of ethanol ends up in water."
   ]
  ],
  "key": "Protonation allows a primary alcohol to undergo SN​2 substitution.",
  "beyond": [
   "A free ethyl carbocation would be very unstable. Tertiary alcohols can instead ionise after protonation."
  ]
 },
 "diethyl-ether": {
  "title": "Two ethanols give one ether",
  "example": "Ethanol, concentrated H2SO4, 413 K",
  "height": 1885,
  "steps": [
   [
    "Protonate one ethanol",
    "Acid converts one OH into OH2⁺. A second molecule of ethanol remains available to attack."
   ],
   [
    "A second ethanol attacks",
    "Oxygen of neutral ethanol attacks the primary carbon. The C–O pair goes to the departing water oxygen."
   ],
   [
    "Deprotonate the oxonium ion",
    "Water takes H. The O–H bond pair remains on the ether oxygen."
   ],
   [
    "Overall products",
    "One oxygen remains in the ether and the other goes into water."
   ]
  ],
  "key": "At 413 K, intermolecular substitution gives diethyl ether.",
  "beyond": [
   "At 443 K, elimination to ethene is favoured under the textbook conditions."
  ]
 },
 "tertiary-ether": {
  "title": "Cleaving a tertiary ether",
  "example": "Methyl tert-butyl ether + one equivalent of HI",
  "height": 1949,
  "steps": [
   [
    "Protonate the oxygen",
    "The ether oxygen takes H from HI and generates iodide."
   ],
   [
    "The tertiary C–O bond breaks",
    "Oxygen keeps the bond pair. Methanol leaves and a tertiary carbocation forms."
   ],
   [
    "Iodide captures the cation",
    "Iodide donates a lone pair to the positively charged carbon."
   ],
   [
    "Overall products",
    "The methyl group leaves attached to oxygen."
   ]
  ],
  "key": "A tertiary group can favour cleavage by ionisation.",
  "beyond": [
   "With excess hot HI, methanol can react further to form methyl iodide."
  ]
 },
 "benzene-bromination": {
  "title": "Brominating benzene",
  "example": "Benzene + Br2 with FeBr3",
  "height": 2141,
  "steps": [
   [
    "The Lewis acid polarises the reagent",
    "A lone pair on Br coordinates to FeBr3. The other end of the reagent becomes more electrophilic."
   ],
   [
    "Make the new ring bond",
    "The ring π pair attacks the activated halogen. The Br–Br pair goes to the halogen bound to FeBr3."
   ],
   [
    "Restore the aromatic ring",
    "One resonance form of the σ complex is shown. A halide ligand takes H while the C–H pair restores the missing π bond. The Lewis acid is regenerated."
   ],
   [
    "Bromobenzene",
    "The incoming group replaces H on the same ring carbon."
   ]
  ],
  "key": "Aromaticity returns when the σ complex loses H⁺.",
  "beyond": [
   "Bromine adds to an alkene. In benzene, loss of H restores aromaticity, giving substitution."
  ]
 },
 "benzene-chlorination": {
  "title": "Chlorinating benzene",
  "example": "Benzene + Cl2 with FeCl3",
  "height": 2141,
  "steps": [
   [
    "The Lewis acid polarises the reagent",
    "A lone pair on Cl coordinates to FeCl3. The other end of the reagent becomes more electrophilic."
   ],
   [
    "Make the new ring bond",
    "The ring π pair attacks the activated halogen. The Cl–Cl pair goes to the halogen bound to FeCl3."
   ],
   [
    "Restore the aromatic ring",
    "One resonance form of the σ complex is shown. A halide ligand takes H while the C–H pair restores the missing π bond. The Lewis acid is regenerated."
   ],
   [
    "Chlorobenzene",
    "The incoming group replaces H on the same ring carbon."
   ]
  ],
  "key": "Aromaticity returns when the σ complex loses H⁺.",
  "beyond": [
   "Under UV light, chlorine can instead add to benzene. That is a different reaction."
  ]
 },
 "friedel-methylation": {
  "title": "Friedel–Crafts methylation",
  "example": "Benzene + CH3Cl with AlCl3",
  "height": 2141,
  "steps": [
   [
    "The Lewis acid polarises the reagent",
    "A lone pair on Cl coordinates to AlCl3. The other end of the reagent becomes more electrophilic."
   ],
   [
    "Make the new ring bond",
    "The ring π pair attacks the methyl carbon. The C–Cl pair goes to the halogen bound to AlCl3."
   ],
   [
    "Restore the aromatic ring",
    "One resonance form of the σ complex is shown. A halide ligand takes H while the C–H pair restores the missing π bond. The Lewis acid is regenerated."
   ],
   [
    "Toluene",
    "The incoming group replaces H on the same ring carbon."
   ]
  ],
  "key": "Aromaticity returns when the σ complex loses H⁺.",
  "beyond": [
   "Methyl activates the ring. Further alkylation can therefore give more highly substituted products."
  ]
 },
 "wolff-kishner": {
  "title": "Wolff–Kishner reduction",
  "example": "Propanone hydrazone + KOH, ethylene glycol, heat",
  "height": 2956,
  "steps": [
   [
    "Base removes an N–H proton",
    "The hydrazone is made first from propanone and hydrazine. Hydroxide takes one H from the terminal nitrogen."
   ],
   [
    "The anion picks up H on carbon",
    "The electrons move through the N–N=C system, and the carbon takes a proton from water. The two moves are drawn together."
   ],
   [
    "Base takes the second N–H",
    "This gives an anion on the end nitrogen."
   ],
   [
    "Nitrogen gas leaves",
    "N2 forms and the C–N pair stays on carbon. Loss of this very stable molecule drives the reaction."
   ],
   [
    "The carbanion is protonated",
    "The carbon anion takes a proton from the solvent. It is very short lived."
   ],
   [
    "Overall change",
    "C=O becomes CH2. Both new C–H hydrogens arrive by proton transfer from the solvent."
   ]
  ],
  "key": "Base and heat turn a hydrazone into an alkane and N2.",
  "beyond": [
   "Strongly basic conditions suit compounds that would be damaged by the acid of a Clemmensen reduction."
  ]
 },
 "amide-acid-hydrolysis": {
  "title": "Amide hydrolysis in acid",
  "example": "Ethanamide + dilute HCl, heat",
  "height": 2722,
  "steps": [
   [
    "Protonate the carbonyl oxygen",
    "Protonation is on O, not N, because the N lone pair is shared with C=O."
   ],
   [
    "Water attacks the carbon",
    "The C=O π pair moves to the protonated oxygen."
   ],
   [
    "Move a proton onto nitrogen",
    "Proton transfers through the solvent are summarised. The nitrogen becomes a good leaving group as NH3."
   ],
   [
    "Ammonia leaves",
    "An OH lone pair reforms C=O as the C–N pair goes to nitrogen."
   ],
   [
    "Neutralise the leftover protons",
    "Water takes the O–H proton. In acid the freed NH3 is at once protonated to NH4⁺, so this hydrolysis does not reverse."
   ],
   [
    "Overall change",
    "The acid is used up, one mole for each amide group."
   ]
  ],
  "key": "Water adds to the protonated amide, then NH3 leaves.",
  "beyond": [
   "Amides are the least reactive acid derivatives here and usually need prolonged heating."
  ]
 },
 "nitrile-acid-hydrolysis": {
  "title": "Nitrile hydrolysis in acid",
  "example": "Ethanenitrile + dilute HCl, heat",
  "height": 2562,
  "steps": [
   [
    "Protonate the nitrogen",
    "This makes the nitrile carbon much more open to attack."
   ],
   [
    "Water attacks the carbon",
    "One C≡N π pair moves onto the positive nitrogen."
   ],
   [
    "Water removes a proton",
    "The product is an imidic acid, a short-lived form of the amide."
   ],
   [
    "Protonate N, then remove the O–H",
    "Nitrogen is protonated first. Then the O–H pair forms C=O and the C=N π pair returns to nitrogen."
   ],
   [
    "The amide is hydrolysed further",
    "Acid-catalysed attack of water and loss of NH3 follow the amide hydrolysis mechanism."
   ],
   [
    "Overall change",
    "Stopping at the amide needs milder, controlled conditions."
   ]
  ],
  "key": "A nitrile is hydrolysed through the amide to the acid.",
  "beyond": [
   "This reaction often follows nitrile formation from R–X to lengthen a chain by one carbon."
  ]
 },
 "nitrile-base-hydrolysis": {
  "title": "Nitrile hydrolysis in base",
  "example": "Ethanenitrile + aqueous NaOH, heat",
  "height": 2813,
  "steps": [
   [
    "Hydroxide attacks the carbon",
    "One C≡N π pair moves onto nitrogen."
   ],
   [
    "Water protonates, then N and O exchange H",
    "The imidate anion is protonated and rearranges to the amide through proton transfers, which are summarised."
   ],
   [
    "Hydroxide attacks the amide",
    "The C=O π pair moves to oxygen."
   ],
   [
    "The C–N bond breaks",
    "NH2⁻ alone is a very poor leaving group. It leaves with help from water, which protonates N as the bond breaks."
   ],
   [
    "Base takes the acid proton",
    "This last step is fast and keeps the reaction going. Acidify afterwards to get the free acid."
   ],
   [
    "Products before acid work-up",
    "Adding H⁺ gives CH3COOH."
   ]
  ],
  "key": "In base the product is the carboxylate, not the free acid.",
  "beyond": [
   "With mild conditions the reaction can be stopped at the amide."
  ]
 },
 "nitrile-lialh4": {
  "title": "Nitrile to primary amine",
  "example": "Ethanenitrile + LiAlH4, dry ether, then H2O",
  "height": 2000,
  "steps": [
   [
    "First hydride adds",
    "A hydride moves from Al to carbon. One C≡N π pair moves to nitrogen."
   ],
   [
    "Second hydride adds",
    "The imine anion, held on aluminium, accepts another hydride. Aluminium counter-ions are left out of the picture."
   ],
   [
    "Water work-up (formal count)",
    "This line only counts electrons and protons. No free N2− ion is present: N is bonded to aluminium until water replaces those bonds with N–H."
   ],
   [
    "Product",
    "Ethanamine. The carbon count does not change."
   ]
  ],
  "key": "Two hydrides and two protons turn C≡N into CH2NH2.",
  "beyond": [
   "H2 with a Ni catalyst gives the same overall change by a different route on the metal surface."
  ]
 },
 "amide-lialh4": {
  "title": "Amide to amine with LiAlH4",
  "example": "Ethanamide + LiAlH4, dry ether, then H2O",
  "height": 3746,
  "steps": [
   [
    "Hydride first acts as a base",
    "An N–H is acidic enough to react. Hydrogen gas is given off."
   ],
   [
    "The anion has two resonance forms",
    "The N lone pair moves into C–N and the C=O π pair moves to O. These are two drawings of one ion, not a reaction."
   ],
   [
    "Oxygen binds to aluminium",
    "A simplified model of the aluminium coordination. [Al] stands for the aluminium group."
   ],
   [
    "A second hydride adds to C",
    "Oxygen is now bonded to aluminium, written [Al]. The C=N π pair moves to nitrogen."
   ],
   [
    "The C–O bond breaks, not C–N",
    "The nitrogen lone pair forms C=N and pushes the aluminium-bound oxygen out. The NH⁻ is in fact held on aluminium."
   ],
   [
    "A third hydride reduces C=N",
    "The imine takes hydride at carbon."
   ],
   [
    "Water work-up",
    "Water gives the nitrogen its last proton."
   ],
   [
    "Product",
    "The C=O oxygen is lost and CH2 remains. Nitrogen stays."
   ]
  ],
  "key": "Amide reduction removes the oxygen and keeps the C–N bond.",
  "beyond": [
   "Aluminium species change during the reaction. [Al] stands for whichever is present."
  ]
 },
 "ester-lialh4": {
  "title": "Ester to alcohols with LiAlH4",
  "example": "Ethyl ethanoate + LiAlH4, dry ether, then H3O⁺",
  "height": 2512,
  "steps": [
   [
    "Hydride adds to the carbonyl",
    "The C=O π pair moves to oxygen, giving a tetrahedral anion."
   ],
   [
    "Ethoxide leaves",
    "C=O reforms. The intermediate is ethanal, which is more reactive than the ester."
   ],
   [
    "A second hydride adds to ethanal",
    "It happens straight away, so ethanal is not usually isolated."
   ],
   [
    "Acid work-up",
    "Both alkoxides, still bound to aluminium, are protonated."
   ],
   [
    "Products",
    "One alcohol from the acyl part, one from the alkoxy part."
   ]
  ],
  "key": "An ester takes two hydrides and gives two alcohols.",
  "beyond": [
   "With a different alkoxy group, the two alcohols are different.",
   "Ordinary esters generally resist NaBH4 under standard conditions but are reduced by LiAlH4."
  ]
 },
 "acid-lialh4": {
  "title": "Carboxylic acid to alcohol",
  "example": "Ethanoic acid + LiAlH4, dry ether, then H3O⁺",
  "height": 2850,
  "steps": [
   [
    "Hydride first removes the acid H",
    "The fast acid–base step gives hydrogen gas and a carboxylate."
   ],
   [
    "Hydride adds to the Al carboxylate",
    "The carboxylate bonds to aluminium, written [Al]. This makes the carbon open enough to take a hydride."
   ],
   [
    "An aluminium-oxygen group leaves",
    "C=O reforms to give ethanal."
   ],
   [
    "Ethanal takes another hydride",
    "Aldehydes are reduced faster than the acid, so none builds up."
   ],
   [
    "Acid work-up",
    "The alkoxide is freed from aluminium."
   ],
   [
    "Product",
    "Both new C–H bonds come from hydride."
   ]
  ],
  "key": "The acid is first deprotonated, then reduced to a primary alcohol.",
  "beyond": [
   "This is a simplified path. The real aluminium species are clusters that change as hydrides are used."
  ]
 },
 "ester-dibal": {
  "title": "Ester to aldehyde with DIBAL-H",
  "example": "Ethyl ethanoate + DIBAL-H, −78 °C, then H3O⁺",
  "height": 2388,
  "steps": [
   [
    "Oxygen binds to aluminium",
    "Aluminium in DIBAL-H has an empty orbital and accepts a lone pair."
   ],
   [
    "Hydride moves from Al to carbon",
    "The bound carbonyl is activated. Its π pair ends up on oxygen."
   ],
   [
    "The intermediate waits at low temperature",
    "This tetrahedral aluminium compound does not lose ethoxide while cold, so no aldehyde is exposed to more DIBAL-H."
   ],
   [
    "Aqueous acid work-up",
    "Water destroys the leftover hydride and frees the hemiacetal. Ethanol then leaves. These proton transfers are summarised."
   ],
   [
    "Products",
    "Ethanal, with ethanol from the alkoxy group."
   ]
  ],
  "key": "At −78 °C, the tetrahedral aluminium-bound intermediate can persist. Aqueous work-up releases the aldehyde.",
  "beyond": [
   "Warming before work-up or using excess DIBAL-H lowers the aldehyde yield."
  ]
 },
 "nitrile-dibal": {
  "title": "Nitrile to aldehyde with DIBAL-H",
  "example": "Ethanenitrile + DIBAL-H, then H2O",
  "height": 2154,
  "steps": [
   [
    "Nitrogen binds to aluminium",
    "The nitrogen lone pair fills the empty orbital on Al."
   ],
   [
    "Hydride moves to carbon",
    "One hydride is delivered and one C≡N π pair moves to nitrogen."
   ],
   [
    "The imine salt stays put",
    "The C=N compound on aluminium does not readily accept a second hydride."
   ],
   [
    "Water hydrolyses the imine",
    "Water protonates N, adds to the carbon, and the C–N bond breaks. These steps are summarised."
   ],
   [
    "Product",
    "Ethanal. NCERT also gives the Stephen reduction (SnCl2/HCl, then H2O). It reaches the same aldehyde by a different mechanism."
   ]
  ],
  "key": "One hydride stops at the imine stage, and water makes the aldehyde.",
  "beyond": [
   "Excess reducing agent can lower the yield."
  ]
 },
 "acid-socl2": {
  "title": "Acid chloride formation with SOCl2",
  "example": "Ethanoic acid + SOCl2",
  "height": 2913,
  "steps": [
   [
    "The OH oxygen attacks sulphur",
    "One S=O π pair moves to oxygen."
   ],
   [
    "Chloride leaves",
    "S=O reforms and one Cl leaves with its bond pair."
   ],
   [
    "The O–H proton is lost",
    "An acyl chlorosulfite forms. The H⁺ and the Cl⁻ from step 2 stay in the mixture as HCl."
   ],
   [
    "Chloride attacks the carbonyl carbon",
    "This is the Cl⁻ set free in step 2. The C=O π pair moves to oxygen."
   ],
   [
    "SO2 and Cl⁻ leave",
    "C=O reforms. The C–O pair moves to make S=O. A new Cl⁻ leaves S and pairs with the H⁺ from step 3 as HCl."
   ],
   [
    "Products",
    "One Cl of SOCl2 ends in the acid chloride and the other in HCl. Both by-products are gases."
   ]
  ],
  "key": "SOCl2 turns OH into a better leaving group, then Cl replaces it.",
  "beyond": [
   "A trace of DMF catalyses this reaction through another intermediate, not shown."
  ]
 },
 "alcohol-socl2": {
  "title": "Alcohol to chloride with SOCl2",
  "example": "Ethanol + SOCl2 (pyridine)",
  "height": 2379,
  "steps": [
   [
    "The alcohol oxygen attacks sulphur",
    "One S=O π pair moves to oxygen."
   ],
   [
    "Chloride leaves",
    "S=O reforms."
   ],
   [
    "Pyridine takes the proton",
    "The product is an alkyl chlorosulfite."
   ],
   [
    "Chloride attacks from the back",
    "It hits the CH2 as the C–O bond breaks. SO2 and Cl⁻ are formed."
   ],
   [
    "Products",
    "The HCl stays in solution as pyridinium chloride."
   ]
  ],
  "key": "The chlorosulfite leaves as SO2 gas and Cl⁻.",
  "beyond": [
   "With pyridine, SN​2 is common and inverts a chiral carbon. Without pyridine, SNi can give retention under suitable conditions.",
   "The result depends on the alcohol and the solvent. Ethanol itself is not chiral."
  ]
 },
 "alcohol-pbr3": {
  "title": "Alcohol to bromide with PBr3",
  "example": "Ethanol + PBr3",
  "height": 1942,
  "steps": [
   [
    "Oxygen attacks phosphorus",
    "One Br leaves P with its bond pair."
   ],
   [
    "Bromide attacks from the back",
    "The oxygen is now a good leaving group. Br⁻ attacks carbon as the C–O bond breaks."
   ],
   [
    "The other two P–Br bonds are used too",
    "HOPBr2 reacts with two more alcohol molecules in the same way."
   ],
   [
    "Overall change",
    "One PBr3 can convert three alcohol molecules."
   ]
  ],
  "key": "PBr3 activates OH, then Br⁻ substitutes in an SN​2 step.",
  "beyond": [
   "Backside SN​2 attack inverts a chiral carbon. No free carbocation forms, so carbocation rearrangement is avoided.",
   "Tertiary alcohols do not follow this path well."
  ]
 },
 "lucas-secondary": {
  "title": "Lucas test on a secondary alcohol",
  "example": "Propan-2-ol + conc. HCl, ZnCl2",
  "height": 2486,
  "steps": [
   [
    "Zinc chloride binds the oxygen",
    "ZnCl2 is a Lewis acid. It makes OH a better leaving group."
   ],
   [
    "The C–O bond breaks slowly",
    "A secondary carbocation forms. This is the slow step, so cloudiness takes a few minutes."
   ],
   [
    "Chloride captures the cation",
    "Either face of the flat cation can be attacked."
   ],
   [
    "HCl restores the catalyst",
    "The zinc hydroxide complex is protonated to water and ZnCl2 again."
   ],
   [
    "Product seen as turbidity",
    "The chloride does not dissolve in the reagent, so the mixture turns cloudy, usually in about five minutes."
   ]
  ],
  "key": "Secondary alcohols usually turn cloudy within minutes.",
  "beyond": [
   "For soluble alcohols at room temperature: tertiary usually turns cloudy at once, secondary within minutes, and primary usually stays clear. Benzylic and allylic alcohols can also react fast.",
   "For a secondary alcohol, the path can have some SN​2 character. The carbocation picture is the usual simplification."
  ]
 },
 "chromic-oxidation": {
  "title": "Chromic acid oxidation",
  "example": "Propan-2-ol + acidified K2Cr2O7",
  "height": 1941,
  "steps": [
   [
    "The alcohol attacks chromic acid",
    "In acid, dichromate gives chromic acid, H2CrO4. Oxygen attacks Cr and a Cr=O π pair moves to O."
   ],
   [
    "A chromate ester forms",
    "Proton transfers turn one OH on Cr into water, which leaves. These steps are summarised."
   ],
   [
    "Water removes the C–H proton",
    "The C–H pair forms C=O. The O–Cr pair moves to chromium, which gains two electrons."
   ],
   [
    "Products",
    "Cr goes from +6 to +4. Further steps reduce it to green Cr3+."
   ]
  ],
  "key": "The key step is loss of the C–H next to oxygen.",
  "beyond": [
   "A tertiary alcohol has no C–H on that carbon, so it is not oxidised this way."
  ]
 },
 "pcc-oxidation": {
  "title": "PCC oxidation to an aldehyde",
  "example": "Ethanol + PCC in CH2Cl2",
  "height": 1975,
  "steps": [
   [
    "Oxygen attacks chromium",
    "PCC is pyridinium chlorochromate. A Cr=O π pair moves to O."
   ],
   [
    "Chloride leaves and a proton moves",
    "The O–H proton ends up on an oxygen of chromium. This is simplified. A chromate ester is left."
   ],
   [
    "A base removes the C–H",
    "B is any weak base in the mixture. It becomes BH⁺. The C–H pair forms C=O and the O–Cr pair moves to chromium."
   ],
   [
    "Products",
    "Ethanal. Cr goes from +6 to +4 in this step."
   ]
  ],
  "key": "With no water, oxidation stops at the aldehyde.",
  "beyond": [
   "In water the aldehyde forms a hydrate, which chromium can oxidise again to the acid."
  ]
 },
 "aspirin": {
  "title": "Making aspirin",
  "example": "Salicylic acid + ethanoic anhydride, acid catalyst",
  "height": 2732,
  "steps": [
   [
    "Acid activates the anhydride",
    "One carbonyl oxygen is protonated."
   ],
   [
    "The phenol oxygen attacks",
    "The OH on the ring is the nucleophile. The COOH oxygen is a much weaker one."
   ],
   [
    "Proton transfers",
    "The proton moves from the new C–O oxygen to the leaving ethanoate. These transfers are summarised."
   ],
   [
    "Ethanoic acid leaves",
    "An OH lone pair reforms C=O."
   ],
   [
    "Lose the last proton",
    "This gives the ester and regenerates H⁺."
   ],
   [
    "Aspirin (2-acetoxybenzoic acid)",
    "Ethanoic acid is the other product."
   ]
  ],
  "key": "Mainly the phenol OH is acetylated.",
  "beyond": [
   "Aspirin is an ester, so moisture slowly hydrolyses it back to salicylic acid and ethanoic acid."
  ]
 },
 "alcohol-anhydride": {
  "title": "Ester from an alcohol and anhydride",
  "example": "Ethanol + ethanoic anhydride, catalytic H2SO4",
  "height": 2530,
  "steps": [
   [
    "Acid activates the anhydride",
    "One carbonyl oxygen is protonated."
   ],
   [
    "Ethanol attacks",
    "The C=O π pair moves onto the positive oxygen."
   ],
   [
    "Proton transfers",
    "A proton moves from the ethoxy oxygen to the leaving ethanoate oxygen. This is summarised."
   ],
   [
    "Ethanoic acid leaves",
    "An OH lone pair reforms C=O."
   ],
   [
    "Lose the last proton",
    "This gives the ester and regenerates H⁺."
   ],
   [
    "Products",
    "One half of the anhydride ends up in the ester."
   ]
  ],
  "key": "An anhydride acylates an alcohol and releases one acid molecule.",
  "beyond": [
   "Pyridine is another way to run this acylation."
  ]
 },
 "gabriel": {
  "title": "Gabriel synthesis: salt and hydrolysis",
  "example": "Phthalimide + KOH, then R–X, then NaOH (R = ethyl)",
  "height": 3028,
  "steps": [
   [
    "KOH removes the acidic N–H",
    "The two C=O groups share the negative charge, so this N–H is acidic."
   ],
   [
    "The anion does one SN​2 attack",
    "The nitrogen can be alkylated only once, so no secondary amine forms."
   ],
   [
    "Hydroxide attacks a C=O",
    "N-Ethylphthalimide is hydrolysed. The π pair moves to oxygen."
   ],
   [
    "The ring opens",
    "C=O reforms and the C–N bond breaks. A proton moves so the products are a carboxylate and an amide."
   ],
   [
    "The second C–N bond is hydrolysed",
    "Hydroxide attacks the amide in the same way. Vigorous heating is needed."
   ],
   [
    "Products",
    "Ethylamine and the phthalate ion."
   ]
  ],
  "key": "Gabriel synthesis gives a clean primary amine.",
  "beyond": [
   "Use an unhindered primary alkyl halide. Tertiary halides block SN​2, and elimination may compete.",
   "Ordinary aryl halides do not take part in step 2, so aniline cannot be made this way.",
   "Hydrazine can be used instead of hydrolysis to release the amine."
  ]
 },
 "aniline-acetylation": {
  "title": "Acetylation of aniline",
  "example": "Aniline + ethanoic anhydride, pyridine",
  "height": 2036,
  "steps": [
   [
    "The nitrogen attacks a C=O",
    "The C=O π pair moves to oxygen."
   ],
   [
    "Ethanoate leaves",
    "C=O reforms. The nitrogen is positive until it loses a proton."
   ],
   [
    "Pyridine removes the N–H",
    "The N–H pair stays on nitrogen."
   ],
   [
    "Net acetylation",
    "Acetanilide forms. Pyridine can accept a proton from ethanoic acid, so pyridinium and ethanoate ions are also present."
   ]
  ],
  "key": "The lone pair on N acts as the nucleophile.",
  "beyond": [
   "Acetylation lowers the activating power of the NH2 group, which helps to control later ring substitution."
  ]
 },
 "ozonolysis": {
  "title": "Ozonolysis of an alkene",
  "example": "But-2-ene: 1. O3  2. Zn / H2O",
  "height": 2713,
  "steps": [
   [
    "Ozone adds across C=C",
    "Three electron pairs move in a ring. Both C–O bonds form in one step."
   ],
   [
    "The first ozonide splits",
    "The C–C pair becomes a C=O π bond on the right. An O lone pair makes C=O⁺ on the left as an O–O bond breaks."
   ],
   [
    "The two pieces join again",
    "The carbonyl oxide on the left is called the Criegee intermediate. It turns round and adds to the aldehyde, which closes the ozonide ring."
   ],
   [
    "Zinc and water open the ozonide",
    "Zn takes up the extra oxygen atom, so H2O2 is not left to oxidise the aldehyde. The bond changes here are summarised."
   ],
   [
    "Products",
    "Two molecules of ethanal. Each C=C carbon now carries a C=O."
   ]
  ],
  "key": "Cut the C=C and put O on each end.",
  "beyond": [
   "Oxidative work-up with H2O2 gives two molecules of ethanoic acid instead.",
   "An alkene carbon with two alkyl groups gives a ketone."
  ]
 },
 "hydroboration": {
  "title": "Hydroboration–oxidation",
  "example": "Propene: 1. BH3·THF  2. H2O2 / OH⁻",
  "height": 2886,
  "steps": [
   [
    "B and H add together",
    "The π pair bonds to B at the CH2 end while H moves to the middle carbon. Both add to the same face."
   ],
   [
    "Repeat with two more alkenes",
    "Each B–H adds in the same way."
   ],
   [
    "HOO⁻ bonds to boron",
    "OH⁻ takes H⁺ from H2O2 to give HOO⁻. Boron has an empty orbital and accepts its lone pair. R is CH3CH2CH2."
   ],
   [
    "R moves from B to O",
    "The B–C pair shifts to the next oxygen as the weak O–O bond breaks. The group keeps its shape as it moves."
   ],
   [
    "Free the alcohol",
    "The other two R groups move in the same way. Base and water then cut the B–O bonds, not the C–O bonds. This is summarised."
   ],
   [
    "Product",
    "Propan-1-ol. OH is on the end carbon, where B was."
   ]
  ],
  "key": "B goes to the less crowded carbon, and OH takes its place.",
  "beyond": [
   "The alcohol oxygen comes from H2O2. No free carbocation forms.",
   "With 1-methylcyclohexene the added H and OH are cis, so CH3 and OH are trans."
  ]
 },
 "baeyer-dihydroxylation": {
  "title": "Baeyer test: a diol forms",
  "example": "Ethene + cold, dilute, alkaline KMnO4",
  "height": 2056,
  "steps": [
   [
    "Permanganate adds in one step",
    "Both C–O bonds form on the same face. Mn goes from +7 to +5."
   ],
   [
    "A cyclic manganate ester",
    "Mn is now +5. Both oxygens sit on the same side of the C–C bond."
   ],
   [
    "Water breaks the Mn–O bonds",
    "The C–O bonds stay, so both O atoms remain where they were added. Mn ends at +4 in brown MnO2. These steps are summarised."
   ],
   [
    "Overall change",
    "Ethane-1,2-diol (ethylene glycol) forms."
   ]
  ],
  "key": "Syn addition: both O atoms join the same face of C=C.",
  "beyond": [
   "With a ring alkene such as cyclohexene the syn addition shows, because the diol is cis.",
   "Hot or acidic KMnO4 goes further and cuts the carbon chain."
  ]
 },
 "alkyne-hbr": {
  "title": "Adding HBr twice to an alkyne",
  "example": "Ethyne + 2 HBr, no peroxide",
  "height": 2300,
  "steps": [
   [
    "A π pair takes H from H–Br",
    "The usual simple picture has a vinylic carbocation next. It is not very stable, so the real step may be more concerted."
   ],
   [
    "Bromide joins the cation",
    "This gives bromoethene."
   ],
   [
    "A second H–Br is attacked",
    "H goes to the CH2 end, so the + charge is on the carbon that has Br."
   ],
   [
    "Bromide joins the same carbon",
    "A Br lone pair helps to hold the + charge there."
   ],
   [
    "Product",
    "1,1-Dibromoethane, a gem-dihalide."
   ]
  ],
  "key": "Both Br atoms end on the same carbon.",
  "beyond": [
   "Ethyne is symmetric, so the first H can join either carbon. With propyne, H goes to the end carbon both times (Markovnikov) and the product is 2,2-dibromopropane."
  ]
 },
 "alkyne-br2": {
  "title": "Adding Br2 twice to an alkyne",
  "example": "Ethyne + excess Br2",
  "height": 2417,
  "steps": [
   [
    "A π pair attacks bromine",
    "Three pairs move together. The π pair and a Br lone pair make the two C–Br bonds of the ring, and the Br–Br pair leaves with the far bromine."
   ],
   [
    "Bromide attacks from the other side",
    "It bonds to carbon as one C–Br bond of the ring opens."
   ],
   [
    "trans-1,2-Dibromoethene",
    "The two Br atoms are on opposite sides. This is usually the main product with one Br2."
   ],
   [
    "A second Br2 adds",
    "It follows the same path as bromine addition to an alkene."
   ],
   [
    "Product",
    "1,1,2,2-Tetrabromoethane. Bromine is consumed during addition. Excess bromine leaves a residual orange colour."
   ]
  ],
  "key": "Each Br2 uses up one π bond.",
  "beyond": [
   "Alkynes usually react with Br2 more slowly than alkenes do."
  ]
 },
 "dissolving-metal": {
  "title": "Alkyne to trans alkene with sodium",
  "example": "But-2-yne + Na in liquid NH3",
  "height": 2846,
  "steps": [
   [
    "Na gives one electron",
    "Half-headed arrows move one electron each. One carbon ends with a pair and a − charge, the other with a single electron."
   ],
   [
    "It takes H from NH3",
    "The radical anion is bent, with the CH3 groups apart. The lone pair on carbon takes a proton, and the N–H pair stays on N."
   ],
   [
    "A second Na gives an electron",
    "The vinylic radical becomes a vinylic anion. The two CH3 groups sit on opposite sides, where they are less crowded."
   ],
   [
    "A second proton comes from NH3",
    "The new H joins on the side opposite to the first H."
   ],
   [
    "Product: trans-but-2-ene",
    "Overall: CH3C≡CCH3 + 2 Na + 2 NH3 → trans-but-2-ene + 2 NaNH2. Compare: H2 with Lindlar catalyst gives the cis alkene."
   ]
  ],
  "key": "Two electrons from Na and two protons from NH3.",
  "beyond": [
   "With Lindlar catalyst both H atoms come from the metal surface, so they add to the same side.",
   "Under these conditions a terminal alkyne tends to form its acetylide ion, so this reduction is mainly useful for internal alkynes."
  ]
 },
 "double-dehydrohalogenation": {
  "title": "Dihalide to alkyne: HBr lost twice",
  "example": "1. Alcoholic KOH  2. excess NaNH2  3. H2O",
  "height": 2319,
  "steps": [
   [
    "1,2-Dibromoethane loses HBr",
    "KOH in ethanol gives some C2H5O⁻. It takes H as Br leaves from the next carbon, all in one step."
   ],
   [
    "Second loss needs a stronger base",
    "Bromoethene reacts slowly, so NaNH2 is used. The same kind of electron movement makes the second π bond."
   ],
   [
    "Extra NaNH2 removes the alkyne H",
    "The H on a terminal alkyne is weakly acidic, so more NaNH2 is needed."
   ],
   [
    "Water puts the H back",
    "Work-up turns the acetylide ion into ethyne."
   ],
   [
    "Product",
    "Ethyne. Two HBr units have been lost."
   ]
  ],
  "key": "Each loss of HBr adds one π bond.",
  "beyond": [
   "Excess NaNH2 can also carry out both eliminations under suitable conditions.",
   "A dihalide with both Br atoms on one carbon (gem) also gives an alkyne this way."
  ]
 },
 "zinc-dehalogenation": {
  "title": "Dihalide to alkene with zinc",
  "example": "1,2-Dibromoethane + Zn, heat",
  "height": 1440,
  "steps": [
   [
    "Zinc supplies two electrons",
    "Zn is oxidised at the metal surface."
   ],
   [
    "Both C–Br bonds break",
    "Zn supplies two electrons overall. Both C–Br bonds break and a C=C bond forms. This is a simplified net picture: no curved arrows are drawn because the surface steps are not fully settled."
   ],
   [
    "Net change",
    "Ethene and zinc bromide form."
   ]
  ],
  "key": "Zn loses two electrons, and the two Br atoms leave as Br⁻.",
  "beyond": [
   "A C–Zn intermediate on the metal surface is one possible pathway."
  ]
 },
 "alkene-h2so4": {
  "title": "Cold sulphuric acid and an alkene",
  "example": "Propene + cold, conc. H2SO4",
  "height": 1531,
  "steps": [
   [
    "The alkene takes a proton",
    "H goes to the CH2 end, which leaves the more stable secondary carbocation."
   ],
   [
    "Hydrogensulphate joins the cation",
    "An O lone pair makes the new C–O bond."
   ],
   [
    "Product",
    "Isopropyl hydrogen sulphate."
   ]
  ],
  "key": "H and OSO3H add across C=C, following Markovnikov’s rule.",
  "beyond": [
   "Warming the product with water replaces OSO3H by OH and gives propan-2-ol. With ethene the free primary cation is very unstable, so the addition is probably more concerted."
  ]
 },
 "cumene-alkylation": {
  "title": "Making cumene from propene",
  "example": "Benzene + propene, H3PO4 catalyst",
  "height": 2113,
  "steps": [
   [
    "Acid protonates propene",
    "The more stable secondary carbocation forms."
   ],
   [
    "The ring attacks the cation",
    "A ring π pair makes the new C–C bond."
   ],
   [
    "H⁺ is lost",
    "One resonance form is drawn; the + charge is shared by three ring carbons. The C–H pair restores the ring."
   ],
   [
    "Product: cumene",
    "Cumene is 2-phenylpropane (isopropylbenzene)."
   ]
  ],
  "key": "Propene plus acid is a source of the isopropyl cation.",
  "beyond": [
   "Cumene is made this way on a large scale because it is the starting material for phenol and propanone."
  ]
 },
 "friedel-rearrangement": {
  "title": "Friedel–Crafts with rearrangement",
  "example": "Benzene + 1-chloropropane, anhydrous AlCl3",
  "height": 2480,
  "steps": [
   [
    "AlCl3 binds chlorine",
    "This weakens the C–Cl bond."
   ],
   [
    "1,2-Hydride shift as C–Cl breaks",
    "H moves with its bond pair to the end carbon. A free primary cation is not formed."
   ],
   [
    "The ring attacks the secondary cation",
    "A ring π pair makes the new C–C bond."
   ],
   [
    "H⁺ is lost",
    "One resonance form is drawn. The Al–Cl pair takes H, which gives HCl and AlCl3 again. The C–H pair restores the ring."
   ],
   [
    "Main product: cumene",
    "2-Phenylpropane. Some propylbenzene also forms."
   ]
  ],
  "key": "The chain rearranges before it reaches the ring.",
  "beyond": [
   "Use acylation followed by reduction of C=O to attach a straight chain. The acylium ion does not rearrange."
  ]
 },
 "sulphonation": {
  "title": "Sulphonation of benzene",
  "example": "Benzene + oleum (SO3 in H2SO4), heat",
  "height": 2040,
  "steps": [
   [
    "The ring attacks SO3",
    "Sulphur is electron-poor because three oxygens pull on it. One S=O π pair moves to oxygen."
   ],
   [
    "H⁺ is lost",
    "One resonance form is drawn. HSO4⁻ takes H, and the C–H pair restores the ring."
   ],
   [
    "The sulphonate takes a proton",
    "Acid in the mixture gives the final product."
   ],
   [
    "Product: benzenesulphonic acid",
    "The ring H is replaced by SO3H."
   ]
  ],
  "key": "SO3 is the electrophile, and S joins the ring.",
  "beyond": [
   "Sulphonation is reversible. Heating with dilute aqueous acid can remove the SO3H group. HSO3⁺ is also drawn as the electrophile in many books."
  ]
 },
 "phenol-bromination": {
  "title": "Bromination of phenol",
  "example": "Phenol + Br2 in CS2, low temperature",
  "height": 1861,
  "steps": [
   [
    "The ring attacks bromine",
    "The O lone pair feeds the ring, so the para position becomes electron-rich. The Br–Br bond breaks."
   ],
   [
    "H⁺ is lost",
    "The C–H pair and the ring π electrons move back. The lone pair returns to O, and the ring is aromatic again."
   ],
   [
    "Product: 4-bromophenol",
    "2-Bromophenol also forms in smaller amount. Compare: bromine water gives 2,4,6-tribromophenol, a white solid (C6H5OH + 3 Br2 → C6H2Br3OH + 3 HBr)."
   ]
  ],
  "key": "OH pushes electrons into the ring, so no Lewis acid is needed.",
  "beyond": [
   "In water some phenol is present as phenoxide. It pushes electrons into the ring even more strongly, so three Br atoms go in."
  ]
 },
 "anisole-bromination": {
  "title": "Bromination of anisole",
  "example": "Anisole + Br2 in ethanoic acid",
  "height": 1758,
  "steps": [
   [
    "The ring attacks bromine",
    "The O lone pair feeds the ring, so the para position becomes electron-rich. The Br–Br bond breaks."
   ],
   [
    "H⁺ is lost",
    "The C–H pair and the ring π electrons move back. The lone pair returns to O, and the ring is aromatic again."
   ],
   [
    "Product: 4-bromoanisole",
    "The para product is the major one (about 90%). The ortho product also forms."
   ]
  ],
  "key": "OCH3 activates the ring, so no FeBr3 is needed.",
  "beyond": [
   "The ether O lone pair is shared with the ring. This stabilises attack at the ortho and para positions, not meta."
  ]
 },
 "acetanilide-bromination": {
  "title": "Bromination of acetanilide",
  "example": "Acetanilide + Br2 in ethanoic acid",
  "height": 1866,
  "steps": [
   [
    "The ring attacks bromine",
    "The N lone pair feeds the ring, so the para position becomes electron-rich. The Br–Br bond breaks. Ac is CH3CO."
   ],
   [
    "H⁺ is lost",
    "The C–H pair and the ring π electrons move back. The lone pair returns to N, and the ring is aromatic again."
   ],
   [
    "Product: 4-bromoacetanilide",
    "Hydrolysis then gives 4-bromoaniline. Compare: aniline itself with bromine water gives 2,4,6-tribromoaniline."
   ]
  ],
  "key": "The NHCOCH3 group is large and only moderately activating, so one Br goes in, mainly para.",
  "beyond": [
   "In the amide, C=O also pulls on the N lone pair, so less electron density reaches the ring than in aniline."
  ]
 },
 "azo-phenol": {
  "title": "Azo coupling with phenol",
  "example": "Benzenediazonium chloride + phenol, mild alkali",
  "height": 2113,
  "steps": [
   [
    "The ring attacks the end nitrogen",
    "Mild alkali turns some phenol into phenoxide, which attacks fastest. The para carbon bonds to N, and one N≡N π pair moves to N⁺."
   ],
   [
    "H⁺ is lost",
    "A base takes the ring H. The ring becomes aromatic again."
   ],
   [
    "The oxygen takes a proton",
    "This depends on the pH. The neutral dye is shown below."
   ],
   [
    "Product: an azo dye",
    "p-Hydroxyazobenzene, an orange dye."
   ]
  ],
  "key": "Phenoxide is the nucleophile, and the end N of the diazonium ion is attacked.",
  "beyond": [
   "Strong alkali must be avoided, because OH⁻ converts the diazonium ion into a form that does not couple."
  ]
 },
 "azo-aniline": {
  "title": "Azo coupling with aniline",
  "example": "Benzenediazonium chloride + aniline, weak acid",
  "height": 1899,
  "steps": [
   [
    "The ring attacks the end nitrogen",
    "The N lone pair of free aniline feeds the ring. The para carbon bonds to N, and one N≡N π pair moves to N⁺."
   ],
   [
    "H⁺ is lost",
    "A base takes the ring H. The ring becomes aromatic again."
   ],
   [
    "Product: an azo dye",
    "p-Aminoazobenzene, a yellow dye."
   ]
  ],
  "key": "Free aniline is the nucleophile, so the solution must be only weakly acidic.",
  "beyond": [
   "In strong acid, aniline becomes C6H5NH3⁺. It has no free lone pair to feed the ring, so coupling is very slow.",
   "Coupling at N can come first. In acid that diazoamino compound can change into the para dye. The direct ring attack shown is a simplified path."
  ]
 },
 "sandmeyer": {
  "title": "Sandmeyer reaction",
  "example": "Benzenediazonium chloride + CuCl / HCl",
  "height": 1848,
  "steps": [
   [
    "Copper(I) gives one electron",
    "Cu goes from +1 to +2. This radical sequence is a simplified model, and some details are still discussed."
   ],
   [
    "Nitrogen gas is lost",
    "Half-headed arrows move one electron each. The C–N bond splits evenly, and a very stable N2 molecule forms."
   ],
   [
    "The phenyl radical takes Cl",
    "It takes a chlorine atom from CuCl2. This gives back copper(I), so CuCl is a catalyst."
   ],
   [
    "Products",
    "Chlorobenzene. CuBr with HBr gives bromobenzene in the same way."
   ]
  ],
  "key": "Cu(I) starts it, N2 leaves, and Cu(II) hands over the halogen.",
  "beyond": [
   "CuCN gives benzonitrile. Copper powder with HCl or HBr (the Gattermann reaction) gives the same halides, usually in lower yield."
  ]
 },
 "cumene-process": {
  "title": "Cumene to phenol and propanone",
  "example": "Cumene: 1. O2 (air)  2. dilute acid",
  "height": 3633,
  "steps": [
   [
    "Air oxidises the benzylic C–H",
    "This is a radical chain reaction, summarised here."
   ],
   [
    "Acid protonates the end OH",
    "This prepares water as the leaving group."
   ],
   [
    "Phenyl moves to O as water leaves",
    "The C–C6H5 pair shifts to oxygen while the O–O bond breaks. An electron-poor oxygen is never set free."
   ],
   [
    "Oxygen shares the + charge",
    "These are two drawings of one cation. An O lone pair forms the C=O⁺ bond."
   ],
   [
    "Water adds to the cation",
    "Water attacks the carbon that carries the + charge."
   ],
   [
    "Phenol leaves",
    "A proton first moves from the added water to the O next to the ring. Then an OH lone pair forms C=O."
   ],
   [
    "Lose the last proton",
    "Acid is made again, so only a little is needed."
   ],
   [
    "Products",
    "Phenol, with propanone as a useful co-product."
   ]
  ],
  "key": "The phenyl group migrates from carbon to oxygen (Hock rearrangement).",
  "beyond": [
   "Phenyl moves more readily than methyl here, because the ring helps to share the + charge as it shifts."
  ]
 },
 "side-chain-chlorination": {
  "title": "Side-chain chlorination of toluene",
  "example": "Toluene + Cl2, light (no Lewis acid)",
  "height": 1697,
  "steps": [
   [
    "Initiation: light splits Cl–Cl",
    "Half-headed arrows move one electron each."
   ],
   [
    "Propagation 1: Cl• takes a benzylic H",
    "The CH3 hydrogen is lost, not a ring H, because the benzylic radical is stabilised by the ring."
   ],
   [
    "Propagation 2: the radical takes Cl",
    "A new Cl• forms and the chain goes on."
   ],
   [
    "Product",
    "Benzyl chloride (chloromethylbenzene)."
   ]
  ],
  "key": "Light: chlorine goes to the side chain. Lewis acid: chlorine goes to the ring.",
  "beyond": [
   "The chain ends when two radicals meet, for example 2 Cl• → Cl2.",
   "With more Cl2 the same steps repeat, giving C6H5CHCl2 (benzal chloride) and then C6H5CCl3."
  ]
 },
 "isocyanide-agcn": {
  "title": "Haloalkane to isocyanide",
  "example": "Bromoethane + AgCN (alcoholic)",
  "height": 1548,
  "steps": [
   [
    "Nitrogen attacks carbon",
    "Simplified textbook model. AgCN is mainly covalent, with silver on carbon. The free lone pair is on nitrogen, so N attacks and Br leaves."
   ],
   [
    "Bromide takes silver",
    "Simplified textbook model. The Ag–C pair stays on carbon."
   ],
   [
    "Net change",
    "Ethyl isocyanide. An ion with two attacking atoms, such as cyanide, is called ambident."
   ]
  ],
  "key": "With AgCN, attack through nitrogen favours the isocyanide, CH3CH2–N⁺≡C⁻. With KCN, attack through carbon favours the nitrile, CH3CH2–C≡N.",
  "beyond": [
   "Backside SN​2 attack inverts a chiral carbon. Ethyl bromide itself is not chiral.",
   "Tertiary halides tend to eliminate or ionise instead."
  ]
 },
 "nitroalkane-agno2": {
  "title": "Haloalkane to nitroalkane",
  "example": "Bromoethane + AgNO2",
  "height": 1828,
  "steps": [
   [
    "Nitrogen attacks carbon",
    "Simplified textbook model. AgNO2 is mainly covalent, with silver on oxygen. The lone pair on N attacks as Br leaves."
   ],
   [
    "Bromide takes silver",
    "The O–Ag pair stays on oxygen. This leaves the nitro group."
   ],
   [
    "Net change",
    "Nitroethane."
   ]
  ],
  "key": "Nitrite can react through N or O. In this textbook example, AgNO2 favours nitroethane (CH3CH2–NO2), while KNO2 favours ethyl nitrite (CH3CH2–O–N=O). Both products can form.",
  "beyond": [
   "The nitro group has two equal N–O bonds. N is +, and each O carries part of the −.",
   "Backside SN​2 attack inverts a chiral carbon. Ethyl bromide itself is not chiral.",
   "Tertiary halides tend to eliminate or ionise instead."
  ]
 },
 "alkyl-nitrite": {
  "title": "Haloalkane to alkyl nitrite",
  "example": "Bromoethane + KNO2",
  "height": 1153,
  "steps": [
   [
    "Oxygen attacks carbon",
    "KNO2 is ionic, so the nitrite ion is free. Its negative oxygen attacks as Br leaves."
   ],
   [
    "Net change",
    "Ethyl nitrite."
   ]
  ],
  "key": "Nitrite can react through N or O. In this textbook example, KNO2 favours ethyl nitrite (CH3CH2–O–N=O), while AgNO2 favours nitroethane (CH3CH2–NO2). Both products can form.",
  "beyond": [
   "Backside SN​2 attack inverts a chiral carbon. Ethyl bromide itself is not chiral.",
   "Tertiary halides tend to eliminate or ionise instead."
  ]
 },
 "carboxylate-alkylation": {
  "title": "Ester from a silver carboxylate",
  "example": "Bromoethane + CH3COOAg",
  "height": 1083,
  "steps": [
   [
    "Carboxylate attacks carbon",
    "The negative oxygen attacks from the back as Br leaves. Ag⁺ helps by taking up the bromide."
   ],
   [
    "Net change",
    "Ethyl ethanoate. Solid AgBr separates."
   ]
  ],
  "key": "Here the acid part is the nucleophile and the alkyl halide is attacked.",
  "beyond": [
   "Backside SN​2 attack inverts a chiral carbon. Ethyl bromide itself is not chiral.",
   "Tertiary halides tend to eliminate or ionise instead."
  ]
 },
 "hydride-substitution": {
  "title": "Haloalkane to alkane with LiAlH4",
  "example": "Bromoethane + LiAlH4, dry ether",
  "height": 1190,
  "steps": [
   [
    "Hydride attacks carbon",
    "The Al–H pair forms the new C–H bond from the back, and Br leaves."
   ],
   [
    "Net change",
    "Ethane. All four hydrides can be used."
   ]
  ],
  "key": "Halogen is replaced by hydrogen, with the carbon chain unchanged.",
  "beyond": [
   "The aluminium species change as hydrides are used up. The net line shows the simplest count.",
   "Backside SN​2 attack inverts a chiral carbon. Ethyl bromide itself is not chiral.",
   "Primary halides work best. Tertiary halides mostly eliminate."
  ]
 },
 "thiol-hs": {
  "title": "Haloalkane to thiol",
  "example": "Bromoethane + NaSH",
  "height": 1114,
  "steps": [
   [
    "HS⁻ attacks carbon",
    "Sulphur is a strong nucleophile. It attacks from the back as Br leaves."
   ],
   [
    "Net change",
    "Ethanethiol."
   ]
  ],
  "key": "One SN​2 step makes the C–S bond.",
  "beyond": [
   "Backside SN​2 attack inverts a chiral carbon. Ethyl bromide itself is not chiral.",
   "The thiol can lose H⁺ and react with a second halide to give a sulphide. Excess NaSH reduces this."
  ]
 },
 "water-nucleophile": {
  "title": "Water as the nucleophile",
  "example": "Bromoethane + H2O",
  "height": 1542,
  "steps": [
   [
    "Water attacks carbon",
    "A neutral nucleophile attacks from the back. This is slower than with OH⁻, a stronger nucleophile."
   ],
   [
    "The oxonium ion loses H⁺",
    "Another water molecule takes the proton. The O–H pair stays on oxygen."
   ],
   [
    "Net change",
    "Ethanol. In water the HBr is present as H3O⁺ and Br⁻."
   ]
  ],
  "key": "Neutral nucleophile: attack first, then lose a proton.",
  "beyond": [
   "Backside SN​2 attack inverts a chiral carbon. Ethyl bromide itself is not chiral.",
   "Tertiary halides react with water by SN​1, through a carbocation."
  ]
 },
 "secondary-amine": {
  "title": "Primary to secondary amine",
  "example": "Methylamine + bromoethane, then NaOH",
  "height": 1627,
  "steps": [
   [
    "The amine attacks carbon",
    "The N lone pair attacks from the back as Br leaves."
   ],
   [
    "Base frees the amine",
    "OH⁻ takes H⁺ from the ammonium ion. The N–H pair stays on N."
   ],
   [
    "Net change",
    "N-Methylethanamine."
   ]
  ],
  "key": "Each alkylation replaces one N–H by N–C.",
  "beyond": [
   "The product still has a lone pair, so it can react again. A mixture is common unless the amine is in excess.",
   "Backside SN​2 attack inverts a chiral carbon. Ethyl bromide itself is not chiral."
  ]
 },
 "tertiary-amine": {
  "title": "Secondary to tertiary amine",
  "example": "Dimethylamine + bromoethane, then NaOH",
  "height": 1628,
  "steps": [
   [
    "The amine attacks carbon",
    "The N lone pair attacks from the back as Br leaves."
   ],
   [
    "Base frees the amine",
    "The last N–H proton is removed."
   ],
   [
    "Net change",
    "N,N-Dimethylethanamine."
   ]
  ],
  "key": "A secondary amine has one N–H, so it can give a tertiary amine.",
  "beyond": [
   "A tertiary amine can react once more to give a quaternary ammonium salt. That salt has no N–H, so base cannot free an amine by removing H⁺.",
   "Backside SN​2 attack inverts a chiral carbon. Ethyl bromide itself is not chiral."
  ]
 },
 "benzylic-hydrolysis": {
  "title": "Benzyl chloride to benzyl alcohol",
  "example": "C6H5CH2Cl + aqueous KOH",
  "height": 1218,
  "steps": [
   [
    "Hydroxide attacks the CH2",
    "OH⁻ attacks from the back as Cl leaves. The ring speeds this up by stabilising the transition state."
   ],
   [
    "Net change",
    "Benzyl alcohol. Compare: chlorobenzene, with Cl on the ring, does not react under these mild conditions. Benzylic halides can also react by SN​1, because the ring shares the + charge."
   ]
  ],
  "key": "Cl on the side chain is easy to replace. Cl on the ring is not.",
  "beyond": [
   "Weak nucleophiles and polar protic solvents favour the SN​1 path.",
   "A chiral carbon is inverted by SN​2 and largely racemised by SN​1."
  ]
 },
 "iodide-from-alcohol": {
  "title": "Alcohol to alkyl iodide",
  "example": "Ethanol + NaI, 95% H3PO4, heat",
  "height": 1502,
  "steps": [
   [
    "Acid protonates OH",
    "OH⁻ is a poor leaving group. After protonation it can leave as water."
   ],
   [
    "Iodide attacks carbon",
    "I⁻ attacks from the back as water leaves."
   ],
   [
    "Net change",
    "Iodoethane. Conc. H2SO4 is avoided because it oxidises iodide to I2."
   ]
  ],
  "key": "Acid makes the leaving group, then iodide substitutes.",
  "beyond": [
   "Primary alcohols follow SN​2 as drawn, which inverts a chiral carbon. Tertiary alcohols react through a carbocation."
  ]
 },
 "diazonium-hydrolysis": {
  "title": "Diazonium salt to phenol",
  "example": "Benzenediazonium chloride + warm water",
  "height": 1775,
  "steps": [
   [
    "Nitrogen gas leaves",
    "The C–N pair leaves with N2. Loss of this very stable molecule drives the step."
   ],
   [
    "Water attacks the phenyl cation",
    "The + charge sits in the plane of the ring and is not shared with the π electrons, so this cation is very reactive."
   ],
   [
    "The proton is lost",
    "Water takes H⁺ and the O–H pair stays on oxygen."
   ],
   [
    "Net change",
    "Phenol. This is why diazonium solutions are kept at 273–278 K and used at once."
   ]
  ],
  "key": "N2 is an excellent leaving group.",
  "beyond": [
   "The free phenyl cation is the usual textbook picture. It is far less stable than a benzyl cation."
  ]
 },
 "balz-schiemann": {
  "title": "Balz–Schiemann reaction",
  "example": "Benzenediazonium chloride: 1. HBF4  2. heat",
  "height": 1634,
  "steps": [
   [
    "The fluoroborate salt separates",
    "This diazonium salt is a solid and can be filtered off and dried."
   ],
   [
    "Heat drives out N2",
    "The C–N pair leaves with nitrogen."
   ],
   [
    "BF4⁻ gives a fluoride",
    "A B–F pair makes the new C–F bond."
   ],
   [
    "Net change",
    "Fluorobenzene. This is a common way to put one F on the ring."
   ]
  ],
  "key": "The fluorine comes from BF4⁻.",
  "beyond": [
   "The free phenyl cation is a simplification. In the solid, F may be passed on as N2 leaves."
  ]
 },
 "deamination-h3po2": {
  "title": "Removing NH2 through a diazonium salt",
  "example": "Benzenediazonium chloride + H3PO2 / H2O",
  "height": 1831,
  "steps": [
   [
    "An electron starts the chain",
    "A reducing agent, such as a trace of Cu⁺, gives the first electron. The radical formed loses N2. This radical sequence is a simplified model."
   ],
   [
    "The phenyl radical takes H",
    "H comes from a P–H bond. Half-headed arrows move one electron each."
   ],
   [
    "The chain goes on",
    "The phosphorus radical gives an electron to the next diazonium ion. Water then turns it into H3PO3."
   ],
   [
    "Net change",
    "Benzene. H3PO2 is oxidised to H3PO3. Compare: warm ethanol also replaces N2 by H and is oxidised to ethanal."
   ]
  ],
  "key": "H replaces N2, so an NH2 group can be used to direct and then be removed.",
  "beyond": [
   "Only a little initiator is needed, because each cycle makes a new phenyl radical."
  ]
 },
 "aliphatic-deamination": {
  "title": "Aliphatic amine to alcohol",
  "example": "Benzylamine + NaNO2 / HCl",
  "height": 2208,
  "steps": [
   [
    "A diazonium ion forms",
    "The steps are those of diazotisation."
   ],
   [
    "Nitrogen leaves at once",
    "An alkyl diazonium ion has no ring conjugation to stabilise it, so it loses N2 even in the cold."
   ],
   [
    "Water attacks the cation",
    "The benzylic + charge is shared with the ring."
   ],
   [
    "The proton is lost",
    "Water takes H⁺ and the O–H pair stays on oxygen."
   ],
   [
    "Net change",
    "Benzyl alcohol. The N2 given off can be measured to estimate amines."
   ]
  ],
  "key": "An aliphatic diazonium ion gives N2 straight away. An aromatic one survives in the cold.",
  "beyond": [
   "With simple primary amines such as propylamine a free primary cation is unlikely. Water can attack as N2 leaves, and mixtures with alkenes and rearranged alcohols are common."
  ]
 },
 "hinsberg-primary": {
  "title": "Hinsberg test: primary amine",
  "example": "Ethylamine + C6H5SO2Cl, aqueous KOH",
  "height": 2388,
  "steps": [
   [
    "Nitrogen attacks sulphur",
    "The N lone pair bonds to S and Cl leaves. This is drawn as one step for simplicity."
   ],
   [
    "Base removes the first N–H",
    "This gives the sulphonamide."
   ],
   [
    "Base removes the second N–H",
    "The SO2 group shares the negative charge, so this N–H is acidic. The salt dissolves in alkali."
   ],
   [
    "Net change",
    "A clear solution. On adding acid the sulphonamide separates. p-Toluenesulphonyl chloride behaves in the same way."
   ],
   [
    "Compare the three amines",
    "Primary: the sulphonamide dissolves in alkali, and it separates on adding acid. Secondary: the sulphonamide does not dissolve in alkali and remains insoluble in acid. Tertiary: no sulphonamide forms, and the amine dissolves in dilute acid as an ammonium salt."
   ]
  ],
  "key": "Primary amine: the product still has an acidic N–H, so it dissolves in alkali.",
  "beyond": [
   "The attack on S may go through a short-lived five-bonded intermediate, not shown."
  ]
 },
 "hinsberg-secondary": {
  "title": "Hinsberg test: secondary amine",
  "example": "Diethylamine + C6H5SO2Cl, aqueous KOH",
  "height": 1940,
  "steps": [
   [
    "Nitrogen attacks sulphur",
    "The N lone pair bonds to S and Cl leaves. This is drawn as one step for simplicity."
   ],
   [
    "Base removes the only N–H",
    "No N–H is left after this."
   ],
   [
    "Net change",
    "The sulphonamide does not dissolve in alkali."
   ],
   [
    "Compare the three amines",
    "Primary: the sulphonamide dissolves in alkali, and it separates on adding acid. Secondary: the sulphonamide does not dissolve in alkali and remains insoluble in acid. Tertiary: no sulphonamide forms, and the amine dissolves in dilute acid as an ammonium salt."
   ]
  ],
  "key": "Secondary amine: no N–H remains, so the product stays insoluble in alkali.",
  "beyond": [
   "A tertiary amine can attack S, but it cannot lose H⁺. Water in the alkali then breaks the salt up and the amine is recovered."
  ]
 },
 "tertiary-amide": {
  "title": "Secondary amine to amide",
  "example": "Dimethylamine + CH3COCl, pyridine",
  "height": 2005,
  "steps": [
   [
    "Nitrogen attacks C=O",
    "The C=O π pair moves to oxygen."
   ],
   [
    "Chloride leaves",
    "C=O reforms."
   ],
   [
    "Pyridine takes the N–H proton",
    "The N–H pair stays on nitrogen."
   ],
   [
    "Net change",
    "N,N-Dimethylethanamide."
   ]
  ],
  "key": "The amine must have an N–H to lose, so a tertiary amine gives no amide.",
  "beyond": [
   "Without pyridine, half of the amine is used up as its hydrochloride salt."
  ]
 },
 "amide-from-acid": {
  "title": "Acid to amide with ammonia",
  "example": "Ethanoic acid + NH3, then heat",
  "height": 3062,
  "steps": [
   [
    "A salt forms first",
    "Proton transfer is fast. On strong heating a little free acid and NH3 are present again."
   ],
   [
    "Ammonia attacks C=O",
    "The C=O π pair moves to oxygen."
   ],
   [
    "The adduct just after attack",
    "Nitrogen now has four bonds and a + charge. Oxygen has gained the π pair and a − charge."
   ],
   [
    "Proton transfers",
    "One proton moves from N to O⁻. An NH4⁺ ion from the salt lends one more, so that water can leave. It is returned at the end."
   ],
   [
    "Water leaves",
    "An OH lone pair reforms C=O."
   ],
   [
    "The last proton is lost",
    "A base such as NH3 takes it."
   ],
   [
    "Net change",
    "Ethanamide. Heating drives off the water."
   ]
  ],
  "key": "NH3 does not attack the carboxylate salt. Heating gives back some free acid, which reacts, and drives off water.",
  "beyond": [
   "The proton-transfer order is simplified. Acid chlorides give amides much faster, without heating."
  ]
 },
 "phthalic-anhydride": {
  "title": "Phthalic acid to its anhydride",
  "example": "Benzene-1,2-dicarboxylic acid, heat",
  "height": 2005,
  "steps": [
   [
    "One OH attacks the next C=O",
    "The two COOH groups are side by side, so the attack closes a five-membered ring."
   ],
   [
    "Water leaves",
    "A proton borrowed from another COOH group turns one OH into OH2⁺. It is returned at the end. A lone pair on the other OH reforms C=O."
   ],
   [
    "Product: phthalic anhydride",
    "The last O–H proton is lost. Net change: C6H4(COOH)2 → C6H4(CO)2O + H2O."
   ]
  ],
  "key": "Two COOH groups on neighbouring carbons can lose water to close a ring.",
  "beyond": [
   "The 1,4-isomer (terephthalic acid) cannot do this, because its COOH groups are too far apart."
  ]
 },
 "iodination": {
  "title": "Iodination of benzene",
  "example": "Benzene + I2 with HNO3 (or HIO4)",
  "height": 2099,
  "steps": [
   [
    "The oxidant makes an active iodine",
    "I2 alone is too weak an electrophile. It is written as I⁺ here, though it stays bound to the oxidant in solution."
   ],
   [
    "The ring attacks iodine",
    "A ring π pair makes the C–I bond."
   ],
   [
    "H⁺ is lost",
    "One resonance form is drawn. The C–H pair restores the ring."
   ],
   [
    "Product: iodobenzene",
    "Net change, with [O] for the oxidant: 2 C6H6 + I2 + [O] → 2 C6H5I + H2O. Compare: fluorine reacts too violently for this method."
   ]
  ],
  "key": "The oxidant also removes HI, which would otherwise reverse the reaction.",
  "beyond": [
   "With HNO3 some nitration can also occur, so other oxidants are often preferred."
  ]
 },
 "chlorobenzene-substitution": {
  "title": "Chlorination of chlorobenzene",
  "example": "Chlorobenzene + Cl2, anhydrous FeCl3",
  "height": 1828,
  "steps": [
   [
    "The ring attacks chlorine",
    "FeCl3 has made Cl2 more electrophilic. The ring Cl shares a lone pair, which helps attack at the para carbon."
   ],
   [
    "H⁺ is lost",
    "The Fe–Cl pair takes H, which gives HCl and FeCl3 again. The lone pair returns to Cl and the ring is aromatic."
   ],
   [
    "Main product: 1,4-dichlorobenzene",
    "Some 1,2-dichlorobenzene also forms. Net change: C6H5Cl + Cl2 → C6H4Cl2 + HCl. Compare: nitration and sulphonation also give mainly the para product."
   ]
  ],
  "key": "Cl slows the ring down by pulling on σ electrons, but its lone pair still directs to ortho and para.",
  "beyond": [
   "The para product is favoured over ortho because the two groups are further apart."
  ]
 },
 "gattermann-koch": {
  "title": "Gattermann–Koch reaction",
  "example": "Benzene + CO + HCl, anhydrous AlCl3 / CuCl",
  "height": 2144,
  "steps": [
   [
    "A formyl cation forms",
    "HCO⁺ is a simplified picture of the formylating electrophile that CO, HCl and AlCl3 supply together. CuCl helps by holding CO."
   ],
   [
    "The ring attacks carbon",
    "A ring π pair makes the C–C bond, and one C≡O π pair moves to oxygen."
   ],
   [
    "H⁺ is lost",
    "One resonance form is drawn. The Al–Cl pair takes H, which gives HCl and AlCl3 again."
   ],
   [
    "Product: benzaldehyde",
    "Net change: C6H6 + CO → C6H5CHO. HCl and AlCl3 are used and formed again."
   ]
  ],
  "key": "CO and HCl act together in place of HCOCl, which is too unstable to keep.",
  "beyond": [
   "Rings with strongly electron-withdrawing groups do not react."
  ]
 },
 "acylation-anhydride": {
  "title": "Friedel–Crafts acylation with an anhydride",
  "example": "1. Benzene + (CH3CO)2O, anhydrous AlCl3  2. H2O",
  "height": 2268,
  "steps": [
   [
    "AlCl3 frees the acylium ion",
    "The Lewis acid takes the ethanoate part."
   ],
   [
    "The ring attacks carbon",
    "A ring π pair makes the C–C bond, and one C≡O π pair moves to oxygen."
   ],
   [
    "H⁺ is lost",
    "B⁻ is the ethanoate held on aluminium. The C–H pair restores the ring."
   ],
   [
    "Product: acetophenone",
    "Net change: C6H6 + (CH3CO)2O → C6H5COCH3 + CH3COOH."
   ]
  ],
  "key": "The ring bonds to the acyl carbon, and only half of the anhydride is used.",
  "beyond": [
   "The ketone and the acid both bind AlCl3, so more than one mole is needed. Water at the end sets the ketone free.",
   "The new C=O group deactivates the ring, so only one acyl group goes on.",
   "The acylium ion does not rearrange."
  ]
 },
 "aniline-tribromination": {
  "title": "Aniline with bromine water",
  "example": "Aniline + 3 Br2, water, room temperature",
  "height": 2149,
  "steps": [
   [
    "The ring attacks bromine",
    "The N lone pair feeds the ring strongly, so no Lewis acid is needed. Attack at the para carbon is drawn."
   ],
   [
    "H⁺ is lost",
    "Water takes the ring H. The lone pair returns to N and the ring is aromatic again."
   ],
   [
    "Both ortho carbons react too",
    "NH2 still activates the ring, so the same two steps happen twice more."
   ],
   [
    "Product: 2,4,6-tribromoaniline",
    "A white solid. Net change: C6H5NH2 + 3 Br2 → C6H2Br3NH2 + 3 HBr. Compare: to stop at one Br, protect NH2 as NHCOCH3 first, then hydrolyse."
   ]
  ],
  "key": "NH2 activates the ring so strongly that all ortho and para H atoms are replaced.",
  "beyond": [
   "After the first Br goes in, the ring is still far more reactive than benzene."
  ]
 },
 "benzal-chloride-hydrolysis": {
  "title": "Benzal chloride to benzaldehyde",
  "example": "C6H5CHCl2 + H2O, heat",
  "height": 2591,
  "steps": [
   [
    "Chloride leaves",
    "The ring and the second Cl both help to share the + charge."
   ],
   [
    "Water attacks the cation",
    "An O lone pair makes the C–O bond."
   ],
   [
    "A proton is lost",
    "This gives a carbon that carries both OH and Cl. It is not stable."
   ],
   [
    "The second chloride leaves",
    "An OH lone pair forms C=O as the C–Cl pair leaves."
   ],
   [
    "The last proton is lost",
    "Water takes it from oxygen."
   ],
   [
    "Net change",
    "Benzaldehyde. This is a commercial method."
   ]
  ],
  "key": "Two Cl atoms on one carbon become one C=O.",
  "beyond": [
   "In the same way C6H5CCl3 gives benzoic acid."
  ]
 },
 "ketal-hydrolysis": {
  "title": "Taking off a ketal",
  "example": "Cyclic ketal of propanone + dilute acid",
  "height": 2782,
  "steps": [
   [
    "Acid protonates one oxygen",
    "This turns the C–O bond into one that can break."
   ],
   [
    "The ring opens",
    "The other O pushes in a lone pair as the C–O bond breaks."
   ],
   [
    "Water attacks C=O⁺",
    "The π pair moves back to oxygen."
   ],
   [
    "The glycol leaves",
    "Protons first move from the added water to the other oxygen. An OH lone pair then forms C=O."
   ],
   [
    "The last proton is lost",
    "The acid is made again."
   ],
   [
    "Net change",
    "Propanone and ethane-1,2-diol."
   ]
  ],
  "key": "Every step is reversible, and excess water pushes the balance towards the ketone.",
  "beyond": [
   "Ketals are stable to base, so they can protect a C=O group during a Grignard or LiAlH4 step."
  ]
 },
 "ammonia-imine": {
  "title": "Ammonia with an aldehyde",
  "example": "Ethanal + NH3, mild acid",
  "height": 2254,
  "steps": [
   [
    "Ammonia attacks C=O",
    "The N lone pair bonds to carbon and the π pair moves to oxygen."
   ],
   [
    "Proton transfers",
    "Solvent moves H from N to O. Acid then turns OH into a leaving group."
   ],
   [
    "Water leaves as C=N forms",
    "The N lone pair makes the π bond."
   ],
   [
    "The last proton is lost",
    "A base takes H⁺ from nitrogen."
   ],
   [
    "Net change",
    "Ethanimine."
   ]
  ],
  "key": "The same path as for other amines: add, move protons, lose water.",
  "beyond": [
   "Imines with an N–H are usually not stable and react further. Methanal with ammonia, for example, gives hexamethylenetetramine."
  ]
 },
 "aldehyde-oxidation": {
  "title": "Aldehyde to carboxylic acid",
  "example": "Ethanal + acidified K2Cr2O7",
  "height": 1868,
  "steps": [
   [
    "Water adds to the aldehyde",
    "Some of the aldehyde is present as its hydrate, with two OH groups on one carbon."
   ],
   [
    "A chromate ester forms",
    "In acid, dichromate gives chromic acid. One OH of the hydrate bonds to Cr. These steps are summarised."
   ],
   [
    "Water removes the C–H proton",
    "The C–H pair forms C=O, and the O–Cr pair moves to chromium."
   ],
   [
    "Products",
    "Ethanoic acid. Cr goes from +6 to +4 here, and later steps give green Cr3+."
   ]
  ],
  "key": "The hydrate has an O–H and a C–H on the same carbon, so it is oxidised like an alcohol.",
  "beyond": [
   "This is why PCC in dry CH2Cl2 stops at the aldehyde: with no water there is no hydrate."
  ]
 },
 "acid-neutralisation": {
  "title": "Carboxylic acid with a base",
  "example": "Ethanoic acid + NaOH",
  "height": 1526,
  "steps": [
   [
    "Base takes the O–H proton",
    "The O–H pair stays on oxygen."
   ],
   [
    "Two oxygens share the charge",
    "These are two drawings of one ion. Its two C–O bonds are equal."
   ],
   [
    "Net change",
    "Sodium ethanoate. Adding HCl frees the acid again. Compare: NaHCO3 also works and gives off CO2, which most phenols cannot do."
   ]
  ],
  "key": "The acid gives up H⁺ because the carboxylate ion is stabilised by resonance.",
  "beyond": [
   "In a phenoxide ion the charge is shared mostly with carbon atoms, not a second oxygen, so phenol is a weaker acid."
  ]
 },
 "peptide-bond": {
  "title": "Making a peptide bond",
  "example": "Two glycine molecules (simplified)",
  "height": 2482,
  "steps": [
   [
    "Read this first",
    "This diagram tracks the bonds that change overall. Mixing two glycine molecules in water does not readily form a peptide. Cells and laboratory syntheses normally activate the carboxyl group first."
   ],
   [
    "N attacks the C=O of the next acid",
    "Formal condensation only. The free NH2 form is needed."
   ],
   [
    "Proton transfers",
    "Formal condensation only. One proton moves from N to O⁻. Another COOH group lends one more, so that water can leave. It is returned at the end."
   ],
   [
    "Water leaves",
    "Formal condensation only. An OH lone pair reforms C=O."
   ],
   [
    "Net change",
    "Glycylglycine, a dipeptide. The CO–NH link is the peptide bond."
   ]
  ],
  "key": "A peptide bond is an amide bond between two amino acids.",
  "beyond": [
   "Two different amino acids can join in either order, so AB and BA are different dipeptides. Protecting groups control the order in the laboratory."
  ]
 },
 "peptide-hydrolysis": {
  "title": "Breaking a peptide bond",
  "example": "Peptide + aqueous acid, heat",
  "height": 2623,
  "steps": [
   [
    "Acid protonates C=O",
    "R and R′ are the two ends of the peptide."
   ],
   [
    "Water attacks the carbon",
    "The π pair moves to the protonated oxygen."
   ],
   [
    "A proton moves to nitrogen",
    "The nitrogen can then leave as a neutral amine. This is summarised."
   ],
   [
    "The amine leaves",
    "An OH lone pair reforms C=O."
   ],
   [
    "The amine is protonated",
    "It can no longer attack, so the reaction does not reverse."
   ],
   [
    "Net change",
    "Full hydrolysis gives the free amino acids, protonated in acid."
   ]
  ],
  "key": "This is amide hydrolysis, repeated at every peptide bond.",
  "beyond": [
   "Enzymes break chosen peptide bonds at body temperature by a different path."
  ]
 },
 "zwitterion": {
  "title": "Amino acid to zwitterion",
  "example": "Glycine in water",
  "height": 1468,
  "steps": [
   [
    "The COOH group gives up H⁺",
    "Water takes the proton."
   ],
   [
    "The NH2 group takes H⁺",
    "The N lone pair picks up a proton from H3O⁺."
   ],
   [
    "Net change",
    "The zwitterion is the main form near neutral pH. Its two formal charges give zero net charge. In strong acid the ion is ⁺H3NCH2COOH, and in strong alkali H2NCH2COO⁻."
   ]
  ],
  "key": "An acid group and a basic group in one molecule neutralise each other.",
  "beyond": [
   "At the isoelectric pH the amino acid does not move in an electric field."
  ]
 },
 "glycoside-hydrolysis": {
  "title": "Splitting a disaccharide",
  "example": "Glycosidic bond + dilute acid",
  "height": 2494,
  "steps": [
   [
    "Acid protonates the linking oxygen",
    "Only the first carbon of one sugar ring is drawn. OR is the other sugar."
   ],
   [
    "The second sugar leaves",
    "The ring oxygen pushes in a lone pair as the C–O bond breaks."
   ],
   [
    "Water attacks the cation",
    "The π pair moves back to the ring oxygen."
   ],
   [
    "A proton is lost",
    "This gives the free sugar with an OH on that carbon. The acid is made again."
   ],
   [
    "Example: sucrose",
    "Glucose and fructose. Maltose gives two glucose. Lactose gives glucose and galactose."
   ]
  ],
  "key": "A glycosidic bond is an acetal type of bond, so dilute acid and water break it.",
  "beyond": [
   "Water can add from either side, so both α and β forms of the sugar result.",
   "Enzymes such as invertase and lactase do the same job without strong acid."
  ]
 },
 "calcium-carbide": {
  "title": "Ethyne from calcium carbide",
  "example": "CaC2 + H2O",
  "height": 1295,
  "steps": [
   [
    "The carbide ion takes a proton",
    "CaC2 contains Ca2+ and the ion ⁻C≡C⁻, which is a strong base."
   ],
   [
    "The second carbon does the same",
    "Another water molecule gives H⁺."
   ],
   [
    "Net change",
    "Ethyne gas."
   ]
  ],
  "key": "Water is a stronger acid than ethyne, so the carbide ion takes its protons.",
  "beyond": [
   "The smell of ethyne made this way comes from impurities such as phosphine."
  ]
 },
 "ethene-polymerisation": {
  "title": "Ethene to polythene",
  "example": "Ethene + a trace of peroxide, heat, pressure",
  "height": 2123,
  "steps": [
   [
    "Initiation: the peroxide splits",
    "Heat breaks the weak O–O bond evenly. Half-headed arrows move one electron each."
   ],
   [
    "Initiation: RO• adds to ethene",
    "One electron from RO• and one from the π bond make the new O–C bond."
   ],
   [
    "Propagation: the chain grows",
    "The new radical adds to another ethene. This repeats many times."
   ],
   [
    "Termination: two chains meet",
    "Two radicals join and the growth stops."
   ],
   [
    "Net change",
    "Polythene. Each C=C becomes a C–C single bond in the chain."
   ]
  ],
  "key": "Each new σ bond is stronger than the π bond it replaces, so the chain keeps growing.",
  "beyond": [
   "High pressure and radicals give branched, low-density polythene. Ziegler–Natta catalysts work by a different path and give the straighter, high-density form."
  ]
 },
 "benzene-chlorine-light": {
  "title": "Chlorine adds to benzene in light",
  "example": "Benzene + 3 Cl2, ultraviolet light",
  "height": 2193,
  "steps": [
   [
    "Initiation: light splits Cl–Cl",
    "The two electrons of the bond go one to each Cl."
   ],
   [
    "Propagation 1: Cl• adds to the ring",
    "One π electron joins the Cl electron in the new bond. The other stays on the next carbon."
   ],
   [
    "Propagation 2: the radical takes Cl",
    "A new Cl• forms, and the chain goes on."
   ],
   [
    "The other two C=C bonds add Cl2",
    "They react in the same way."
   ],
   [
    "Net change",
    "1,2,3,4,5,6-Hexachlorocyclohexane (BHC). Its gamma isomer is the insecticide gammaxane (lindane)."
   ]
  ],
  "key": "Light gives addition by radicals. FeCl3 in the dark gives substitution.",
  "beyond": [
   "Several stereoisomers form. The use of the gamma isomer is now widely banned."
  ]
 },
 "ethyl-hydrogensulphate": {
  "title": "Ethyl hydrogen sulphate to ethanol",
  "example": "C2H5OSO3H + H2O, heat",
  "height": 1991,
  "steps": [
   [
    "Acid protonates the bridging oxygen",
    "In water the ester is mostly present as its ion. The O that joins C to S takes up H⁺."
   ],
   [
    "The S–O bond breaks",
    "The S–O pair stays on the ethanol oxygen. The C–O bond is not touched."
   ],
   [
    "Water takes up SO3",
    "This gives back the sulphuric acid."
   ],
   [
    "Net change",
    "Ethanol. The sulphuric acid used in the first stage is formed again."
   ]
  ],
  "key": "The oxygen in ethanol is the one already bonded to the ethyl group. With the first stage, H2SO4 has added water across C=C.",
  "beyond": [
   "Labelling with oxygen-18 showed that the S–O bond breaks in acid. In alkali the C–O bond breaks instead. Free SO3 is a simplification, since water takes it up at once."
  ]
 },
 "kolbe-electrolysis": {
  "title": "Kolbe electrolysis",
  "example": "Aqueous sodium ethanoate, electric current",
  "height": 2220,
  "steps": [
   [
    "Anode: the ion loses an electron",
    "Oxidation gives a carboxyl radical."
   ],
   [
    "CO2 breaks away",
    "The C–C bond splits evenly. Half-headed arrows move one electron each."
   ],
   [
    "Two methyl radicals join",
    "Each gives one electron to the new C–C bond."
   ],
   [
    "Cathode: water is reduced",
    "Water is reduced here, not Na⁺. This gives H2 and OH⁻, so the solution near the cathode becomes more alkaline."
   ],
   [
    "Net change",
    "Ethane. Methane cannot be made this way, because two R groups join."
   ]
  ],
  "key": "When two identical alkyl radicals couple, the alkane is symmetrical and has an even number of carbon atoms.",
  "beyond": [
   "With mixed salts, unlike radicals can also couple. Ethanoate and propanoate can give ethane, propane and butane. Propane has an odd number of carbons."
  ]
 },
 "phenol-acylation": {
  "title": "Phenol to an ester",
  "example": "Phenol + CH3COCl, pyridine",
  "height": 2051,
  "steps": [
   [
    "The phenol oxygen attacks C=O",
    "The C=O π pair moves to oxygen."
   ],
   [
    "Chloride leaves",
    "C=O reforms."
   ],
   [
    "Pyridine takes the proton",
    "The O–H pair stays on oxygen."
   ],
   [
    "Net change",
    "Phenyl ethanoate. Pyridine takes up the HCl, which moves the reaction forward. An acid anhydride also works."
   ]
  ],
  "key": "The O–H bond breaks, and the C–O bond of phenol stays.",
  "beyond": [
   "Phenol is a weaker nucleophile than an alcohol, because its O lone pair is shared with the ring. Phenoxide reacts faster."
  ]
 },
 "alkoxide-sodium": {
  "title": "Alcohol to alkoxide with sodium",
  "example": "Ethanol + Na",
  "height": 1442,
  "steps": [
   [
    "Sodium gives an electron",
    "Na becomes Na⁺. The O–H pair stays on oxygen and H takes the electron from sodium. This happens at the metal surface and is simplified."
   ],
   [
    "Two H atoms join",
    "Each gives one electron to the new H–H bond, and H2 bubbles off."
   ],
   [
    "Net change",
    "Sodium ethoxide. Potassium reacts in the same way."
   ]
  ],
  "key": "The O–H bond breaks, not the C–O bond, so the alcohol acts as an acid.",
  "beyond": [
   "Reactivity falls from primary to secondary to tertiary alcohols, because alkyl groups make the alkoxide less stable in solution."
  ]
 },
 "grignard-formation": {
  "title": "Making a Grignard reagent",
  "example": "Bromoethane + Mg, dry ether",
  "height": 1513,
  "steps": [
   [
    "Magnesium breaks the C–Br bond",
    "Half-headed arrows move one electron each. This happens at the metal surface, so the drawing is a simplified model."
   ],
   [
    "The two radicals join",
    "Each gives one electron to the new C–Mg bond."
   ],
   [
    "Net change",
    "Ethylmagnesium bromide. Aryl bromides react in the same way."
   ]
  ],
  "key": "Carbon was δ+ next to Br. Next to Mg it is δ−, so it can now attack C=O groups.",
  "beyond": [
   "Ether molecules hold the reagent in solution by bonding to Mg through oxygen.",
   "The ether must be dry, because water turns the reagent into an alkane.",
   "A few radicals meet each other instead, which gives some butane."
  ]
 },
 "stephen-reduction": {
  "title": "Stephen reduction",
  "example": "Ethanenitrile: 1. SnCl2 / HCl  2. H2O",
  "height": 2903,
  "steps": [
   [
    "Nitrogen takes up H⁺",
    "This makes the C≡N carbon easier to reduce."
   ],
   [
    "SnCl2 gives two electrons",
    "Sn(II) becomes Sn(IV). This line is a net count of electrons, not a picture of each step."
   ],
   [
    "Water attacks the iminium ion",
    "The C=N π pair moves to nitrogen."
   ],
   [
    "A proton moves from O to N",
    "Water carries it across."
   ],
   [
    "Ammonia leaves",
    "An OH lone pair makes C=O."
   ],
   [
    "The last proton is lost",
    "Ammonia takes it."
   ],
   [
    "Net change",
    "Ethanal. Benzonitrile gives benzaldehyde in the same way."
   ]
  ],
  "key": "Reduction stops at the iminium salt, and water then turns C=N into C=O.",
  "beyond": [
   "The iminium salt separates as a solid tin chloride complex, which protects it from more reduction."
  ]
 },
 "organocadmium": {
  "title": "Ketone from an acyl chloride",
  "example": "Ethanoyl chloride + (CH3)2Cd",
  "height": 2052,
  "steps": [
   [
    "Making the reagent",
    "A Grignard reagent swaps its alkyl groups with cadmium chloride."
   ],
   [
    "The methyl group attacks C=O",
    "The C–Cd pair makes the new C–C bond, and the C=O π pair moves to oxygen."
   ],
   [
    "Chloride leaves",
    "C=O reforms. Cadmium takes up the chloride."
   ],
   [
    "Net change",
    "Propanone. Both methyl groups on cadmium can be used."
   ]
  ],
  "key": "The C–Cd bond is less polar than C–Mg, so the reagent is too weak to attack the ketone and the reaction stops there.",
  "beyond": [
   "Compare: a Grignard reagent attacks the ketone again and gives a tertiary alcohol.",
   "The attack is drawn in a simple form. Cadmium may also bond to the oxygen of C=O."
  ]
 },
 "acid-borane": {
  "title": "Carboxylic acid to alcohol with BH3",
  "example": "ArCOOH + BH3 in THF, then H2O (Ar = 4-nitrophenyl)",
  "height": 2763,
  "steps": [
   [
    "The O–H hydrogen leaves as H2",
    "One H comes from the acid and one from boron."
   ],
   [
    "The C=O oxygen bonds to boron",
    "Boron has an empty orbital and accepts the lone pair. A second BH3 is drawn."
   ],
   [
    "Hydride moves from B to C",
    "The B–H pair makes the new C–H bond, and the C=O π pair moves to oxygen."
   ],
   [
    "An aldehyde forms and is reduced",
    "An O–B group leaves carbon and gives ArCHO. BH3 reduces it at once in the same way."
   ],
   [
    "Water frees the alcohol",
    "The O–B bond is broken in the work-up."
   ],
   [
    "Net change",
    "4-Nitrobenzyl alcohol. The NO2 group is not changed. 4 [H] represents four reducing equivalents. Two hydrides form the two new C–H bonds. Water supplies the O–H proton during work-up."
   ]
  ],
  "key": "BH3 looks for electrons, so it reacts quickly with COOH and leaves NO2 alone.",
  "beyond": [
   "Compare: LiAlH4 also reduces COOH but can attack the NO2 group. NaBH4 does not reduce COOH.",
   "The exact order of the first steps is still discussed."
  ]
 },
 "nitro-reduction": {
  "title": "Nitrobenzene to aniline",
  "example": "Nitrobenzene: 1. Sn / HCl  2. NaOH",
  "height": 2938,
  "steps": [
   [
    "Tin supplies the electrons",
    "The acid supplies H⁺. The lines with e⁻ below are net counts, since the transfer is at the metal surface."
   ],
   [
    "Two electrons and two H⁺ add",
    "Both oxygen atoms now carry H."
   ],
   [
    "Water leaves",
    "Acid has put H⁺ on one OH, so it can leave as water. A lone pair on nitrogen makes the N=O bond."
   ],
   [
    "Nitrosobenzene is reduced",
    "Two more electrons and two H⁺ add across N=O."
   ],
   [
    "The N–O bond breaks",
    "The last two electrons remove oxygen as water."
   ],
   [
    "Base frees the amine",
    "In acid the product is present as its salt."
   ],
   [
    "Net change of the acid step",
    "Aniline is freed by NaOH. Fe/HCl is a classical method (only a little HCl is needed, because the FeCl2 formed hydrolyses and gives HCl back). Modern industrial production of aniline mainly uses catalytic hydrogenation of nitrobenzene."
   ]
  ],
  "key": "Six electrons are needed for each NO2 group: NO2 → NO → NHOH → NH2.",
  "beyond": [
   "Nitrosobenzene and N-phenylhydroxylamine are intermediates that do not build up in acid. In neutral solution the reaction can be stopped at the hydroxylamine."
  ]
 },
 "chloroform-oxidation": {
  "title": "Chloroform to phosgene",
  "example": "CHCl3 + O2, light",
  "height": 2309,
  "steps": [
   [
    "Initiation: light makes radicals",
    "Light splits a few C–Cl bonds evenly."
   ],
   [
    "A chlorine atom takes H",
    "Half-headed arrows move one electron each."
   ],
   [
    "Propagation: O2 joins",
    "The new radical bonds to one end of O2."
   ],
   [
    "Propagation: H is taken",
    "A new •CCl3 radical forms, so the chain goes on."
   ],
   [
    "The peroxide breaks down",
    "Cl3C–O–O–H is unstable. The other products include HCl and Cl2."
   ],
   [
    "Net change",
    "Phosgene, a very poisonous gas. This is the textbook equation and leaves out side products."
   ]
  ],
  "key": "The chain needs O2 and is started by light, so chloroform is kept in full, closed, dark bottles.",
  "beyond": [
   "A little ethanol is often added. It slows the decomposition and removes phosgene."
  ]
 },
 "phosphodiester-link": {
  "title": "Joining two nucleotides",
  "example": "3′-OH of the chain + a nucleoside triphosphate",
  "height": 1721,
  "steps": [
   [
    "The 3′ oxygen attacks phosphorus",
    "R is the growing chain and R′ is the new nucleoside. Diphosphate leaves. This is drawn as one step for simplicity."
   ],
   [
    "The proton is lost",
    "B is a base in the enzyme."
   ],
   [
    "Net change",
    "One phosphate now joins the 3′ carbon of one sugar to the 5′ carbon of the next."
   ]
  ],
  "key": "The link is a phosphodiester: one phosphorus atom with two ester C–O–P bonds.",
  "beyond": [
   "DNA and RNA chains both grow in this way, from the 5′ end to the 3′ end.",
   "In cells an enzyme and Mg2+ ions hold the groups in place, and later hydrolysis of the diphosphate to two phosphate ions drives the reaction."
  ]
 },
 "rna-hydrolysis": {
  "title": "Breaking an RNA chain with alkali",
  "example": "RNA + OH⁻",
  "height": 2696,
  "steps": [
   [
    "Base removes H⁺ from the 2′-OH",
    "Only a small amount of the alkoxide is present."
   ],
   [
    "The 2′ oxygen attacks phosphorus",
    "It closes a five-membered ring, and the 5′ oxygen of the next sugar leaves. This is drawn as one step for simplicity."
   ],
   [
    "A cyclic phosphate has formed",
    "The 2′ and 3′ oxygens now share one phosphorus atom."
   ],
   [
    "The 5′ oxygen takes a proton",
    "Water gives it H⁺, which leaves a free 5′-OH and returns OH⁻."
   ],
   [
    "The cyclic phosphate opens",
    "OH⁻ attacks the same phosphorus, and either ring oxygen can leave."
   ],
   [
    "Net change",
    "The chain is cut at one link. Acid is needed as well to free the bases from the sugar."
   ]
  ],
  "key": "RNA has a 2′-OH that attacks its own chain. DNA has only H at 2′, so alkali does not cut it in this way.",
  "beyond": [
   "This is one reason why DNA is the more stable store of genetic information."
  ]
 },
 "ziegler-natta": {
  "title": "Propene to polypropene",
  "example": "Propene + a Ziegler–Natta catalyst",
  "height": 1897,
  "steps": [
   [
    "Propene joins the chain at titanium",
    "Ti is titanium in the catalyst and R is the growing chain. The π pair bonds CH2 to Ti, and the Ti–R pair bonds R to the other carbon."
   ],
   [
    "The chain is longer by one unit",
    "Ti is again bonded to a CH2 group and has an empty place for the next propene."
   ],
   [
    "This repeats many times",
    "Each new unit goes in next to titanium."
   ],
   [
    "Net change",
    "Polypropene. There is one CH3 on every second carbon."
   ]
  ],
  "key": "The chain grows from the metal end. The catalyst can place all CH3 groups on the same side, which gives a strong solid.",
  "beyond": [
   "Radical initiators work badly with propene, because the radical takes an allylic H instead of adding to C=C."
  ]
 },
 "butane-isomerisation": {
  "title": "Butane to 2-methylpropane",
  "example": "Butane + AlCl3 / HCl, heat",
  "height": 1994,
  "steps": [
   [
    "A little cation starts the chain",
    "A trace of alkene, present as an impurity, takes up H⁺. Only a small amount of cation is needed."
   ],
   [
    "The carbon chain rearranges",
    "Carbon 4 leaves carbon 3 and ends up on carbon 2 (H atoms not shown). A hydride shift alone moves only H, so it cannot branch the chain. One proposed route goes through a cation with a three-membered ring. This step is slow for butane."
   ],
   [
    "Hydride moves from butane",
    "H leaves butane with its electron pair and bonds to the tertiary cation."
   ],
   [
    "Net change",
    "2-Methylpropane. The chain carrier forms again, so AlCl3 is a catalyst."
   ]
  ],
  "key": "The chain goes on because each hydride transfer makes a new secondary cation, which can rearrange.",
  "beyond": [
   "The reaction reaches an equilibrium. A lower temperature favours the branched alkane."
  ]
 },
 "alkene-hx": {
  "title": "HBr + alkene: Markovnikov addition",
  "example": "Example: propene + HBr (no peroxide)",
  "height": 1824,
  "steps": [
   [
    "Step 1 (slow): the C=C attacks H of H–Br",
    "The π bond pair goes to H and the H–Br bond pair goes to Br. H joins the CH2 end, so the + charge is on the middle carbon: a 2° carbocation."
   ],
   [
    "Step 2 (fast): Br⁻ attacks the carbocation",
    "The Br⁻ lone pair forms the C–Br bond to the + carbon."
   ],
   [
    "Product: 2-bromopropane",
    "Br ends on the middle carbon (Markovnikov product)."
   ]
  ],
  "key": "Slow step: C=C + H–Br gives the more stable carbocation. H goes to the carbon with more H.",
  "beyond": [
   "If H added to the middle carbon instead, a 1° cation would form, which is much less stable. So H usually goes to the carbon that already has more H atoms (Markovnikov’s rule).",
   "Carbocations can rearrange. 3-Methylbut-1-ene + HCl gives 2-chloro-3-methylbutane, and also some 2-chloro-2-methylbutane, because the first 2° cation can take an H from the next carbon and become a 3° cation."
  ]
 },
 "alkene-hydration": {
  "title": "Acid-catalysed hydration of an alkene",
  "example": "Example: propene + H2O, dilute H2SO4 (H3O⁺)",
  "height": 2313,
  "steps": [
   [
    "Step 1 (slow): the C=C takes H⁺ from H3O⁺",
    "The π bond pair goes to H and the O–H bond pair goes to O. This leaves water and a 2° carbocation (H joins the CH2 end)."
   ],
   [
    "Step 2 (fast): water attacks the carbocation",
    "A water lone pair forms the C–O bond. The oxygen now has three bonds, so it carries a + charge."
   ],
   [
    "Step 3: water removes a proton",
    "The O–H bond pair returns to oxygen. This gives the neutral alcohol and H3O⁺ again, so the acid is a catalyst."
   ],
   [
    "Product: propan-2-ol",
    "OH ends on the middle carbon (Markovnikov product)."
   ]
  ],
  "key": "Same carbocation as in dehydration: the reaction runs forwards or backwards.",
  "beyond": [
   "Hydration and dehydration are the reverse of each other. Excess water and dilute acid favour the alcohol; conc. acid and heat favour the alkene.",
   "Hydroboration–oxidation (1. BH3·THF, 2. H2O2/OH⁻) gives propan-1-ol from propene instead. There is no carbocation, so no Markovnikov orientation and no rearrangement."
  ]
 },
 "hbr-peroxide": {
  "title": "Peroxide effect: radical addition of HBr",
  "example": "Example: propene + HBr, with an organic peroxide (R–O–O–R)",
  "height": 2686,
  "steps": [
   [
    "Initiation 1: the O–O bond breaks",
    "Half-headed arrows move one electron each. Heat or light splits the weak O–O bond into two RO• radicals (• is an unpaired electron)."
   ],
   [
    "Initiation 2: RO• takes H from H–Br",
    "The unpaired electron of RO• and one electron of H–Br make the O–H bond. The other electron of H–Br stays on Br, giving Br•."
   ],
   [
    "Propagation 1: Br• adds to the CH2 end",
    "One electron from Br• and one from the π bond make the C–Br bond. The other π electron stays on the middle carbon: a 2° radical, more stable than 1°."
   ],
   [
    "Propagation 2: the radical takes H from H–Br",
    "The radical electron and one electron of H–Br make the C–H bond. The other electron of H–Br stays on Br, so a new Br• is made."
   ],
   [
    "Product: 1-bromopropane",
    "Br ends on the end carbon (anti-Markovnikov). The new Br• starts another round of propagation 1, so the chain goes on until two radicals meet."
   ]
  ],
  "key": "Br• adds to the end carbon, giving the more stable 2° radical, so Br ends up on the CH2 carbon.",
  "beyond": [
   "With HCl the H-abstraction step is usually too slow because the H–Cl bond is strong. With HI, I• tends to combine to form I2 instead of adding to the C=C. So the radical route is mainly seen with HBr.",
   "Only a little peroxide is needed: it starts the chain, and each Br• made in propagation 2 goes on to react again."
  ]
 },
 "radical-halogenation": {
  "title": "Radical chain: chlorination of methane",
  "example": "Example: CH4 + Cl2, light (UV)",
  "height": 2603,
  "steps": [
   [
    "Initiation: light splits Cl–Cl",
    "Half-headed arrows move one electron each. The Cl–Cl bond splits evenly into two Cl• radicals (• is an unpaired electron)."
   ],
   [
    "Propagation 1: Cl• takes H from CH4",
    "The Cl• electron and one electron of the C–H bond make the H–Cl bond. The other electron of the C–H bond stays on carbon, giving the methyl radical •CH3."
   ],
   [
    "Propagation 2: •CH3 takes Cl from Cl–Cl",
    "The unpaired electron on carbon and one electron of the Cl–Cl bond make the C–Cl bond. The other electron stays on Cl, so a new Cl• is made."
   ],
   [
    "Termination: two radicals join",
    "One example: two •CH3 combine and give ethane. Cl• + Cl• → Cl2 and •CH3 + Cl• → CH3Cl also end the chain."
   ],
   [
    "Product: chloromethane (and HCl)",
    "With excess Cl2 the same steps go on to CH2Cl2, CHCl3 and CCl4."
   ]
  ],
  "key": "Chain reaction: the Cl• used in propagation 1 is made again in propagation 2.",
  "beyond": [
   "In larger alkanes the H taken is usually easier in the order 3° > 2° > 1°, because the radical left behind is more stable (more alkyl groups to share the unpaired electron).",
   "Bromination is far more selective than chlorination, because Br• is less reactive. For example, bromination of 2-methylpropane gives almost only 2-bromo-2-methylpropane, while chlorination also gives a good share of 1-chloro-2-methylpropane."
  ]
 },
 "nitration": {
  "title": "Nitration of benzene",
  "example": "Example: benzene + conc. HNO3 / conc. H2SO4, warm",
  "height": 3040,
  "steps": [
   [
    "Step 1: H2SO4 protonates HNO3",
    "The OH oxygen of HNO3 takes H⁺ from H2SO4, the stronger acid. H2SO4 becomes HSO4⁻."
   ],
   [
    "Step 2: water leaves, NO2⁺ forms",
    "The N–O bond pair goes to O, so water leaves. An O⁻ lone pair moves in to make a second N=O. NO2⁺ is linear: O=N⁺=O."
   ],
   [
    "Step 3 (slow): the ring attacks NO2⁺",
    "The ring π electrons form a bond to N, and one N=O π pair goes to O, so N keeps four bonds. The ring keeps two π bonds and a + charge: the arenium ion."
   ],
   [
    "Step 4 (fast): H⁺ is lost from the sp3 carbon",
    "The + charge is shared by three ring carbons (one form is drawn). HSO4⁻ takes H⁺, and the C–H bond pair restores the aromatic ring."
   ],
   [
    "Product: nitrobenzene",
    "The ring H is replaced by NO2. The acid is regenerated."
   ]
  ],
  "key": "Slow step: ring + NO2⁺. The ring H is replaced by NO2.",
  "beyond": [
   "Directing effects: –OH, alkyl groups and halogens direct ortho/para. –NO2, –CN, –CHO, –COR and –COOH direct meta.",
   "Aniline exception: unprotonated –NH2 directs ortho/para. In the strongly acidic nitrating mixture, aniline can form the anilinium ion (–NH3⁺), which directs meta. NCERT reports 47% meta product for direct nitration of aniline.",
   "H2SO4 is needed because HNO3 alone makes very little NO2⁺. H2SO4 protonates HNO3 and takes up the water that is formed."
  ]
 },
 "friedel-crafts-acylation": {
  "title": "Friedel–Crafts acylation",
  "example": "Example: benzene + CH3COCl, anhydrous AlCl3",
  "height": 2619,
  "steps": [
   [
    "Step 1: AlCl3 takes Cl from the acid chloride",
    "AlCl3 is a Lewis acid. A Cl lone pair bonds to Al, and the C–Cl bond pair stays on Cl. This leaves the acylium ion, drawn here as CH3–C⁺=O (the form CH3–C≡O⁺ also contributes)."
   ],
   [
    "Step 2 (slow): the ring attacks the acylium ion",
    "The ring π electrons form a bond to the carbonyl carbon. The ring keeps two π bonds and a + charge (arenium ion)."
   ],
   [
    "Step 3 (fast): H⁺ is lost from the sp3 carbon",
    "AlCl4⁻ takes H⁺, and the C–H bond pair restores the aromatic ring. HCl and AlCl3 are released."
   ],
   [
    "Product: acetophenone",
    "The ketone holds on to AlCl3, so water is added at the end to free it."
   ]
  ],
  "key": "Slow step: ring + acylium ion. The ring H is replaced by C(=O)CH3.",
  "beyond": [
   "There is no rearrangement, unlike alkylation: the acylium ion is stabilised by the O lone pair and keeps its structure. (1-Chloropropane with benzene and AlCl3 gives mainly cumene, via a rearranged carbocation.)",
   "The ring is too poor in electrons for the reaction when it carries a strong electron-withdrawing group such as –NO2, so nitrobenzene does not react. Rings with –NH2 also fail, because the amine binds AlCl3.",
   "At least one equivalent of AlCl3 is needed, not a catalytic amount, because the product ketone binds AlCl3 and keeps it back."
  ]
 },
 "hcn-addition": {
  "title": "Cyanohydrin formation (HCN addition)",
  "example": "Example: propanone + HCN, trace of base",
  "height": 2023,
  "steps": [
   [
    "Step 1 (slow): CN⁻ attacks the carbonyl carbon",
    "CN⁻ is made when a trace of base takes H⁺ from HCN. Its carbon lone pair bonds to the carbonyl carbon, and the C=O π pair goes to O."
   ],
   [
    "Step 2 (fast): O⁻ takes H⁺ from HCN",
    "The O⁻ lone pair bonds to H, and the H–C bond pair stays on carbon. This makes CN⁻ again, so CN⁻ is a catalyst."
   ],
   [
    "Product: 2-hydroxy-2-methylpropanenitrile",
    "A cyanohydrin: OH and CN are on the same carbon."
   ]
  ],
  "key": "The nucleophile is CN⁻, not HCN. The reaction is reversible.",
  "beyond": [
   "Aldehydes usually react faster than ketones. An aldehyde has one small H where a ketone has a second alkyl group, so its carbonyl carbon is less crowded and is usually more positive (alkyl groups donate electrons).",
   "Heating the cyanohydrin with dilute acid turns C≡N into COOH and gives a 2-hydroxy acid. So the reaction also adds one carbon to the chain."
  ]
 },
 "grignard-addition": {
  "title": "Grignard reagent + aldehyde",
  "example": "Example: CH3MgBr + ethanal (dry ether), then H3O⁺",
  "height": 1951,
  "steps": [
   [
    "Step 1: the C–Mg bond pair attacks C=O",
    "The carbon of the C–Mg bond is δ− and acts as a carbanion. The bond pair forms a C–C bond to the carbonyl carbon, and the C=O π pair goes to O. This gives an alkoxide and MgBr⁺."
   ],
   [
    "Step 2: acid protonates the alkoxide",
    "The O⁻ lone pair takes H⁺ from H3O⁺. This gives the alcohol; MgBr⁺ stays in the water as a magnesium salt."
   ],
   [
    "Product: propan-2-ol",
    "A 2° alcohol: the new CH3 is bonded to the old carbonyl carbon."
   ]
  ],
  "key": "R⁻ from R–MgX adds to C=O, then H3O⁺ gives the alcohol.",
  "beyond": [
   "The carbonyl compound sets the type of alcohol: HCHO gives a 1° alcohol, any other aldehyde a 2° alcohol, and a ketone a 3° alcohol.",
   "Water, alcohols and acids destroy the reagent (R–MgX + H2O → R–H + Mg(OH)X). So the reaction is run in dry ether, and the acid is added only at the end."
  ]
 },
 "oxime-formation": {
  "title": "Oxime formation (ammonia derivatives)",
  "example": "Example: propanone + NH2OH, mildly acidic solution",
  "height": 3368,
  "steps": [
   [
    "Step 1: the N lone pair attacks C=O",
    "The N of NH2OH is the nucleophile. The C=O π pair goes to O, giving a charged intermediate."
   ],
   [
    "Step 2: proton transfers (summarised)",
    "The solvent moves one H⁺ from N to O in quick steps. The path is not one step, so no curved arrows are drawn. The result is neutral."
   ],
   [
    "Step 3: acid protonates the C–OH",
    "Mild acid puts H⁺ on the oxygen of the carbon–OH group, so it can leave as water."
   ],
   [
    "Step 4: water leaves, N lone pair forms C=N",
    "The C–O bond pair goes to O, so water leaves. The N lone pair moves in to make C=N, and N now carries a + charge."
   ],
   [
    "Step 5: base removes H⁺ from N",
    "Water takes H⁺ from N. The N–H bond pair becomes a lone pair on N, so the C=N bond is neutral again."
   ],
   [
    "Product: propanone oxime",
    "C=O has become C=N–OH. Hydrazine, semicarbazide and 2,4-DNP react in the same way."
   ]
  ],
  "key": "Addition, then loss of water: C=O becomes C=N–OH. It runs best in mildly acidic solution.",
  "beyond": [
   "Why pH matters (about 4–5): in strong acid, much of the NH2OH is protonated (NH3OH⁺) and has no lone pair for step 1. In weak acid or base, there is too little H⁺ to turn the C–OH into water in step 3, so step 4 is slow. The rate is highest in between.",
   "The same steps work for other ammonia derivatives (hydrazine, phenylhydrazine, semicarbazide, 2,4-dinitrophenylhydrazine). Only the group on N changes."
  ]
 },
 "esterification": {
  "title": "Fischer esterification",
  "example": "Example: CH3COOH + C2H5OH, conc. H2SO4, heat",
  "height": 3408,
  "steps": [
   [
    "Step 1: the C=O oxygen takes H⁺",
    "H⁺ comes from conc. H2SO4. It goes onto the C=O oxygen, which makes the carbonyl carbon much more positive."
   ],
   [
    "Step 2: ethanol attacks the carbonyl carbon",
    "An ethanol lone pair bonds to the carbonyl carbon, and the C=O π pair goes to O. The ethanol oxygen now has three bonds, so it is +."
   ],
   [
    "Step 3: proton transfer (summarised)",
    "One H⁺ moves from the ethanol oxygen to an OH oxygen in quick steps, so no curved arrows are drawn. This turns an OH into OH2⁺, a good leaving group."
   ],
   [
    "Step 4: water leaves",
    "An OH lone pair moves in to make C=O⁺, and the C–OH2⁺ bond pair goes to O, so water leaves."
   ],
   [
    "Step 5: H⁺ is lost",
    "Water takes H⁺ from the C=O⁺–H oxygen. The O–H bond pair becomes a lone pair, and the C=O is neutral again."
   ],
   [
    "Product: ethyl ethanoate",
    "The acid catalyst is given back, and water is the other product."
   ]
  ],
  "key": "Acid makes C=O more positive; water leaves from the tetrahedral intermediate. Every step is reversible.",
  "beyond": [
   "A labelling test shows where the oxygens go. With ethanol labelled with 18O, the 18O ends up in the ester, not in the water. So the water’s oxygen comes from the acid, and the ester keeps the oxygen of the alcohol.",
   "Run backwards, the same steps are acid-catalysed ester hydrolysis. Excess alcohol or removing water pushes the equilibrium towards the ester."
  ]
 },
 "ether-hi": {
  "title": "Ether cleavage by HI",
  "example": "Example: methoxyethane (CH3–O–C2H5) + HI (1 equiv.), heat",
  "height": 1936,
  "steps": [
   [
    "Step 1: the ether oxygen takes H⁺ from HI",
    "An O lone pair bonds to H, and the H–I bond pair goes to I, so I⁻ is made. A neutral alcohol group leaves more easily than an alkoxide ion would."
   ],
   [
    "Step 2 (slow): I⁻ attacks the CH3 carbon",
    "I⁻ attacks the less crowded methyl carbon from the side opposite O (SN​2). The C–I bond forms as the C–O bond breaks."
   ],
   [
    "Products: iodomethane and ethanol",
    "With excess HI, the ethanol is also converted to iodoethane."
   ]
  ],
  "key": "HI protonates O, then I⁻ attacks the smaller alkyl group by SN​2.",
  "beyond": [
   "A 3° (or benzylic) group goes the other way: the C–O bond breaks first (SN​1) and I ends up on the 3° carbon. For example, (CH3)3C–O–CH3 + HI gives (CH3)3C–I + CH3OH.",
   "Anisole: the O–C(ring) bond is not cleaved, because I⁻ cannot attack an sp2 ring carbon by SN​2 or SN​1. So anisole + HI gives phenol + CH3I.",
   "HI works better than HBr or HCl: it is a stronger acid and I⁻ is a better nucleophile."
  ]
 },
 "haloform": {
  "title": "Iodoform (haloform) reaction",
  "example": "Example: propanone + I2 / NaOH",
  "height": 3702,
  "steps": [
   [
    "Step 1: OH⁻ takes an α-H",
    "The α-H is acidic. The pair left on carbon is shared with O (enolate ion). The C-centred form is drawn."
   ],
   [
    "Step 2: the carbanion attacks I2",
    "The carbon lone pair bonds to one I of I–I, and the I–I bond pair leaves with the other I as I⁻."
   ],
   [
    "Steps 1–2 repeat twice more (summarised)",
    "Each iodine makes the remaining α-H more acidic, so the next round is faster. The α-carbon ends with three I atoms."
   ],
   [
    "Step 3: OH⁻ adds to C=O",
    "Three iodines make the carbonyl carbon very positive. OH⁻ bonds to it, and the C=O π pair goes to O."
   ],
   [
    "Step 4: CI3⁻ leaves",
    "The O⁻ lone pair re-forms C=O and pushes out CI3⁻, which is a fairly stable carbanion because of the three I atoms."
   ],
   [
    "Step 5: proton transfer",
    "The CI3⁻ lone pair takes the H; the O–H bond pair stays on O as O⁻."
   ],
   [
    "Products: iodoform and ethanoate",
    "Yellow solid CHI3 comes out of solution. In NaOH the acid is present as its ion."
   ]
  ],
  "key": "Three α-iodinations, then OH⁻ removes CI3⁻. The acid has one carbon fewer than the ketone.",
  "beyond": [
   "Positive (yellow CHI3) for methyl ketones R–CO–CH3 and for ethanal, and also for alcohols that I2/NaOH oxidises to them: ethanol and R–CH(OH)–CH3.",
   "Not given by methanal, other aldehydes, or ketones without a CH3–C=O group (for example pentan-3-one). With R = aryl, as in acetophenone, the acid formed is benzoate."
  ]
 },
 "snar": {
  "title": "Nucleophilic aromatic substitution (SNAr)",
  "example": "Example: 1-chloro-4-nitrobenzene + OH⁻ (aqueous NaOH, heat)",
  "height": 3681,
  "steps": [
   [
    "Step 1 (slow): OH⁻ adds to the carbon bearing Cl",
    "OH⁻ bonds to the ring carbon that carries Cl. The ring loses its aromaticity: the C=C π pair moves onto the next ring carbon as a lone pair."
   ],
   [
    "The charge spreads onto the NO2 group",
    "Resonance: curved arrows show the electron movement from the left form to the right form. The charge ends up on the two O atoms of NO2. This is only possible with an electron-withdrawing group such as NO2 ortho or para to the attacked carbon."
   ],
   [
    "Step 2 (fast): Cl⁻ leaves",
    "The ring lone pair re-forms the C=C, and the C–Cl bond pair goes to Cl. The ring is aromatic again: 4-nitrophenol (drawn from the carbanion form of the intermediate)."
   ],
   [
    "Step 3: OH⁻ removes the O–H proton",
    "The phenol is acidic (the NO2 group helps), so excess OH⁻ takes its proton. This gives the phenoxide ion."
   ],
   [
    "Product: 4-nitrophenoxide ion",
    "Adding acid (H⁺) later gives 4-nitrophenol."
   ]
  ],
  "key": "Addition first (slow), then loss of Cl⁻. An ortho or para electron-withdrawing group holds the negative charge.",
  "beyond": [
   "An electron-withdrawing group ortho or para to Cl can activate the ring. NO2 is the example here; cyano or carbonyl groups can work too. Only then can the negative charge be shared with that group, and a meta group cannot do this. Chlorobenzene itself needs about 623 K and 300 atm (NCERT).",
   "Step 1 is usually the slow step, because it breaks the aromatic ring. There is no backside attack (SN​2) and no aryl cation (SN​1) here."
  ]
 },
 "hofmann-bromamide": {
  "title": "Hofmann bromamide degradation",
  "example": "Example: CH3CONH2 + Br2 + NaOH (aqueous)",
  "height": 3143,
  "steps": [
   [
    "Step 1: OH⁻ removes an N–H proton",
    "The N–H bond pair becomes a lone pair on N (the charge is shared with O)."
   ],
   [
    "Step 2: N attacks Br2",
    "The N lone pair bonds to one Br of Br–Br. The Br–Br bond pair leaves with the other Br as Br⁻."
   ],
   [
    "Step 3: OH⁻ removes the second N–H proton",
    "N-bromoamide has a more acidic N–H. OH⁻ removes it, again leaving a lone pair on N."
   ],
   [
    "Step 4 (slow): CH3 migrates to N as Br⁻ leaves",
    "Three arrows move together. The CH3 group moves with its bond pair from C to N, Br⁻ leaves with the N–Br pair, and the N lone pair makes the C=N bond. The product is the isocyanate CH3–N=C=O."
   ],
   [
    "Step 5: hydrolysis (summarised)",
    "OH⁻ adds to the N=C=O carbon, and CO2 is lost from the carbamate. In the basic solution CO2 is held as carbonate. Net: CH3NCO + 2 OH⁻ → CH3NH2 + CO32−."
   ],
   [
    "Product: methanamine (one carbon fewer)",
    "The C=O carbon is lost as carbonate, so the amine has one carbon fewer than the amide."
   ]
  ],
  "key": "The amide loses its C=O carbon: R–CONH2 → R–NH2.",
  "beyond": [
   "The migrating group keeps its configuration. If it is a chiral carbon, it moves with the bond pair without being freed, so the amine has the same arrangement (retention).",
   "Aromatic amides work too: benzamide gives aniline."
  ]
 },
 "kolbe-schmitt": {
  "title": "Kolbe–Schmitt reaction",
  "example": "Sodium phenoxide + CO2 (heat, pressure), then H⁺",
  "height": 2427,
  "steps": [
   [
    "Step 1: the ortho carbon attacks CO2",
    "O⁻ pushes electrons into the ring, and the ortho carbon uses them to bond to the carbon of CO2. The C=O π pair goes to O."
   ],
   [
    "Step 2: proton transfer restores aromaticity",
    "The ring C–H proton moves to the oxygen in quick steps, so no curved arrows are drawn. The ring is aromatic again."
   ],
   [
    "Step 3: acid protonates the carboxylate",
    "The carboxylate O⁻ takes H⁺ when acid is added."
   ],
   [
    "Product: salicylic acid (2-hydroxybenzoic acid)",
    ""
   ]
  ],
  "key": "Simplified mechanism: the ring carbon attacks CO2; the product is the ortho acid.",
  "beyond": [
   "Sodium phenoxide mainly gives the ortho product. The small Na⁺ ion is thought to hold CO2 close to the ortho carbon. Potassium phenoxide at higher temperature gives more para product (4-hydroxybenzoic acid).",
   "The phenoxide ion is used, not phenol, because O⁻ makes the ring a much stronger nucleophile, and CO2 is only a weak electrophile."
  ]
 },
 "diazotisation": {
  "title": "Diazotisation of aniline",
  "example": "Example: C6H5NH2 + NaNO2 / HCl, 273–278 K",
  "height": 2940,
  "steps": [
   [
    "Step 1: HNO2 is protonated",
    "NaNO2 and HCl give nitrous acid, HNO2. The acid puts H⁺ on its OH oxygen."
   ],
   [
    "Step 2: water leaves, NO⁺ forms",
    "The N–O bond pair goes to O, so water leaves. An O lone pair moves in, giving NO⁺ (O=N⁺ ↔ N≡O⁺), the electrophile."
   ],
   [
    "Step 3: the amine N attacks NO⁺",
    "The N lone pair of aniline bonds to the N of NO⁺. One N≡O π pair goes to O."
   ],
   [
    "Step 4: proton transfers (summarised)",
    "Two H⁺ move from N to O in quick steps, so no curved arrows are drawn. No atoms are lost."
   ],
   [
    "Step 5: water leaves",
    "The OH2⁺ group leaves with the N–O bond pair, and the lone pair on the N bonded to the ring forms the third N–N bond."
   ],
   [
    "Product: benzenediazonium ion",
    "It stays in solution as the chloride, C6H5N2⁺ Cl⁻."
   ]
  ],
  "key": "Amine N attacks NO⁺; after proton transfers, water leaves and N≡N⁺ forms.",
  "beyond": [
   "Keep it cold (273–278 K). Warmer, the benzenediazonium ion reacts with water to give phenol and N2 (NCERT).",
   "Aliphatic diazonium ions lose N2 at once and leave a carbocation, so primary aliphatic amines give mixtures (mainly alcohols, also alkenes), not a stable salt. The aryl ion lasts longer in the cold, which is usually explained by the ring electrons overlapping with N≡N⁺."
  ]
 },
 "carbylamine": {
  "title": "Carbylamine reaction",
  "example": "Example: CH3NH2 + CHCl3 + alcoholic KOH, heat",
  "height": 3088,
  "steps": [
   [
    "Step 1: dichlorocarbene forms (summarised)",
    "Same two steps as in the Reimer–Tiemann card: OH⁻ removes H⁺ from CHCl3 to give CCl3⁻, then Cl⁻ leaves. The carbene :CCl2 has only 6 electrons on C, so it is an electrophile."
   ],
   [
    "Step 2: the amine N attacks :CCl2",
    "The N lone pair bonds to the carbene carbon. The carbene’s own lone pair stays on C, so N becomes + and C becomes −."
   ],
   [
    "Step 3: proton transfer (summarised)",
    "One H⁺ moves from N to C in quick steps, so no curved arrows are drawn."
   ],
   [
    "Step 4: base removes HCl",
    "OH⁻ takes the N–H proton. The N–H pair forms C=N, and Cl⁻ leaves from carbon."
   ],
   [
    "Step 5: second loss of HCl (summarised)",
    "The same base removes H⁺ from C, and Cl⁻ leaves from the same carbon. The N lone pair joins C to form the triple bond."
   ],
   [
    "Product: methyl isocyanide (CH3–N≡C)",
    "N is bonded to CH3 (an isocyanide, not a nitrile). It has a very unpleasant smell."
   ]
  ],
  "key": "Only a 1° amine has the two N–H needed to lose two HCl.",
  "beyond": [
   "Only primary amines (aliphatic or aromatic) give it. Two H atoms on N are needed for the two losses of HCl, so 2° and 3° amines do not react.",
   "The product is an isocyanide R–N≡C (N bonded to R, C with a lone pair), not a nitrile R–C≡N. Its smell makes this a simple test for 1° amines."
  ]
 },
 "hvz": {
  "title": "Hell–Volhard–Zelinsky reaction",
  "example": "Example: CH3COOH + Br2 / red P, then H2O",
  "height": 3096,
  "steps": [
   [
    "Step 1: the acid becomes an acyl bromide (summarised)",
    "Red P and Br2 make PBr3, which swaps OH for Br: 3 R–COOH + PBr3 → 3 R–COBr + H3PO3."
   ],
   [
    "Step 2: the acyl bromide forms its enol (summarised)",
    "HBr catalyses this: H⁺ adds to the C=O oxygen, then Br⁻ takes H⁺ from the α-carbon. The equilibrium lies far to the left, but the small amount of enol reacts on."
   ],
   [
    "Step 3: the enol attacks Br2",
    "The enol C=C attacks Br of Br–Br, the Br–Br bond pair leaves as Br⁻, and an OH lone pair pushes in to make C=O⁺–H."
   ],
   [
    "Step 4: H⁺ is lost",
    "Br⁻ takes H⁺ from the O–H. The O–H bond pair becomes a lone pair, and the C=O is neutral again: BrCH2–COBr."
   ],
   [
    "Step 5: hydrolysis (summarised)",
    "Water adds to C=O and Br⁻ leaves, as in the hydrolysis of any acyl halide."
   ],
   [
    "Product: 2-bromoethanoic acid",
    "Br is on the α-carbon."
   ]
  ],
  "key": "Acyl bromide → enol → α-bromination → hydrolysis: Br ends up on the α-carbon.",
  "beyond": [
   "An α-H is needed, because the enol cannot form without one. So methanoic acid, benzoic acid and 2,2-dimethylpropanoic acid do not react.",
   "The acid itself enolises very slowly; the acyl bromide does so much faster. Only a little PBr3 is needed, because the α-bromo acyl bromide swaps its Br for OH with fresh acid (R–COOH + BrCH2COBr → BrCH2COOH + R–COBr) and the cycle continues."
  ]
 },
 "williamson": {
  "title": "Williamson ether synthesis",
  "example": "Sodium phenoxide + methyl iodide",
  "height": 1176,
  "steps": [
   [
    "Which carbon can oxygen attack?",
    "The phenoxide oxygen attacks the methyl carbon from behind. The C–I bond pair goes to iodine in the same step."
   ],
   [
    "Anisole forms in one step",
    "The ring keeps its original C–O bond. The new bond joins O to the methyl carbon."
   ]
  ],
  "key": "Use the methyl or primary partner as the halide.",
  "beyond": [
   "Reversing the partners fails. In iodobenzene the carbon bearing I is part of the aromatic ring and cannot undergo ordinary SN​2 attack."
  ]
 },
 "finkelstein": {
  "title": "Finkelstein exchange",
  "example": "Bromoethane + sodium iodide in dry acetone",
  "height": 1097,
  "steps": [
   [
    "Iodide displaces bromide",
    "I⁻ attacks the CH2 bearing Br. Bond formation and departure of Br⁻ occur together."
   ],
   [
    "The salt separates",
    "Sodium bromide precipitates in dry acetone. Removing bromide favours the forward reaction."
   ]
  ],
  "key": "The solvent helps drive this reversible exchange.",
  "beyond": [
   "A stereocentre at the reacting carbon would invert. The CH2 in bromoethane has two identical H atoms."
  ]
 },
 "nitrile-extension": {
  "title": "Adding a carbon with cyanide",
  "example": "Bromoethane + KCN in ethanol",
  "height": 1097,
  "steps": [
   [
    "The carbon end attacks",
    "Carbon donates its lone pair to the CH2 bearing Br. The C–Br pair moves to Br."
   ],
   [
    "Propanenitrile",
    "Count from the nitrile carbon. The starting chain had two carbons and the product has three."
   ]
  ],
  "key": "The carbon of CN⁻ becomes carbon 1.",
  "beyond": [
   "Cyanide can react at either end. Silver cyanide often favours attack through N, giving an isocyanide."
  ]
 },
 "methyl-hydrolysis": {
  "title": "Hydrolysis of methyl chloride",
  "example": "CH3Cl + aqueous NaOH",
  "height": 984,
  "steps": [
   [
    "Backside attack at methyl carbon",
    "An oxygen lone pair forms the C–O bond while the C–Cl bond pair goes to chlorine."
   ],
   [
    "Methanol",
    "The attacking OH⁻ already carries H. Its oxygen becomes neutral on forming the second bond."
   ]
  ],
  "key": "There is no methyl carbocation intermediate.",
  "beyond": [
   "Methyl chloride has no neighbouring carbon, so elimination of a β-H is impossible."
  ]
 },
 "ammonolysis": {
  "title": "Ammonolysis of a haloalkane",
  "example": "Bromoethane + excess alcoholic ammonia",
  "height": 1548,
  "steps": [
   [
    "Ammonia attacks carbon",
    "The N lone pair makes a fourth bond. Nitrogen now carries a positive charge and Br⁻ leaves."
   ],
   [
    "Proton exchange in excess ammonia",
    "A second NH3 can take H⁺ from ethylammonium. The N–H pair returns to the ethylamine nitrogen. This step is reversible. Br⁻ is a spectator."
   ],
   [
    "Ethylamine and ammonium bromide",
    "These species are in equilibrium with ethylammonium bromide and ammonia. A later NaOH workup releases free ethylamine from its salt."
   ]
  ],
  "key": "Excess ammonia favours the primary amine.",
  "beyond": [
   "The product still has an N lone pair, so it can react with more haloalkane."
  ]
 },
 "quaternisation": {
  "title": "Quaternisation of an amine",
  "example": "Trimethylamine + methyl iodide",
  "height": 1017,
  "steps": [
   [
    "One more methyl group attaches",
    "The nitrogen lone pair attacks methyl carbon as I⁻ leaves."
   ],
   [
    "Tetramethylammonium iodide",
    "Nitrogen has four C–N bonds. There is no N–H bond from which a base could remove a proton."
   ]
  ],
  "key": "Alkylation stops at the quaternary salt.",
  "beyond": [
   "Compare this with protonated trimethylamine. That ion has an N–H bond and reacts with OH⁻ to regenerate the amine."
  ]
 },
 "anisole-cleavage": {
  "title": "Cleaving anisole with HI",
  "example": "Anisole + hot HI",
  "height": 1424,
  "steps": [
   [
    "Protonate the ether oxygen",
    "The oxygen lone pair takes H from HI. The H–I pair goes to iodine."
   ],
   [
    "Iodide attacks the methyl group",
    "The methyl C–O pair returns to oxygen. The aryl C–O bond stays intact."
   ],
   [
    "Phenol and methyl iodide",
    "The original ether oxygen stays with the ring."
   ]
  ],
  "key": "Find the carbon accessible to SN​2 attack.",
  "beyond": [
   "In the Williamson synthesis of anisole, phenoxide attacks the same methyl carbon in methyl iodide."
  ]
 },
 "phenoxide": {
  "title": "Making phenoxide",
  "example": "Phenol + aqueous NaOH",
  "height": 1132,
  "steps": [
   [
    "Follow the proton",
    "In aqueous NaOH, OH⁻ takes the phenolic H to form H2O. The O–H pair stays on the oxygen bonded to the ring. The separate sodium metal route gives phenoxide and H2 gas."
   ],
   [
    "Phenoxide",
    "Only the reacting species are shown. Spectator ions remain in solution."
   ]
  ],
  "key": "The phenoxide charge is shared with the ring.",
  "beyond": [
   "Ethanol gives very little ethoxide with aqueous NaOH. Its conjugate base lacks this resonance stabilisation."
  ]
 },
 "phenol-recovery": {
  "title": "Recovering phenol",
  "example": "Sodium phenoxide + dilute acid",
  "height": 1064,
  "steps": [
   [
    "Follow the proton",
    "Phenoxide takes a proton from hydronium. The O–H pair returns to the water oxygen."
   ],
   [
    "Phenol",
    "Only the reacting species are shown. Spectator ions remain in solution."
   ]
  ],
  "key": "Acidification regenerates neutral phenol.",
  "beyond": [
   "The equilibrium depends on pH. At a pH well below the pKa of phenol (about 10), the neutral form predominates."
  ]
 },
 "amine-salt": {
  "title": "Protonating an amine",
  "example": "Ethylamine + dilute hydrochloric acid",
  "height": 1099,
  "steps": [
   [
    "Follow the proton",
    "Nitrogen donates its lone pair to H. The hydronium O–H pair returns to oxygen."
   ],
   [
    "Ethylammonium ion",
    "Only the reacting species are shown. Spectator ions remain in solution."
   ]
  ],
  "key": "A fourth bond gives N a positive charge. Water surrounds and stabilises the ion.",
  "beyond": [
   "Ethylamine already dissolves in water. Protonation helps extract less soluble amines into aqueous acid."
  ]
 },
 "free-amine": {
  "title": "Recovering a free amine",
  "example": "Ethylammonium chloride + aqueous NaOH",
  "height": 1064,
  "steps": [
   [
    "Follow the proton",
    "Hydroxide takes one N-bound H. The N–H bond pair returns to nitrogen."
   ],
   [
    "Ethylamine",
    "Only the reacting species are shown. Spectator ions remain in solution."
   ]
  ],
  "key": "The free amine regains its lone pair.",
  "beyond": [
   "A quaternary ammonium ion has no N–H bond, so this method cannot regenerate a tertiary amine from it."
  ]
 },
 "grignard-quench": {
  "title": "Why Grignard reagents need dry ether",
  "example": "Methylmagnesium bromide + water",
  "height": 1063,
  "steps": [
   [
    "The C–Mg bond supplies the pair",
    "Carbon takes a proton from water. The O–H pair stays on oxygen."
   ],
   [
    "Methane",
    "The hydroxide associates with magnesium. The organic group has gained H."
   ]
  ],
  "key": "Water consumes the reagent before C–C bond formation.",
  "beyond": [
   "D2O gives CH3D instead. This labels the carbon that was bonded to magnesium."
  ]
 },
 "grignard-co2": {
  "title": "Adding one carbon with CO2",
  "example": "CH3MgBr + dry ice in dry ether, then acid",
  "height": 1507,
  "steps": [
   [
    "Make a new carbon–carbon bond",
    "The C–Mg pair attacks the central carbon. One C=O pair moves to oxygen."
   ],
   [
    "Protonate the carboxylate",
    "Acid is added after the new bond forms. The negatively charged oxygen takes H from hydronium. The magnesium counterion is omitted."
   ],
   [
    "Ethanoic acid",
    "The carbon of CO2 becomes the carboxyl carbon."
   ]
  ],
  "key": "Add CO2 first and aqueous acid last.",
  "beyond": [
   "Reversing the order gives methane because the reagent takes a proton before it can attack CO2."
  ]
 },
 "bisulfite": {
  "title": "Bisulfite addition",
  "example": "Ethanal + aqueous sodium hydrogensulfite",
  "height": 1697,
  "steps": [
   [
    "Sulfur attacks carbonyl carbon",
    "Sulfur donates its lone pair. The C=O pair moves onto oxygen. This reversible addition is shown using HSO3⁻."
   ],
   [
    "Proton transfer in water",
    "The alkoxide gains H and the sulfur-bound OH loses H. The intermediate has two negative charges and one positive charge. Proton transfer in water is summarised."
   ],
   [
    "Hydroxysulfonate",
    "The new bond joins carbon to sulfur. Sodium is the counterion."
   ]
  ],
  "key": "The carbonyl oxygen becomes the alcohol oxygen.",
  "beyond": [
   "Many aldehydes give crystalline adducts. Reversing the addition can recover the carbonyl compound."
  ]
 },
 "acyl-hydrolysis": {
  "title": "Acyl chloride hydrolysis",
  "example": "Ethanoyl chloride + excess water",
  "height": 2113,
  "steps": [
   [
    "Addition to the carbonyl",
    "The O lone pair attacks carbon. The C=O π pair moves to oxygen, forming a tetrahedral intermediate."
   ],
   [
    "Re-form the carbonyl",
    "The oxygen lone pair restores C=O. The bond to the leaving group breaks, releasing Cl⁻."
   ],
   [
    "Proton transfer",
    "H2O takes a proton from the positively charged O. The bond pair stays on O. This is one possible order of proton transfers."
   ],
   [
    "Ethanoic acid",
    "The original carbonyl oxygen is shown returning to C=O in this pathway."
   ]
  ],
  "key": "Water acts first as a nucleophile and then as a base.",
  "beyond": [
   "Acyl chlorides react readily because the carbonyl carbon is electrophilic and chloride can leave."
  ]
 },
 "anhydride-hydrolysis": {
  "title": "Anhydride hydrolysis",
  "example": "Ethanoic anhydride + water",
  "height": 2113,
  "steps": [
   [
    "Addition to the carbonyl",
    "The O lone pair attacks carbon. The C=O π pair moves to oxygen, forming a tetrahedral intermediate."
   ],
   [
    "Re-form the carbonyl",
    "The oxygen lone pair restores C=O. The bond to the leaving group breaks, releasing CH3COO⁻."
   ],
   [
    "Proton transfer",
    "Acetate takes a proton from the positively charged O. The bond pair stays on O. This is one possible order of proton transfers."
   ],
   [
    "Two ethanoic acid molecules",
    "The original carbonyl oxygen is shown returning to C=O in this pathway."
   ]
  ],
  "key": "One acid comes from each half of the anhydride.",
  "beyond": [
   "Either carbonyl of this symmetrical anhydride gives the same products."
  ]
 },
 "saponification": {
  "title": "Saponification",
  "example": "Methyl ethanoate + aqueous NaOH, heat",
  "height": 2113,
  "steps": [
   [
    "Addition to the carbonyl",
    "The O lone pair attacks carbon. The C=O π pair moves to oxygen, forming a tetrahedral intermediate."
   ],
   [
    "Re-form the carbonyl",
    "The oxygen lone pair restores C=O. The bond to the leaving group breaks, releasing CH3O⁻."
   ],
   [
    "Proton transfer",
    "Methoxide takes a proton from the acid. The bond pair stays on O. This is one possible order of proton transfers."
   ],
   [
    "Ethanoate and methanol",
    "The original carbonyl oxygen is shown returning to C=O in this pathway."
   ]
  ],
  "key": "Proton transfer traps the product as a carboxylate.",
  "beyond": [
   "Acid workup gives ethanoic acid. Without that workup, write the salt."
  ]
 },
 "acyl-alcoholysis": {
  "title": "Making an ester from an acyl chloride",
  "example": "Ethanoyl chloride + methanol, pyridine",
  "height": 2157,
  "steps": [
   [
    "Addition to the carbonyl",
    "The O lone pair attacks carbon. The C=O π pair moves to oxygen, forming a tetrahedral intermediate."
   ],
   [
    "Re-form the carbonyl",
    "The oxygen lone pair restores C=O. The bond to the leaving group breaks, releasing Cl⁻."
   ],
   [
    "Proton transfer",
    "Pyridine takes a proton from the positively charged O. The bond pair stays on O. This is one possible order of proton transfers."
   ],
   [
    "Methyl ethanoate",
    "The original carbonyl oxygen is shown returning to C=O in this pathway."
   ]
  ],
  "key": "Methanol supplies the single-bonded ester oxygen.",
  "beyond": [
   "Pyridine captures acid. The drawing shows the direct alcohol attack pathway."
  ]
 },
 "acyl-ammonia": {
  "title": "Making an amide with ammonia",
  "example": "Ethanoyl chloride + excess ammonia",
  "height": 2113,
  "steps": [
   [
    "Addition to the carbonyl",
    "The N lone pair attacks carbon. The C=O π pair moves to oxygen, forming a tetrahedral intermediate."
   ],
   [
    "Re-form the carbonyl",
    "The oxygen lone pair restores C=O. The bond to the leaving group breaks, releasing Cl⁻."
   ],
   [
    "Proton transfer",
    "Ammonia takes a proton from the positively charged N. The bond pair stays on N. This is one possible order of proton transfers."
   ],
   [
    "Ethanamide",
    "The original carbonyl oxygen is shown returning to C=O in this pathway."
   ]
  ],
  "key": "Two ammonia molecules serve different roles.",
  "beyond": [
   "One nitrogen enters the amide. The other appears in ammonium chloride."
  ]
 },
 "acyl-amine": {
  "title": "Acylating a primary amine",
  "example": "Ethanoyl chloride + excess methylamine",
  "height": 2250,
  "steps": [
   [
    "Addition to the carbonyl",
    "The N lone pair attacks carbon. The C=O π pair moves to oxygen, forming a tetrahedral intermediate."
   ],
   [
    "Re-form the carbonyl",
    "The oxygen lone pair restores C=O. The bond to the leaving group breaks, releasing Cl⁻. With an acid anhydride, a carboxylate (RCOO⁻) leaves instead."
   ],
   [
    "Proton transfer",
    "Methylamine takes a proton from the positively charged N. The bond pair stays on N. Excess methylamine traps HCl here. With an acid chloride, pyridine can serve the same role, forming pyridinium chloride."
   ],
   [
    "N-methylethanamide",
    "The original carbonyl oxygen is shown returning to C=O in this pathway."
   ]
  ],
  "key": "The amine makes a new C–N bond at the acyl carbon.",
  "beyond": [
   "The product is less basic than methylamine because its lone pair can delocalise into C=O."
  ]
 }
};
