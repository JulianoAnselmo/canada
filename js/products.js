/* ============================================
   CANADA PEPT — Product Data
   ============================================ */

const PRODUCTS = {
  semaglutida: {
    name: 'Semaglutida',
    category: 'peso',
    categoryLabel: 'Controle de Peso',
    description: 'Peptídeo agonista do receptor GLP-1, amplamente referenciado em estudos clínicos relacionados ao gerenciamento de peso corporal. Reconhecido por seu perfil de pesquisa robusto e documentação científica extensa, a Semaglutida é um dos compostos mais estudados em sua categoria.',
    highlights: [
      'Agonista do receptor GLP-1',
      'Ampla documentação científica',
      'Perfil de pesquisa consolidado',
      'Referência em sua categoria'
    ],
    variants: [
      { mg: 5, price: 600 },
      { mg: 10, price: 990 }
    ]
  },
  tirzepatida: {
    name: 'Tirzepatida',
    category: 'peso',
    categoryLabel: 'Controle de Peso',
    description: 'Composto peptídico de dupla ação com atuação simultânea em receptores GIP e GLP-1. Representa uma abordagem de pesquisa diferenciada no segmento de controle de composição corporal, com estudos clínicos em andamento e resultados publicados em periódicos de referência.',
    highlights: [
      'Dupla ação em receptores GIP e GLP-1',
      'Abordagem diferenciada de pesquisa',
      'Estudos clínicos publicados',
      'Perfil farmacológico documentado'
    ],
    variants: [
      { mg: 10, price: 410 },
      { mg: 20, price: 750 },
      { mg: 40, price: 1240 },
      { mg: 60, price: 1600 }
    ]
  },
  retatrutida: {
    name: 'Retatrutida',
    category: 'peso',
    categoryLabel: 'Controle de Peso',
    description: 'Peptídeo de tripla ação com atuação em receptores GLP-1, GIP e glucagon. Composto de nova geração no segmento de pesquisa em composição corporal, com perfil farmacológico em expansão e resultados promissores em estudos pré-clínicos e clínicos.',
    highlights: [
      'Tripla ação em receptores',
      'Composto de nova geração',
      'Perfil em expansão',
      'Pesquisa clínica ativa'
    ],
    variants: [
      { mg: 10, price: 710 },
      { mg: 20, price: 1250 },
      { mg: 30, price: 1540 }
    ]
  },
  'aod-9604': {
    name: 'AOD-9604',
    category: 'peso',
    categoryLabel: 'Controle de Peso',
    description: 'Fragmento modificado do hormônio de crescimento humano (aminoácidos 177-191), associado a pesquisas em metabolismo lipídico. Estudos indicam atuação em vias relacionadas à lipólise sem interferência nos níveis de IGF-1 ou insulina.',
    highlights: [
      'Fragmento modificado de GH',
      'Relacionado ao metabolismo lipídico',
      'Sem interferência em IGF-1',
      'Perfil de pesquisa documentado'
    ],
    variants: [
      { mg: 5, price: 355 },
      { mg: 10, price: 685 }
    ]
  },
  frag: {
    name: 'Frag 176-191',
    category: 'peso',
    categoryLabel: 'Controle de Peso',
    description: 'Fragmento peptídico correspondente à região 176-191 do hormônio de crescimento, associado a estudos em metabolismo de gordura. Representa uma das frações mais pesquisadas do GH no contexto de composição corporal.',
    highlights: [
      'Fragmento da região 176-191 do GH',
      'Associado ao metabolismo de gordura',
      'Fração amplamente pesquisada',
      'Documentação científica disponível'
    ],
    variants: [
      { mg: 5, price: 345 },
      { mg: 10, price: 665 }
    ]
  },
  'mots-c': {
    name: 'MOTS-c',
    category: 'metabolismo',
    categoryLabel: 'Metabolismo / Energia',
    description: 'Peptídeo derivado do genoma mitocondrial, associado à regulação metabólica e ativação de vias energéticas celulares. Estudos apontam para sua atuação na via AMPK e no metabolismo de glicose, representando uma área de pesquisa em crescimento.',
    highlights: [
      'Derivado do genoma mitocondrial',
      'Atuação na via AMPK',
      'Regulação do metabolismo de glicose',
      'Área de pesquisa emergente'
    ],
    variants: [
      { mg: 10, price: 400 },
      { mg: 40, price: 1400 }
    ]
  },
  'ss-31': {
    name: 'SS-31 (Elamipretide)',
    category: 'metabolismo',
    categoryLabel: 'Metabolismo / Energia',
    description: 'Peptídeo voltado ao suporte da função mitocondrial, com estudos em eficiência energética celular e proteção contra estresse oxidativo. Atua na membrana mitocondrial interna, associado à otimização da cadeia de transporte de elétrons.',
    highlights: [
      'Suporte à função mitocondrial',
      'Proteção contra estresse oxidativo',
      'Atua na membrana mitocondrial interna',
      'Estudos em eficiência energética'
    ],
    variants: [
      { mg: 10, price: 450 }
    ]
  },
  'slu-pp-332': {
    name: 'SLU-PP-332',
    category: 'metabolismo',
    categoryLabel: 'Metabolismo / Energia',
    description: 'Composto de pesquisa associado à ativação de vias miméticas de exercício via receptores ERR (Estrogen-Related Receptors). Estudos pré-clínicos sugerem atuação em vias metabólicas relacionadas à resistência e performance celular.',
    highlights: [
      'Ativação de vias miméticas de exercício',
      'Atua via receptores ERR',
      'Pesquisa em performance celular',
      'Composto de investigação ativa'
    ],
    variants: [
      { mg: 5, price: 470 }
    ]
  },
  'ghk-cu': {
    name: 'GHK-Cu',
    category: 'regeneracao',
    categoryLabel: 'Regeneração / Recuperação',
    description: 'Peptídeo de cobre presente naturalmente no plasma humano, com estudos extensos em regeneração tecidual, remodelação de colágeno e suporte à recuperação. Pesquisas indicam atuação em mais de 4.000 genes relacionados a processos de reparo e remodelação.',
    highlights: [
      'Peptídeo de cobre natural',
      'Estudos em regeneração tecidual',
      'Remodelação de colágeno',
      'Ampla base de pesquisa'
    ],
    variants: [
      { mg: 50, price: 290 },
      { mg: 100, price: 450 }
    ]
  },
  klow: {
    name: 'KLOW',
    category: 'regeneracao',
    categoryLabel: 'Regeneração / Recuperação',
    description: 'Blend exclusivo combinando BPC-157 (10mg), TB-500 (10mg), GHK-Cu (50mg) e KPV (10mg) em formulação única de 80mg. Composição desenvolvida para pesquisa em sinergia de peptídeos associados a processos de recuperação e regeneração tecidual.',
    highlights: [
      'Blend exclusivo de 4 peptídeos',
      'BPC-157 + TB-500 + GHK-Cu + KPV',
      'Formulação sinérgica',
      'Foco em recuperação e regeneração'
    ],
    variants: [
      { mg: 80, price: 990 }
    ]
  },
  'ipamorelin-cjc1295': {
    name: 'Ipamorelin 5mg + CJC-1295 s/ DAC 5mg',
    category: 'gh',
    categoryLabel: 'GH / Performance',
    description: 'Combinação peptídica clássica para estímulo do eixo GH, reunindo Ipamorelin (secretagogo seletivo) e CJC-1295 sem DAC (análogo de GHRH). Amplamente referenciada em protocolos de pesquisa por seu perfil complementar de atuação.',
    highlights: [
      'Combinação sinérgica de 2 peptídeos',
      'Ipamorelin: secretagogo seletivo de GH',
      'CJC-1295: análogo de GHRH',
      'Perfil de pesquisa consolidado'
    ],
    variants: [
      { mg: 10, price: 480 }
    ]
  },
  hexarelin: {
    name: 'Hexarelin',
    category: 'gh',
    categoryLabel: 'GH / Performance',
    description: 'Secretagogo de hormônio de crescimento com atuação via receptores de grelina (GHS-R1a). Reconhecido por seu perfil potente de estímulo ao GH e documentação científica extensa em estudos pré-clínicos e clínicos.',
    highlights: [
      'Secretagogo potente de GH',
      'Atua via receptores de grelina',
      'Documentação científica extensa',
      'Estudos clínicos publicados'
    ],
    variants: [
      { mg: 5, price: 520 }
    ]
  },
  tesamorelin: {
    name: 'Tesamorelin',
    category: 'gh',
    categoryLabel: 'GH / Performance',
    description: 'Análogo sintético do GHRH (Growth Hormone-Releasing Hormone) com perfil clínico bem documentado. Um dos poucos peptídeos de sua categoria com aprovação regulatória em contextos específicos, representando alto nível de evidência científica.',
    highlights: [
      'Análogo sintético de GHRH',
      'Perfil clínico bem documentado',
      'Alto nível de evidência científica',
      'Referências em periódicos de impacto'
    ],
    variants: [
      { mg: 10, price: 550 },
      { mg: 20, price: 990 }
    ]
  },
  'cjc1295-sem-dac': {
    name: 'CJC-1295 sem DAC',
    category: 'gh',
    categoryLabel: 'GH / Performance',
    description: 'Análogo de GHRH de meia-vida curta, também conhecido como Mod GRF 1-29. Utilizado em protocolos de pesquisa para estímulo pulsátil do eixo somatotrópico, mimetizando o padrão fisiológico de liberação de GH.',
    highlights: [
      'Análogo de GHRH (Mod GRF 1-29)',
      'Meia-vida curta e pulsátil',
      'Mimetiza padrão fisiológico',
      'Amplamente utilizado em pesquisa'
    ],
    variants: [
      { mg: 10, price: 500 }
    ]
  },
  'ghrp-6': {
    name: 'GHRP-6',
    category: 'gh',
    categoryLabel: 'GH / Performance',
    description: 'Peptídeo liberador de hormônio de crescimento com atuação via receptores de secretagogos de GH (GHS-R). Um dos primeiros GHRPs desenvolvidos, com perfil de pesquisa amplo e bem estabelecido na literatura científica.',
    highlights: [
      'Peptídeo liberador de GH clássico',
      'Atua via receptores GHS-R',
      'Perfil de pesquisa bem estabelecido',
      'Ampla literatura científica'
    ],
    variants: [
      { mg: 10, price: 390 }
    ]
  },
  semax: {
    name: 'Semax',
    category: 'neuro',
    categoryLabel: 'Neuro / Foco',
    description: 'Neuropeptídeo sintético derivado do fragmento ACTH(4-10), com estudos em função cognitiva, neuroproteção e modulação de fatores neurotróficos como o BDNF. Desenvolvido e pesquisado extensivamente no contexto de neurociência.',
    highlights: [
      'Derivado do fragmento ACTH(4-10)',
      'Estudos em função cognitiva',
      'Modulação de BDNF',
      'Pesquisa extensa em neurociência'
    ],
    variants: [
      { mg: 10, price: 420 }
    ]
  },
  selank: {
    name: 'Selank',
    category: 'neuro',
    categoryLabel: 'Neuro / Foco',
    description: 'Peptídeo sintético derivado da tuftsina, com estudos em regulação de ansiedade e modulação de neurotransmissores. Pesquisas indicam atuação em sistemas GABAérgicos e serotonérgicos, com perfil ansiolítico documentado.',
    highlights: [
      'Derivado da tuftsina',
      'Regulação de ansiedade',
      'Modulação GABAérgica e serotonérgica',
      'Perfil ansiolítico documentado'
    ],
    variants: [
      { mg: 10, price: 440 }
    ]
  },
  dsip: {
    name: 'DSIP',
    category: 'neuro',
    categoryLabel: 'Neuro / Foco',
    description: 'Delta Sleep-Inducing Peptide — peptídeo associado à regulação do ciclo de sono e modulação do ritmo circadiano. Estudos indicam atuação em mecanismos de indução do sono de ondas lentas (delta) e regulação neuroendócrina.',
    highlights: [
      'Regulação do ciclo de sono',
      'Modulação do ritmo circadiano',
      'Indução do sono de ondas lentas',
      'Regulação neuroendócrina'
    ],
    variants: [
      { mg: 5, price: 300 }
    ]
  }
};
