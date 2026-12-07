export const PRODUCT_CATEGORIES = [
  {
    id: 'boiler',
    name: 'Boiler Chemicals',
    shortName: 'Boiler',
    badge: 'BC Series',
    tagline: 'Scale, corrosion, dissolved oxygen & condensate line protection',
    description:
      'Complete internal boiler water treatment for raw bore water, softened water, RO feed, coil-type, low, medium, and high-pressure steam boilers.',
    accent: '#0284c7',
    gradient: 'from-sky-500 to-blue-700',
  },
  {
    id: 'cooling-tower',
    name: 'Cooling Tower Chemicals',
    shortName: 'Cooling Tower',
    badge: 'CT Series',
    tagline: 'Antiscalants, multi-metal corrosion inhibitors, dispersants & biocides',
    description:
      'Open recirculating cooling water programs engineered to prevent calcium scaling, multi-metal corrosion, bio-fouling, algae, and microbial-induced corrosion.',
    accent: '#0ea5e9',
    gradient: 'from-cyan-500 to-sky-700',
  },
  {
    id: 'chilling-plant',
    name: 'Chilling Plant (Closed Systems)',
    shortName: 'Chilling Plant',
    badge: 'CT-808',
    tagline: 'Nitrite-based closed-loop scale & corrosion control',
    description:
      'Specialized closed-circuit treatment for HVAC chillers, internal combustion engines, and chilled water loops to maximize heat transfer.',
    accent: '#06b6d4',
    gradient: 'from-teal-500 to-cyan-700',
  },
  {
    id: 'ro-antiscalant',
    name: 'R.O. Plant Antiscalant Chemicals',
    shortName: 'RO Antiscalants',
    badge: 'RC Series',
    tagline: 'Potable ANSI/NSF-60, high-silica & general membrane protection',
    description:
      'Proprietary liquid antiscalants and dispersants protecting cellulose acetate and thin-film composite RO membranes from silica, carbonate, and sulfate scaling.',
    accent: '#2563eb',
    gradient: 'from-blue-500 to-indigo-700',
  },
  {
    id: 'ro-membrane',
    name: 'R.O. Membrane Cleaning Chemicals',
    shortName: 'RO Cleaning',
    badge: 'MC / CC / DC',
    tagline: 'Low-pH, high-pH, bio-fouling cleaners, chlorination & de-chlorination',
    description:
      'Non-foaming CIP cleaners and pretreatment chemicals for restoring RO permeate flux and protecting membranes from mineral scale, organic soil, and bio-fouling.',
    accent: '#3b82f6',
    gradient: 'from-indigo-500 to-blue-700',
  },
  {
    id: 'descaling',
    name: 'Descaling Chemicals',
    shortName: 'Descaling',
    badge: 'DS Series',
    tagline: 'Liquid & powder inhibited descalents for boilers & heat exchangers',
    description:
      'Heavy-duty inhibited descaling compounds formulated for mild steel, stainless steel, copper, and multi-metal heat-transfer equipment.',
    accent: '#0369a1',
    gradient: 'from-sky-600 to-slate-800',
  },
  {
    id: 'fuel-additives',
    name: 'Fuel Additives',
    shortName: 'Fuel Additives',
    badge: 'FS Series',
    tagline: 'Furnace oil, coal-fired, LDO & HSD combustion catalysts',
    description:
      'Fireside and fuel-side treatment additives that reduce soot, slagging, unburnt hydrocarbons, excess air, and burner fouling while improving thermal yield.',
    accent: '#0891b2',
    gradient: 'from-amber-500 to-orange-700',
  },
  {
    id: 'etp-evaporator',
    name: 'ETP & Evaporator Chemicals',
    shortName: 'ETP & Evaporator',
    badge: 'DFC / EA',
    tagline: 'Silicon & non-silicon defoamers and industrial evaporator antiscalants',
    description:
      'High-performance foam control for aerobic/anaerobic ETPs and polymeric evaporator antiscalants for zero-liquid-discharge (ZLD) and wastewater systems.',
    accent: '#0d9488',
    gradient: 'from-teal-500 to-emerald-700',
  },
  {
    id: 'stp-testing',
    name: 'STP Chemicals & Water Testing Kits',
    shortName: 'STP & Testing',
    badge: 'STP / Kits',
    tagline: 'Coagulants, flocculants, biocultures, odor control & field test kits',
    description:
      'Complete Sewage Treatment Plant chemical range (PAC, Alum, NaOCl, Biocultures, Polyelectrolytes, pH Adjusters) plus rapid on-site Water Testing Kits.',
    accent: '#059669',
    gradient: 'from-emerald-500 to-teal-700',
  },
];

export const PRODUCTS = [
  // BOILER CHEMICALS
  {
    code: 'INTECH BC-411',
    categoryId: 'boiler',
    subCategory: 'Antiscalants',
    application: 'Raw / Bore Feed Water',
    summary:
      'Multipurpose product for controlling scale formation and corrosion in steam generation systems, specially designed for raw water treatment where bore water is used as feed water.',
  },
  {
    code: 'INTECH BC-412',
    categoryId: 'boiler',
    subCategory: 'Antiscalants',
    application: 'Softener Feed Water',
    summary:
      'Multipurpose product for controlling scale formation, corrosion, and improving sludge condition, specially designed for soft water treatment where softened water is used as feed water.',
  },
  {
    code: 'INTECH BC-413',
    categoryId: 'boiler',
    subCategory: 'Antiscalants',
    application: 'RO Feed Water',
    summary:
      'Multipurpose polyphosphate-based product for controlling scale formation and corrosion in the boiler. Also works as a sludge conditioner and is designed for boiler RO feed water treatment.',
  },
  {
    code: 'INTECH BC-419',
    categoryId: 'boiler',
    subCategory: 'Antiscalants',
    application: 'Coil-Type, Low & Medium Pressure Boilers',
    summary:
      'Recommended for coil-type boilers and specially designed for low and medium pressure boilers. Controls scale and corrosion while aiding scale control through sludge conditioning.',
  },
  {
    code: 'INTECH BC-424P',
    categoryId: 'boiler',
    subCategory: 'Antiscalants',
    application: 'Boiler Tubes & Drum Systems',
    summary:
      'Phosphate-based boiler water treatment chemical containing a synthetic polymeric sludge conditioner that controls scale and sludge deposits on boiler tubes.',
  },
  {
    code: 'INTECH BC-416',
    categoryId: 'boiler',
    subCategory: 'Oxygen Scavengers',
    application: 'Dissolved Oxygen Control',
    summary:
      'Powerful catalyzed instant oxygen scavenger recommended for controlling corrosion caused by dissolved oxygen and other corrosive gases.',
  },
  {
    code: 'INTECH BC-451',
    categoryId: 'boiler',
    subCategory: 'Oxygen Scavengers',
    application: 'High-Pressure Boilers & Condensate Lines',
    summary:
      'Instant oxygen scavenger that also protects condensate return lines via filming amines. Recommended for high-pressure boilers to control total steam system corrosion without adding solids.',
  },
  {
    code: 'INTECH BC-417',
    categoryId: 'boiler',
    subCategory: 'Sludge Conditioners',
    application: 'Low & Medium Pressure Boilers',
    summary:
      'Powerful synthetic-polymer sludge conditioner for low and medium pressure boilers that maintains clean heat-transfer surfaces by dispersing formed sludge.',
  },
  {
    code: 'INTECH BC-418',
    categoryId: 'boiler',
    subCategory: 'Sludge Conditioners',
    application: 'Industrial Steam Boilers',
    summary:
      'Specialized polymeric sludge conditioning formulation for dispersing suspended hardness salts and keeping boiler internals free of baked-on deposits.',
  },
  {
    code: 'INTECH BC-415',
    categoryId: 'boiler',
    subCategory: 'pH Boosters',
    application: 'Feed Water Tank, Lines & Pump',
    summary:
      'Alkaline liquid formulation designed to increase and maintain alkalinity and pH in boiler feed water while reducing corrosion in feed water tanks, lines, and pumps.',
  },
  {
    code: 'INTECH BC-421',
    categoryId: 'boiler',
    subCategory: 'pH Boosters',
    application: 'Feed Water & Condensate Recovery',
    summary:
      'Unique blend of alkalinity builder and polymeric sludge conditioner designed to maintain feed water pH and protect the boiler system from solids carryover in condensate recovery.',
  },
  {
    code: 'INTECH BC-453',
    categoryId: 'boiler',
    subCategory: 'Condensate Treatment (pH Booster)',
    application: 'Condensate Return Lines',
    summary:
      'Volatile polyamine-based treatment product that enhances boiler water pH and protects condensate return lines against scale and corrosion by neutralizing carbonic acid.',
  },
  {
    code: 'INTECH BC-456',
    categoryId: 'boiler',
    subCategory: 'Condensate Treatment',
    application: 'Steam & Condensate Circuits',
    summary:
      'Dedicated condensate line treatment chemical formulated to neutralize acidic condensate and prevent return-line metal wastage.',
  },
  {
    code: 'INTECH BC-457',
    categoryId: 'boiler',
    subCategory: 'Condensate Treatment',
    application: 'High-Recovery Condensate Systems',
    summary:
      'Advanced condensate protection blend providing uniform distribution across long steam and condensate return networks.',
  },

  // COOLING TOWER CHEMICALS
  {
    code: 'INTECH CT-825',
    categoryId: 'cooling-tower',
    subCategory: 'Antiscalants',
    application: 'Multi-Metal Cooling Systems',
    summary:
      'Multipurpose antiscalant product for controlling scale formation and corrosion in cooling water systems, highly effective across multi-metal metallurgy.',
  },
  {
    code: 'INTECH CT-825P',
    categoryId: 'cooling-tower',
    subCategory: 'Antiscalant & Corrosion Inhibitor',
    application: 'MS, AB & Copper Heat Exchangers',
    summary:
      'Poly/organic phosphate and zinc-based formulation that sequesters scale-forming calcium, prevents suspended solids settling on heat exchangers, and protects MS, Admiralty Brass, and copper.',
  },
  {
    code: 'INTECH CT-826',
    categoryId: 'cooling-tower',
    subCategory: 'Corrosion Inhibitor',
    application: 'Copper & Copper Alloy Systems',
    summary:
      'Multipurpose scale and corrosion inhibitor for cooling systems, specifically recommended where copper and copper alloys are present as contact parts.',
  },
  {
    code: 'INTECH CT-803',
    categoryId: 'cooling-tower',
    subCategory: 'De-Alkaliser',
    application: 'Recirculation Water pH Control',
    summary:
      'De-alkaliser for controlling and stabilizing pH in cooling tower recirculation water, managing system alkalinity, reducing scale formation, and improving biocide activity.',
  },
  {
    code: 'INTECH CT-824',
    categoryId: 'cooling-tower',
    subCategory: 'Scale Dispersants',
    application: 'Metallic & Non-Metallic Fouling',
    summary:
      'Non-ionic dispersant blend designed to disperse biological and non-biological growths in recirculating cooling systems while enhancing biocide and chlorination effectiveness.',
  },
  {
    code: 'INTECH CT-831',
    categoryId: 'cooling-tower',
    subCategory: 'Bio-Dispersant',
    application: 'Open & Closed Cooling Systems',
    summary:
      'Broad-spectrum, low-foaming bio-dispersant effective across a wide pH range for controlling algae, deposits, and iron/sulfate-reducing bacteria by penetrating biomass.',
  },
  {
    code: 'INTECH CT-805',
    categoryId: 'cooling-tower',
    subCategory: 'Non-Oxidising Biocides',
    application: 'Bacteria & Slime Control (Alkaline pH)',
    summary:
      'Non-oxidizing antimicrobial agent suited for controlling bacteria and slimes in industrial applications, especially effective against microbial-induced corrosion at alkaline pH.',
  },
  {
    code: 'INTECH CT-806',
    categoryId: 'cooling-tower',
    subCategory: 'Non-Oxidising Biocides',
    application: 'Open Recirculating Systems',
    summary:
      'Non-oxidizing microbiocide recommended for open recirculating cooling systems to control bacteria and algae with both fast knockdown and gradual dislodgment of bacterial fouling.',
  },
  {
    code: 'INTECH CT-806P',
    categoryId: 'cooling-tower',
    subCategory: 'Oxidising Biocides',
    application: 'Cooling Ponds (Powder Grade)',
    summary:
      'Powerful powder-grade oxidizing biocide formulated for controlling algae, fungi, and biological fouling in cooling ponds.',
  },
  {
    code: 'INTECH CT-857',
    categoryId: 'cooling-tower',
    subCategory: 'Oxidising Biocides',
    application: 'Open Recirculating Systems',
    summary:
      'Ammonia-based oxidizing biocide recommended for open recirculating cooling systems to control algae, fungus, and bacteria with fast and sustained dislodgment action.',
  },

  // CHILLING PLANT
  {
    code: 'INTECH CT-808',
    categoryId: 'chilling-plant',
    subCategory: 'Scale & Corrosion Controller',
    application: 'Chilled Water Circuits & IC Engines',
    summary:
      'Multipurpose nitrite-based product recommended for protecting closed cooling water systems such as chilled water circuits and internal combustion engines against corrosion, scale, and deposits while improving heat transfer.',
  },

  // R.O. PLANT ANTISCALANTS
  {
    code: 'INTECH RC-907',
    categoryId: 'ro-antiscalant',
    subCategory: 'Potable Water RO Antiscalant',
    application: 'Drinking Water RO (ANSI/NSF 60)',
    summary:
      'Special-purpose antiscalant and dispersant highly effective on silica, calcium carbonate, calcium sulfate, and barium sulfate. Complies with UL classification for drinking water additives (ANSI/NSF Standard 60).',
  },
  {
    code: 'INTECH RC-908',
    categoryId: 'ro-antiscalant',
    subCategory: 'High Silica RO Antiscalant',
    application: 'High-Silica Potable RO Systems',
    summary:
      'Dispersive polymer-based antiscalant engineered for high silica, calcium carbonate, and sulfate salts in potable RO systems, containing a preservative to prevent microbiological growth during storage.',
  },
  {
    code: 'INTECH RC-909',
    categoryId: 'ro-antiscalant',
    subCategory: 'Regular / General RO Antiscalant',
    application: 'Cellulose Acetate & Thin-Film Membranes',
    summary:
      'Proprietary liquid antiscalant designed to stabilize hardness, prevent crust formation, inhibit silica, sulfate, and carbonate scales, and disperse colloidal particles.',
  },

  // R.O. MEMBRANE CLEANING
  {
    code: 'INTECH MC-534',
    categoryId: 'ro-membrane',
    subCategory: 'Low pH Membrane Cleaner',
    application: 'Mineral Scale Removal (up to 120°F)',
    summary:
      'Stable, non-foaming, surfactant-free acidic compound specifically designed for RO membrane cleaning, effective on common mineral scales at temperatures up to 120°F.',
  },
  {
    code: 'INTECH MC-535',
    categoryId: 'ro-membrane',
    subCategory: 'High pH Membrane Cleaner',
    application: 'Organic Soil & Silt Removal',
    summary:
      'Non-chlorinated, surfactant-free alkaline cleaner with strong soil-suspending characteristics. Designed for low-pressure, high-flow CIP cleaning at temperatures up to 120°F without foam.',
  },
  {
    code: 'INTECH MC-536',
    categoryId: 'ro-membrane',
    subCategory: 'Bio-Fouling Membrane Cleaner',
    application: 'Bacteria & Biofoulant Removal (3% Solution)',
    summary:
      'Anionic surfactant-based buffered cleaner formulated to attack and remove common biofoulant bacteria from RO membranes across varying water and soil conditions.',
  },
  {
    code: 'INTECH CC-537',
    categoryId: 'ro-membrane',
    subCategory: 'Chlorination Chemicals',
    application: 'RO Pretreatment Disinfection',
    summary:
      'Pretreatment chlorination chemical designed for microbiological control in raw water storage and upstream filtration ahead of membrane systems.',
  },
  {
    code: 'INTECH DC-538',
    categoryId: 'ro-membrane',
    subCategory: 'De-Chlorination Chemicals',
    application: 'Membrane Oxidation Protection',
    summary:
      'Fast-acting de-chlorination chemical to neutralize free chlorine before RO membranes, preventing irreversible polyamide membrane oxidation.',
  },

  // DESCALING CHEMICALS
  {
    code: 'INTECH DS-656L',
    categoryId: 'descaling',
    subCategory: 'Descaling Compound (Liquid Grade)',
    application: 'MS & SS Steels — Heat Exchangers & Boilers',
    summary:
      'Powerful liquid blend of descalents, corrosion inhibitors, and detergents for safely removing scale and corrosion products from MS & SS heat exchangers, boilers, and cooling systems.',
  },
  {
    code: 'INTECH DS-656P',
    categoryId: 'descaling',
    subCategory: 'Descaling Compound (Powder Grade)',
    application: 'Copper, Alloys, Compressors & Cooling Towers',
    summary:
      'Powerful powder-grade descalent compound formulated for safe scale removal from copper, non-ferrous alloys, cooling towers, compressors, boilers, and heat exchangers.',
  },

  // FUEL ADDITIVES
  {
    code: 'INTECH FS-809',
    categoryId: 'fuel-additives',
    subCategory: 'Furnace Oil Treatment',
    application: 'Furnace Oil Boilers & Heaters',
    summary:
      'Liquid blend of detergents, combustion catalysts, surface-tension reducers, oxidation inhibitors, and deposit modifiers. Easily miscible and compatible with all varieties of furnace oil.',
  },
  {
    code: 'INTECH FS-819',
    categoryId: 'fuel-additives',
    subCategory: 'Coal-Fired Treatment',
    application: 'Coal / Husk / Bark Fired Boilers',
    summary:
      'Non-explosive powdered fireside additive for coal, husk, and bark-fired steam boilers and coke/tar open hearth checkers. Improves combustion and reduces hard slag build-up, metal corrosion, and refractory deterioration.',
  },
  {
    code: 'INTECH FS-849',
    categoryId: 'fuel-additives',
    subCategory: 'LDO Treatment',
    application: 'Light Diesel Oil Systems',
    summary:
      'Dedicated Light Diesel Oil (LDO) fuel additive formulated to stabilize stored fuel, disperse sludge, and promote cleaner, more complete combustion.',
  },
  {
    code: 'INTECH FS-859',
    categoryId: 'fuel-additives',
    subCategory: 'HSD Treatment',
    application: 'Distillate Fuel Oil (HSD)',
    summary:
      'Distillate fuel oil additive controlling soot and unburnt hydrocarbons, reducing excess air, improving flame homogeneity, preventing burner/fuel-line clogging, and catalyzing oxidation of existing carbon deposits.',
  },

  // ETP & EVAPORATOR
  {
    code: 'INTECH DFC-829',
    categoryId: 'etp-evaporator',
    subCategory: 'Defoaming Chemical (Non-Silicon)',
    application: 'Aerobic & Anaerobic ETP',
    summary:
      'High-performance non-silicon defoaming chemical developed for Effluent Treatment Plants (ETP) to rapidly eliminate foam in aerobic and anaerobic processes without membrane or downstream interference.',
  },
  {
    code: 'INTECH DFC-829S',
    categoryId: 'etp-evaporator',
    subCategory: 'Defoaming Chemical (Silicon Based)',
    application: 'ETP & Industrial Processing',
    summary:
      'Silicon-based defoaming product for controlling persistent foam in Effluent Treatment Plants (ETP) and wide-ranging industrial processing applications across aerobic and anaerobic conditions.',
  },
  {
    code: 'INTECH EA-522',
    categoryId: 'etp-evaporator',
    subCategory: 'Evaporator Antiscalant',
    application: 'Industrial & Wastewater Evaporators',
    summary:
      'Aqueous solution of polymeric dispersants and antifouling agents developed for industrial and wastewater evaporators to prevent calcium sulfate, carbonate, salt scaling, and silica precipitation on heat exchangers.',
  },

  // STP & TESTING KITS
  {
    code: 'STP Chemical Range',
    categoryId: 'stp-testing',
    subCategory: 'Sewage Treatment Plant (STP)',
    application: 'Municipal & Industrial STPs',
    summary:
      'Complete STP chemical portfolio: Poly Aluminum Chloride (PAC), Ferrous Sulfate / Alum, Sodium Hypochlorite (NaOCl), Defoamers, Biocultures (Bacterial Enzymes), pH Adjusters (Lime, Caustic Soda, Sulfuric Acid), Odor Control Chemicals, and Cationic/Anionic Polyelectrolytes.',
  },
  {
    code: 'Water Testing Kits',
    categoryId: 'stp-testing',
    subCategory: 'Field Analytical Kits',
    application: 'On-Site Water Quality Monitoring',
    summary:
      'Rapid, accurate field testing kits for monitoring hardness, pH, alkalinity, chlorides, dissolved oxygen, sulfite, phosphate, and silica in boiler, cooling, RO, and wastewater plants.',
  },
];

const CATEGORY_ORDER = new Map(PRODUCT_CATEGORIES.map((c, idx) => [c.id, idx]));
const DEFAULT_PRODUCT_ORDER = new Map(PRODUCTS.map((p, idx) => [p.code, idx]));

/**
 * Sort products sequentially by category order, then curated catalog order, then code.
 */
export function sortProductsByCategory(list = []) {
  return [...list].sort((a, b) => {
    const catA = CATEGORY_ORDER.has(a.categoryId) ? CATEGORY_ORDER.get(a.categoryId) : Number.MAX_SAFE_INTEGER;
    const catB = CATEGORY_ORDER.has(b.categoryId) ? CATEGORY_ORDER.get(b.categoryId) : Number.MAX_SAFE_INTEGER;
    if (catA !== catB) return catA - catB;

    const defA = DEFAULT_PRODUCT_ORDER.has(a.code) ? DEFAULT_PRODUCT_ORDER.get(a.code) : Number.MAX_SAFE_INTEGER;
    const defB = DEFAULT_PRODUCT_ORDER.has(b.code) ? DEFAULT_PRODUCT_ORDER.get(b.code) : Number.MAX_SAFE_INTEGER;
    if (defA !== defB) return defA - defB;

    return String(a.code || '').localeCompare(String(b.code || ''), undefined, { numeric: true });
  });
}

