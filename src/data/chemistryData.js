export const LAB_EQUIPMENT = [
  {
    id: 'beaker',
    name: 'Beaker (250 mL)',
    shortName: 'Beaker',
    capacity: 250,
    description: 'Wide-mouthed cylindrical glass vessel with a pouring lip for mixing, stirring, and heating liquids.',
    bestFor: 'General mixing, heating solutions, and observing precipitates or color changes.',
    supportsHeat: true,
    graduations: ['50', '100', '150', '200'],
  },
  {
    id: 'conical-flask',
    name: 'Conical Flask (250 mL)',
    shortName: 'Conical Flask',
    capacity: 250,
    description: 'Erlenmeyer flask with a flat base and tapered neck that minimizes splashing while swirling.',
    bestFor: 'Titrations, gas preparation, and swirling mixtures safely.',
    supportsHeat: true,
    graduations: ['50', '100', '150', '200'],
  },
  {
    id: 'test-tube',
    name: 'Test Tube (25 mL)',
    shortName: 'Test Tube',
    capacity: 25,
    description: 'Slender borosilicate glass tube ideal for small-scale qualitative tests and indicator checks.',
    bestFor: 'Small-volume chemical tests, indicator color checks, and food tests.',
    supportsHeat: true,
    graduations: ['5', '10', '15', '20'],
  },
  {
    id: 'measuring-cylinder',
    name: 'Measuring Cylinder (100 mL)',
    shortName: 'Measuring Cylinder',
    capacity: 100,
    description: 'Tall graduated cylinder designed for accurately measuring liquid volumes at the bottom of the meniscus.',
    bestFor: 'Measuring exact volumes of liquids (do not heat directly over a flame).',
    supportsHeat: false,
    graduations: ['20', '40', '60', '80', '100'],
  },
];

export const CHEMICALS = [
  {
    id: 'hcl',
    name: 'Hydrochloric Acid',
    formula: 'HCl (aq)',
    category: 'Acids',
    color: 'rgba(219, 234, 254, 0.55)',
    solidColor: '#dbeafe',
    ph: 1.2,
    state: 'liquid',
    hazard: 'Corrosive',
    description: 'A strong mineral acid commonly used in neutralization and carbonate reactions.',
  },
  {
    id: 'vinegar',
    name: 'Ethanoic Acid (Vinegar)',
    formula: 'CH₃COOH (aq)',
    category: 'Acids',
    color: 'rgba(254, 249, 195, 0.55)',
    solidColor: '#fef08a',
    ph: 2.9,
    state: 'liquid',
    hazard: 'Irritant',
    description: 'A weak organic acid found in household vinegar.',
  },
  {
    id: 'naoh',
    name: 'Sodium Hydroxide',
    formula: 'NaOH (aq)',
    category: 'Bases',
    color: 'rgba(224, 231, 255, 0.55)',
    solidColor: '#e0e7ff',
    ph: 13.0,
    state: 'liquid',
    hazard: 'Corrosive',
    description: 'A strong alkali (soluble base) that neutralizes acids to form salt and water.',
  },
  {
    id: 'na2co3',
    name: 'Sodium Carbonate',
    formula: 'Na₂CO₃ (aq)',
    category: 'Bases',
    color: 'rgba(226, 232, 240, 0.65)',
    solidColor: '#e2e8f0',
    ph: 11.2,
    state: 'liquid',
    hazard: 'Irritant',
    description: 'An alkaline carbonate salt that reacts vigorously with acids to release CO₂ gas.',
  },
  {
    id: 'water',
    name: 'Distilled Water',
    formula: 'H₂O (l)',
    category: 'Neutral & Samples',
    color: 'rgba(186, 230, 253, 0.45)',
    solidColor: '#bae6fd',
    ph: 7.0,
    state: 'liquid',
    hazard: 'Safe',
    description: 'Pure neutral solvent (pH 7.0) used to dissolve substances and control tests.',
  },
  {
    id: 'starch',
    name: 'Starch Suspension',
    formula: '(C₆H₁₀O₅)ₙ',
    category: 'Neutral & Samples',
    color: 'rgba(241, 245, 249, 0.85)',
    solidColor: '#f1f5f9',
    ph: 7.0,
    state: 'liquid',
    hazard: 'Safe',
    description: 'Cloudy polysaccharide suspension extracted from plants like potatoes and maize.',
  },
  {
    id: 'cuso4',
    name: 'Copper(II) Sulfate',
    formula: 'CuSO₄ (aq)',
    category: 'Salts & Oxidizers',
    color: 'rgba(56, 189, 248, 0.78)',
    solidColor: '#0284c7',
    ph: 4.8,
    state: 'liquid',
    hazard: 'Harmful',
    description: 'Bright blue aqueous salt solution that forms a pale blue precipitate with alkalis.',
  },
  {
    id: 'h2o2',
    name: 'Hydrogen Peroxide',
    formula: 'H₂O₂ (aq)',
    category: 'Salts & Oxidizers',
    color: 'rgba(207, 250, 254, 0.55)',
    solidColor: '#cffafe',
    ph: 6.2,
    state: 'liquid',
    hazard: 'Oxidizer',
    description: 'Unstable peroxide that decomposes rapidly into water and oxygen gas with a catalyst.',
  },
  {
    id: 'mno2',
    name: 'Manganese(IV) Oxide',
    formula: 'MnO₂ (s)',
    category: 'Salts & Oxidizers',
    color: 'rgba(30, 41, 59, 0.92)',
    solidColor: '#1e293b',
    ph: 7.0,
    state: 'powder',
    hazard: 'Harmful',
    description: 'Black insoluble powder that acts as a catalyst for decomposing hydrogen peroxide.',
  },
  {
    id: 'phenolphthalein',
    name: 'Phenolphthalein',
    formula: 'C₂₀H₁₄O₄',
    category: 'Indicators',
    color: 'rgba(248, 250, 252, 0.5)',
    solidColor: '#f8fafc',
    ph: 7.0,
    state: 'indicator',
    hazard: 'Flammable',
    description: 'Acid-base indicator: colorless in acidic/neutral solutions and bright magenta-pink in alkalis.',
  },
  {
    id: 'litmus',
    name: 'Universal Indicator',
    formula: 'Indicator Mix',
    category: 'Indicators',
    color: 'rgba(34, 197, 94, 0.75)',
    solidColor: '#22c55e',
    ph: 7.0,
    state: 'indicator',
    hazard: 'Flammable',
    description: 'Full-spectrum pH indicator: red (strong acid), yellow (weak acid), green (neutral), blue/violet (alkali).',
  },
  {
    id: 'iodine',
    name: 'Iodine Solution',
    formula: 'I₂ / KI (aq)',
    category: 'Indicators',
    color: 'rgba(180, 83, 9, 0.82)',
    solidColor: '#b45309',
    ph: 6.8,
    state: 'indicator',
    hazard: 'Harmful',
    description: 'Yellow-brown reagent that turns deep blue-black in the presence of starch.',
  },
];

export const SANDBOX_PRESETS = [
  {
    id: 'preset-neutralization',
    title: 'Neutralization + Indicator',
    subtitle: 'HCl + NaOH + Phenolphthalein',
    equipment: 'conical-flask',
    chemicals: ['naoh', 'phenolphthalein', 'hcl'],
    heated: false,
  },
  {
    id: 'preset-carbonate',
    title: 'Acid + Carbonate Fizz',
    subtitle: 'HCl + Na₂CO₃ (CO₂ gas)',
    equipment: 'beaker',
    chemicals: ['hcl', 'na2co3'],
    heated: false,
  },
  {
    id: 'preset-oxygen',
    title: 'Oxygen Gas Preparation',
    subtitle: 'H₂O₂ + MnO₂ catalyst',
    equipment: 'conical-flask',
    chemicals: ['h2o2', 'mno2'],
    heated: false,
  },
  {
    id: 'preset-starch',
    title: 'Starch–Iodine Test',
    subtitle: 'Starch + Iodine Solution',
    equipment: 'test-tube',
    chemicals: ['starch', 'iodine'],
    heated: false,
  },
  {
    id: 'preset-precipitate',
    title: 'Copper Hydroxide Precipitate',
    subtitle: 'CuSO₄ + NaOH (Blue solid)',
    equipment: 'beaker',
    chemicals: ['cuso4', 'naoh'],
    heated: false,
  },
];

export function evaluateMixture(chemicalIds, isHeated = false) {
  const unique = [...new Set(chemicalIds)];
  if (unique.length === 0) {
    return {
      reactionId: null,
      title: 'Vessel is Empty',
      status: 'idle',
      liquidColor: 'rgba(226, 232, 240, 0.25)',
      ph: 7.0,
      temperature: isHeated ? 55 : 22,
      bubbles: false,
      bubbleColor: '#ffffff',
      steam: false,
      precipitate: null,
      equation: 'Select chemicals from the reagent shelf to begin.',
      explanation:
        'Choose a piece of laboratory glassware and click any chemical bottle to pour it into your vessel. Combine compatible reagents to observe real simulated chemistry.',
      observation: 'Waiting for reagents...',
      isCompatibleReaction: false,
    };
  }

  const has = (id) => unique.includes(id);
  const countOf = (id) => chemicalIds.filter((c) => c === id).length;

  // Base acid/base presence checks for reaction evaluation
  const hasStrongAcid = has('hcl');
  const hasWeakAcid = has('vinegar');
  const hasStrongBase = has('naoh');
  const hasWeakBase = has('na2co3');

  // 1. Hydrogen Peroxide + MnO2 Catalyst -> Oxygen preparation
  if (has('h2o2') && has('mno2')) {
    return {
      reactionId: 'oxygen-prep',
      title: 'Catalytic Decomposition of Hydrogen Peroxide',
      status: 'reaction',
      liquidColor: 'rgba(71, 85, 105, 0.78)',
      ph: 6.8,
      temperature: isHeated ? 68 : 34,
      bubbles: true,
      bubbleColor: '#e0f2fe',
      steam: isHeated,
      precipitate: { color: '#1e293b', label: 'MnO₂ catalyst (unchanged)' },
      equation: '2H₂O₂ (aq) —[MnO₂]→ 2H₂O (l) + O₂ (g) ↑',
      observation:
        'Rapid, vigorous effervescence occurs immediately as colorless oxygen gas (O₂) bubbles out of the dark mixture. The flask feels slightly warm.',
      explanation:
        'Manganese(IV) oxide (MnO₂) lowers the activation energy required to break down hydrogen peroxide into water and oxygen gas. Because MnO₂ is a catalyst, it speeds up the reaction without being chemically consumed.',
      isCompatibleReaction: true,
    };
  }

  // 2. Starch + Iodine -> Blue-black complex
  if (has('starch') && has('iodine')) {
    return {
      reactionId: 'starch-iodine',
      title: 'Positive Starch Test (Amylose–Iodine Complex)',
      status: 'reaction',
      liquidColor: isHeated ? 'rgba(180, 83, 9, 0.72)' : 'rgba(23, 37, 84, 0.94)',
      ph: 6.9,
      temperature: isHeated ? 78 : 23,
      bubbles: false,
      steam: isHeated,
      precipitate: null,
      equation: 'Starch (Amylose) + I₃⁻ (aq) ⇌ Deep Blue-Black Complex',
      observation: isHeated
        ? 'Heating unwinds the amylose helices, causing the deep blue-black color to fade back toward yellow-brown! Cooling restores the blue-black color.'
        : 'The yellow-brown iodine solution instantly turns an intense, unmistakable blue-black color.',
      explanation:
        'Triiodide ions (I₃⁻) in iodine solution slip inside the helical coils of amylose (a component of starch), creating a charge-transfer complex that absorbs light strongly and appears deep blue-black.',
      isCompatibleReaction: true,
    };
  }

  // 3. Copper(II) Sulfate + Sodium Hydroxide -> Blue Cu(OH)2 Precipitate
  if (has('cuso4') && has('naoh')) {
    return {
      reactionId: 'copper-precipitate',
      title: 'Precipitation of Copper(II) Hydroxide',
      status: 'reaction',
      liquidColor: 'rgba(56, 189, 248, 0.55)',
      ph: 10.5,
      temperature: isHeated ? 74 : 25,
      bubbles: false,
      steam: isHeated,
      precipitate: {
        color: isHeated ? '#1e293b' : '#0284c7',
        label: isHeated ? 'Black CuO precipitate (dehydrated)' : 'Pale blue Cu(OH)₂ gelatinous precipitate',
      },
      equation: isHeated
        ? 'Cu(OH)₂ (s) —[Heat]→ CuO (s) + H₂O (l)'
        : 'CuSO₄ (aq) + 2NaOH (aq) → Cu(OH)₂ (s) ↓ + Na₂SO₄ (aq)',
      observation: isHeated
        ? 'Heating the blue copper(II) hydroxide precipitate dehydrates it into black copper(II) oxide (CuO)!'
        : 'A thick, gelatinous pale-blue precipitate of insoluble copper(II) hydroxide immediately clouds the solution and settles at the bottom.',
      explanation:
        'This double displacement (precipitation) reaction exchanges ions between two soluble salts to produce insoluble copper(II) hydroxide. It is a classic qualitative test for Cu²⁺ ions.',
      isCompatibleReaction: true,
    };
  }

  // 4. Acid + Sodium Carbonate -> CO2 Effervescence
  if ((hasStrongAcid || hasWeakAcid) && hasWeakBase) {
    const isHCl = hasStrongAcid;
    return {
      reactionId: 'acid-carbonate',
      title: 'Acid–Carbonate Reaction (CO₂ Evolution)',
      status: 'reaction',
      liquidColor: has('litmus')
        ? 'rgba(234, 179, 8, 0.8)'
        : has('phenolphthalein')
          ? 'rgba(226, 232, 240, 0.5)'
          : 'rgba(219, 234, 254, 0.6)',
      ph: isHCl ? 6.4 : 6.8,
      temperature: isHeated ? 72 : 28,
      bubbles: true,
      bubbleColor: '#ffffff',
      steam: isHeated,
      precipitate: null,
      equation: isHCl
        ? '2HCl (aq) + Na₂CO₃ (aq) → 2NaCl (aq) + H₂O (l) + CO₂ (g) ↑'
        : '2CH₃COOH (aq) + Na₂CO₃ (aq) → 2CH₃COONa (aq) + H₂O (l) + CO₂ (g) ↑',
      observation:
        'Vigorous fizzing (effervescence) occurs as bubbles of carbon dioxide gas rush to the surface. If bubbled through limewater, this gas turns it milky white.',
      explanation:
        'Acids react with metal carbonates to produce a salt, water, and carbon dioxide gas. The carbonate ion (CO₃²⁻) accepts protons (H⁺) to form unstable carbonic acid (H₂CO₃), which immediately splits into H₂O and CO₂.',
      isCompatibleReaction: true,
    };
  }

  // 5. Acid + Sodium Hydroxide -> Neutralization
  if ((hasStrongAcid || hasWeakAcid) && hasStrongBase) {
    const acidCount = countOf('hcl') + countOf('vinegar');
    const baseCount = countOf('naoh');
    const isBalanced = acidCount === baseCount;
    const isExcessBase = baseCount > acidCount;
    const resultingPh = isBalanced ? 7.0 : isExcessBase ? 11.8 : 2.1;

    let color = 'rgba(219, 234, 254, 0.52)';
    if (has('phenolphthalein')) {
      color = isExcessBase ? 'rgba(236, 72, 153, 0.82)' : 'rgba(224, 242, 254, 0.45)';
    } else if (has('litmus')) {
      color = isBalanced
        ? 'rgba(34, 197, 94, 0.82)'
        : isExcessBase
          ? 'rgba(99, 102, 241, 0.85)'
          : 'rgba(239, 68, 68, 0.82)';
    }

    return {
      reactionId: 'acid-base-neutralization',
      title: isBalanced ? 'Complete Acid–Base Neutralization' : 'Acid–Base Reaction (Partial)',
      status: 'reaction',
      liquidColor: color,
      ph: resultingPh,
      temperature: isHeated ? 76 : 33,
      bubbles: false,
      steam: isHeated,
      precipitate: null,
      equation: hasStrongAcid
        ? 'HCl (aq) + NaOH (aq) → NaCl (aq) + H₂O (l)   (Exothermic)'
        : 'CH₃COOH (aq) + NaOH (aq) → CH₃COONa (aq) + H₂O (l)',
      observation: isBalanced
        ? `Temperature rises noticeably (exothermic)! The solution reaches pH 7.0 (neutral)${has('phenolphthalein') ? ' and phenolphthalein turns colorless at the endpoint.' : has('litmus') ? ' and Universal Indicator turns emerald green.' : '.'}`
        : isExcessBase
          ? `Heat is released, and excess NaOH keeps the mixture alkaline (pH ${resultingPh}). Add more acid to reach neutral pH 7.0!`
          : `Heat is released, and excess acid keeps the mixture acidic (pH ${resultingPh}). Add more NaOH to neutralize it!`,
      explanation:
        'Hydrogen ions (H⁺) from the acid combine with hydroxide ions (OH⁻) from the alkali to form neutral water molecules (H₂O), releasing heat energy (ΔH < 0) and leaving a dissolved salt.',
      isCompatibleReaction: true,
    };
  }

  // 6. Indicator Reactions (Phenolphthalein or Universal Indicator with Acid / Base / Water)
  if (has('phenolphthalein') && (hasStrongBase || hasWeakBase || hasStrongAcid || hasWeakAcid || has('water'))) {
    const alkaline = hasStrongBase || hasWeakBase;
    const acidic = hasStrongAcid || hasWeakAcid;
    const ph = hasStrongBase ? 13.0 : hasWeakBase ? 11.2 : hasStrongAcid ? 1.2 : hasWeakAcid ? 2.9 : 7.0;
    return {
      reactionId: alkaline ? 'indicator-phenol-base' : 'indicator-phenol-acid',
      title: alkaline ? 'Phenolphthalein Turns Magenta-Pink (Alkaline)' : 'Phenolphthalein Remains Colorless',
      status: 'reaction',
      liquidColor: alkaline ? 'rgba(236, 72, 153, 0.85)' : 'rgba(224, 242, 254, 0.48)',
      ph,
      temperature: isHeated ? 68 : 22,
      bubbles: false,
      steam: isHeated,
      precipitate: null,
      equation: alkaline
        ? 'H₂In (colorless) + 2OH⁻ (aq) ⇌ In²⁻ (bright pink) + 2H₂O (l)'
        : 'Phenolphthalein + Acidic/Neutral Solution → Colorless (pH < 8.2)',
      observation: alkaline
        ? 'The clear solution instantly flashes bright magenta-pink upon adding phenolphthalein!'
        : `The solution stays completely colorless, confirming it is ${acidic ? 'acidic' : 'neutral'} (below pH 8.2).`,
      explanation:
        'Phenolphthalein is a weak organic acid indicator whose molecular structure changes in alkaline conditions (pH > 8.2), shifting its light absorption to produce a vivid pink color.',
      isCompatibleReaction: true,
    };
  }

  if (has('litmus') && unique.length >= 2) {
    const ph = hasStrongAcid ? 1.2 : hasWeakAcid ? 2.9 : hasStrongBase ? 13.0 : hasWeakBase ? 11.2 : has('cuso4') ? 4.8 : 7.0;
    let color = 'rgba(34, 197, 94, 0.82)';
    let label = 'Neutral Green (pH 7)';
    if (ph <= 2.5) {
      color = 'rgba(239, 68, 68, 0.86)';
      label = 'Strong Acid Red (pH 1–2)';
    } else if (ph < 6.5) {
      color = 'rgba(249, 115, 22, 0.84)';
      label = 'Weak Acid Orange-Yellow (pH 3–5)';
    } else if (ph >= 12) {
      color = 'rgba(124, 58, 237, 0.88)';
      label = 'Strong Alkali Violet-Purple (pH 13)';
    } else if (ph > 8) {
      color = 'rgba(59, 130, 246, 0.85)';
      label = 'Weak Alkali Blue (pH 11)';
    }
    return {
      reactionId: `universal-ph-${Math.round(ph)}`,
      title: `Universal Indicator Test: ${label}`,
      status: 'reaction',
      liquidColor: color,
      ph,
      temperature: isHeated ? 68 : 22,
      bubbles: false,
      steam: isHeated,
      precipitate: null,
      equation: `Universal Indicator + Solution → ${label}`,
      observation: `The solution shifts smoothly to ${label.toLowerCase()}, indicating a pH of approximately ${ph.toFixed(1)}.`,
      explanation:
        'Universal indicator is a blend of several pH-sensitive dyes that displays a full rainbow of colors across the pH scale from 1 (deep red) through 7 (green) to 14 (deep violet).',
      isCompatibleReaction: true,
    };
  }

  // 7. Heating Hydrogen Peroxide alone (slow thermal decomposition)
  if (has('h2o2') && isHeated && unique.length === 1) {
    return {
      reactionId: 'h2o2-thermal',
      title: 'Thermal Decomposition of Hydrogen Peroxide',
      status: 'reaction',
      liquidColor: 'rgba(207, 250, 254, 0.6)',
      ph: 6.2,
      temperature: 75,
      bubbles: true,
      bubbleColor: '#ffffff',
      steam: true,
      precipitate: null,
      equation: '2H₂O₂ (aq) —[Heat]→ 2H₂O (l) + O₂ (g) ↑',
      observation: 'Gentle bubbles of oxygen gas and warm vapor form as heat speeds up the decomposition of H₂O₂.',
      explanation: 'Hydrogen peroxide naturally decomposes slowly; heating provides extra kinetic energy, though adding MnO₂ catalyst is much faster and safer.',
      isCompatibleReaction: true,
    };
  }

  // Default: Single chemical or non-reacting mixture
  const firstChem = CHEMICALS.find((c) => c.id === unique[0]);
  const avgPh =
    unique.reduce((sum, id) => {
      const chem = CHEMICALS.find((c) => c.id === id);
      return sum + (chem ? chem.ph : 7);
    }, 0) / unique.length;

  const isBoilingWater = isHeated && unique.every((id) => ['water', 'hcl', 'vinegar', 'naoh', 'starch'].includes(id));

  return {
    reactionId: null,
    title:
      unique.length === 1
        ? `${firstChem.name} Ready in Vessel`
        : isBoilingWater
          ? 'Heated Physical Mixture (No Chemical Reaction)'
          : 'Physical Mixture (No Visible Chemical Reaction)',
    status: unique.length === 1 ? 'ready' : 'no-reaction',
    liquidColor: firstChem.color,
    ph: Number(avgPh.toFixed(1)),
    temperature: isHeated ? 82 : 22,
    bubbles: isBoilingWater,
    bubbleColor: 'rgba(255,255,255,0.75)',
    steam: isHeated,
    precipitate: has('mno2') ? { color: '#1e293b', label: 'Insoluble MnO₂ powder settled' } : null,
    equation:
      unique.length === 1
        ? `${firstChem.formula} — Add a second compatible substance to react`
        : 'No chemical reaction under these conditions',
    observation:
      unique.length === 1
        ? `${firstChem.name} (${firstChem.formula}) has been added to your vessel. ${firstChem.description}`
        : isHeated
          ? 'The mixture warms up and releases vapor, but no new chemical substance is formed between these reagents.'
          : 'The substances mix physically without forming a new chemical product. Try combining an Acid + Base, Acid + Carbonate, H₂O₂ + MnO₂, Starch + Iodine, or CuSO₄ + NaOH!',
    explanation:
      unique.length === 1
        ? 'Select a second compatible chemical from the reagent shelf (or turn on the Bunsen burner) to observe a reaction.'
        : 'Not all chemicals react when mixed! A chemical reaction requires compatible reacting ions or molecules and sufficient activation energy.',
    isCompatibleReaction: false,
  };
}

export const GUIDED_EXPERIMENTS = [
  {
    id: 'acid-base-reactions',
    number: '01',
    title: 'Acid–Base Reactions',
    subtitle: 'Neutralization & Exothermic Heat Release',
    duration: '5 mins',
    difficulty: 'Beginner',
    accent: 'from-blue-600 to-indigo-600',
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    equation: 'HCl (aq) + NaOH (aq) → NaCl (aq) + H₂O (l)',
    objective:
      'Observe how a strong acid neutralizes a strong alkali to form a neutral salt solution (pH 7) while releasing heat energy.',
    safety: 'Wear safety goggles. Both HCl and NaOH are corrosive and can irritate skin and eyes.',
  },
  {
    id: 'acid-base-indicators',
    number: '02',
    title: 'Acid–Base Indicators',
    subtitle: 'Color Changes Across the pH Scale',
    duration: '6 mins',
    difficulty: 'Beginner',
    accent: 'from-indigo-600 to-purple-600',
    badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
    equation: 'Indicator + H⁺ / OH⁻ ⇌ Distinct Color Shift',
    objective:
      'Test common laboratory and everyday solutions using Litmus, Phenolphthalein, Methyl Orange, and Universal Indicator.',
    safety: 'Use a clean dropper for each indicator so reagent bottles are never contaminated.',
  },
  {
    id: 'separation-of-mixtures',
    number: '03',
    title: 'Separation of Mixtures',
    subtitle: 'Filtration, Evaporation & Distillation',
    duration: '7 mins',
    difficulty: 'Intermediate',
    accent: 'from-sky-600 to-blue-700',
    badgeColor: 'bg-sky-50 text-sky-700 border-sky-200',
    equation: 'Sand + NaCl (aq) → Sand (s) + NaCl (s) + H₂O (l)',
    objective:
      'Separate an insoluble solid (sand) and a dissolved solute (table salt) from water using physical separation methods.',
    safety: 'Allow heated evaporating dishes and flasks to cool before touching. Never boil to dryness violently.',
  },
  {
    id: 'preparation-of-oxygen',
    number: '04',
    title: 'Preparation of Oxygen',
    subtitle: 'Catalytic Decomposition & Glowing Splint Test',
    duration: '6 mins',
    difficulty: 'Intermediate',
    accent: 'from-violet-600 to-indigo-600',
    badgeColor: 'bg-violet-50 text-violet-700 border-violet-200',
    equation: '2H₂O₂ (aq) —[MnO₂]→ 2H₂O (l) + O₂ (g) ↑',
    objective:
      'Generate pure oxygen gas safely using hydrogen peroxide and manganese(IV) oxide catalyst, collect it over water, and confirm it with a glowing wooden splint.',
    safety: 'Keep flammable materials away from pure oxygen gas. Handle hydrogen peroxide with gloves.',
  },
  {
    id: 'testing-for-starch',
    number: '05',
    title: 'Testing for Starch',
    subtitle: 'Qualitative Iodine Food Test',
    duration: '4 mins',
    difficulty: 'Beginner',
    accent: 'from-blue-600 to-violet-600',
    badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    equation: 'Starch (Amylose) + I₂ / KI → Deep Blue-Black Complex',
    objective:
      'Use yellow-brown iodine solution to distinguish starch-rich foods from non-starch samples on a white spotting tile.',
    safety: 'Iodine solution stains skin and clothing permanently; avoid contact and wash hands thoroughly afterward.',
  },
];

export const INDICATOR_SAMPLES = [
  { id: 'hcl', name: 'Hydrochloric Acid', formula: 'HCl', ph: 1, nature: 'Strong Acid' },
  { id: 'lemon', name: 'Lemon Juice', formula: 'Citric Acid', ph: 2.4, nature: 'Weak Acid' },
  { id: 'water', name: 'Distilled Water', formula: 'H₂O', ph: 7, nature: 'Neutral' },
  { id: 'baking-soda', name: 'Baking Soda Soln.', formula: 'NaHCO₃', ph: 9, nature: 'Weak Alkali' },
  { id: 'naoh', name: 'Sodium Hydroxide', formula: 'NaOH', ph: 13.5, nature: 'Strong Alkali' },
];

export const INDICATORS_LIST = [
  {
    id: 'blue-litmus',
    name: 'Blue Litmus',
    getResult: (ph) =>
      ph < 7
        ? { color: '#ef4444', label: 'Turns Red', note: 'Blue litmus turns red in acidic solutions.' }
        : { color: '#3b82f6', label: 'Stays Blue', note: 'Blue litmus remains blue in neutral and alkaline solutions.' },
  },
  {
    id: 'red-litmus',
    name: 'Red Litmus',
    getResult: (ph) =>
      ph > 7
        ? { color: '#2563eb', label: 'Turns Blue', note: 'Red litmus turns blue in alkaline (basic) solutions.' }
        : { color: '#ef4444', label: 'Stays Red', note: 'Red litmus remains red in acidic and neutral solutions.' },
  },
  {
    id: 'phenolphthalein',
    name: 'Phenolphthalein',
    getResult: (ph) =>
      ph > 8.2
        ? { color: '#ec4899', label: 'Turns Bright Pink', note: 'Phenolphthalein turns bright pink/magenta in alkaline solutions (pH > 8.2).' }
        : { color: '#e2e8f0', label: 'Colorless', note: 'Phenolphthalein stays colorless in acidic and neutral solutions.' },
  },
  {
    id: 'methyl-orange',
    name: 'Methyl Orange',
    getResult: (ph) =>
      ph < 4.4
        ? { color: '#dc2626', label: 'Turns Red/Pink', note: 'Methyl orange is red in strong and moderate acids.' }
        : { color: '#facc15', label: 'Turns Yellow', note: 'Methyl orange turns golden-yellow in neutral and alkaline solutions.' },
  },
  {
    id: 'universal',
    name: 'Universal Indicator',
    getResult: (ph) => {
      if (ph <= 2) return { color: '#dc2626', label: 'Deep Red (pH 1)', note: 'Strong acid: high concentration of H⁺ ions.' };
      if (ph < 6.5) return { color: '#f97316', label: 'Orange (pH 2–4)', note: 'Weak acid: partially ionized in water.' };
      if (ph === 7) return { color: '#16a34a', label: 'Emerald Green (pH 7)', note: 'Neutral: equal concentration of H⁺ and OH⁻ ions.' };
      if (ph < 11) return { color: '#2563eb', label: 'Blue (pH 9)', note: 'Weak alkali: slightly alkaline solution.' };
      return { color: '#7c3aed', label: 'Deep Purple (pH 13–14)', note: 'Strong alkali: high concentration of OH⁻ ions.' };
    },
  },
];

export const STARCH_SAMPLES = [
  {
    id: 'potato',
    name: 'Potato Slice',
    hasStarch: true,
    baseColor: '#fef3c7',
    description: 'Root tuber rich in stored plant starch granules.',
    resultNote: 'Positive! Turns deep blue-black immediately because potatoes store abundant amylose starch.',
  },
  {
    id: 'bread',
    name: 'White Bread',
    hasStarch: true,
    baseColor: '#fde68a',
    description: 'Baked wheat flour containing high carbohydrate starch.',
    resultNote: 'Positive! Wheat flour is rich in starch, forming a dark blue-black complex with iodine.',
  },
  {
    id: 'rice',
    name: 'Cooked Rice',
    hasStarch: true,
    baseColor: '#f8fafc',
    description: 'Staple grain packed with starch polymers.',
    resultNote: 'Positive! Rice grains turn intensely blue-black on contact with iodine drops.',
  },
  {
    id: 'glucose',
    name: 'Glucose Solution',
    hasStarch: false,
    baseColor: '#e0f2fe',
    description: 'Simple monosaccharide sugar (C₆H₁₂O₆) dissolved in water.',
    resultNote: 'Negative! Remains yellow-brown. Glucose is a simple sugar, not a helical starch polymer.',
  },
  {
    id: 'egg-white',
    name: 'Egg White (Protein)',
    hasStarch: false,
    baseColor: '#fefce8',
    description: 'Albumin protein solution containing no starch.',
    resultNote: 'Negative! Remains yellow-brown. Proteins do not react with iodine (they require Biuret reagent).',
  },
  {
    id: 'water',
    name: 'Distilled Water',
    hasStarch: false,
    baseColor: '#dbeafe',
    description: 'Control sample containing pure H₂O only.',
    resultNote: 'Negative Control! Remains yellow-brown, confirming the iodine reagent itself is uncontaminated.',
  },
];
