import {
  MapPin,
  Baby,
  User,
  HeartPulse,  
  Stethoscope,
  Activity,  
  FileText,  
  Info,
  Syringe,
  ScanHeart,
  SquareActivity,
} from "lucide-react";

export type Grupo = {
  id: string;
  label: string;
  icon: any;
  columnas: string[];
  subgrupos?: SubGrupo[];
};

export type SubGrupo = {
  id: string;
  label: string;
  columnas: string[];
};

export const GRUPOS: Grupo[] = [
  {
    id: "ubicacion",
    label: "Ubicación",
    icon: MapPin,
    columnas: [
      "Ubigeo",
      "Renaes",
      "provincia ",
      "Distrito",
      "Distrito_FED",
      "Juntos&CunaMas",
      "Red",
      "MicroRed",
      "EESS",
    ],
  },
  {
    id: "menor",
    label: "Menor",
    icon: Baby,
    columnas: [
      "DNI o CNV",
      "NumCNV",
      "Nombres",
      "Ape_Paterno",
      "Ape_Materno",
      "Fec_Nac",
      "EESS_Nacimiento",
      "Obs_Niño",
    ],
  },
  {
    id: "madre",
    label: "Madre",
    icon: User,
    columnas: ["NomApellMadre", "DNIMadre", "Celular"],
  },
  {
    id: "cnv",
    label: "CNV",
    icon: Info,
    columnas: ["Peso", "Edad_Gestacional", "Est_Nac_CNV"],
  },
  {
    id: "condicion_nacimiento",
    label: "Condición nacimiento",
    icon: HeartPulse,
    columnas: ["Est_Nac_HIS"],
  },
  {
    id: "anemia",
    label: "Anemia",
    icon: Activity,
    columnas: ["Fec_Anemia", "Dx_Anemia"],
  },
  {
    id: "evaluacion",
    label: "Evaluación general",
    icon: Stethoscope,
    columnas: ["Obs_General"],
  },
  {
    id: "resumen_cumplimiento",
    label: "Resumen cumplimiento",
    icon: FileText,
    columnas: [
      "Mes_Nac",
      "obs_credRN1",
      "Obs_CRED1mas",
      "Cred_cumple",
      "obs_neu1",
      "obs_rot1",
      "obs_ant1",
      "obs_pen1",
      "Obs_Anemia",
      "obs_suple41",
      "obs_suple61",
      "Obs_dh1",
      "Estado",
      "Registros",
    ],
  },

  // ───────────────────────────────────────────────
  // Controles (con subgrupos anidados)
  // ───────────────────────────────────────────────
  {
    id: "cred_rn",
    label: "Controles RN",
    icon: Baby,
    columnas: [], // no tiene columnas directas, solo subgrupos
    subgrupos: [
      {
        id: "cred_rn_1",
        label: "1er control RN",
        columnas: [
          "fecha_1RN",
          "Lab_1RN",
          "edad_1RN",
          "CIE_CRED_1RN",
          "CPT_CRED_1RN",
          "Lote_Pag_Reg_1RN",
          "EESS_Ate_1RN",
          "Prof_1RN",
          "difRn1",
        ],
      },
      {
        id: "cred_rn_2",
        label: "2do control RN",
        columnas: [
          "fecha_2RN",
          "Lab_2RN",
          "edad_2RN",
          "CIE_CRED_2RN",
          "CPT_CRED_2RN",
          "Lote_Pag_Reg_2RN",
          "EESS_Ate_2RN",
          "Prof_2RN",
          "DifRn2",
        ],
      },
      {
        id: "cred_rn_3",
        label: "3er control RN",
        columnas: [
          "fecha_3RN",
          "Lab_3RN",
          "edad_3RN",
          "CIE_CRED_3RN",
          "CPT_CRED_3RN",
          "Lote_Pag_Reg_3RN",
          "EESS_Ate_3RN",
          "Prof_3RN",
          "difRn3",
        ],
      },
      {
        id: "cred_rn_4",
        label: "4to control RN",
        columnas: [
          "fecha_4RN",
          "Lab_4RN",
          "edad_4RN",
          "CIE_CRED_4RN",
          "CPT_CRED_4RN",
          "Lote_Pag_Reg_4RN",
          "EESS_Ate_4RN",
          "Prof_4RN",
          "difRn4",
        ],
      },
    ],
  },
  {
    id: "cred_mayor",
    label: "Controles mayor 29-364 días",
    icon: Baby,
    columnas: [], // no tiene columnas directas, solo subgrupos
    subgrupos: [
      {
        id: "cred_mayor_1",
        label: "1er control CRED",
        columnas: [
          "fecha_1CRED",
          "Lab_1CRED",
          "edad_1CRED",
          "CIE_CRED_1CRED",
          "CPT_CRED_1CRED",
          "Lote_Pag_Reg_1CRED",
          "EESS_Ate_1CRED",
          "Prof_1CRED",
          "difcred1dias",
        ],
      },
      {
        id: "cred_mayor_2",
        label: "2do control CRED",
        columnas: [
          "fecha_2CRED",
          "Lab_2CRED",
          "edad_2CRED",
          "CIE_CRED_2CRED",
          "CPT_CRED_2CRED",
          "Lote_Pag_Reg_2CRED",
          "EESS_Ate_2CRED",
          "Prof_2CRED",
          "difcred2dias",
        ],
      },
      {
        id: "cred_mayor_3",
        label: "3er control CRED",
        columnas: [
          "fecha_3CRED",
          "Lab_3CRED",
          "edad_3CRED",
          "CIE_CRED_3CRED",
          "CPT_CRED_3CRED",
          "Lote_Pag_Reg_3CRED",
          "EESS_Ate_3CRED",
          "Prof_3CRED",
          "difcred3dias",
        ],
      },
      {
        id: "cred_mayor_4",
        label: "4to control CRED",
        columnas: [
          "fecha_4CRED",
          "Lab_4CRED",
          "edad_4CRED",
          "CIE_CRED_4CRED",
          "CPT_CRED_4CRED",
          "Lote_Pag_Reg_4CRED",
          "EESS_Ate_4CRED",
          "Prof_4CRED",
          "difcred4dias",
        ],
      },
      {
        id: "cred_mayor_5",
        label: "5to control CRED",
        columnas: [
          "fecha_5CRED",
          "Lab_5CRED",
          "edad_5CRED",
          "CIE_CRED_5CRED",
          "CPT_CRED_5CRED",
          "Lote_Pag_Reg_5CRED",
          "EESS_Ate_5CRED",
          "Prof_5CRED",
          "difcred5dias",
        ],
      },
      {
        id: "cred_mayor_6",
        label: "6to control CRED",
        columnas: [
          "fecha_6CRED",
          "Lab_6CRED",
          "edad_6CRED",
          "CIE_CRED_6CRED",
          "CPT_CRED_6CRED",
          "Lote_Pag_Reg_6CRED",
          "EESS_Ate_6CRED",
          "Prof_6CRED",
          "difcred6dias",
        ],
      },
      {
        id: "cred_mayor_7",
        label: "7mo control CRED",
        columnas: [
          "fecha_7CRED",
          "Lab_7CRED",
          "edad_7CRED",
          "CIE_CRED_7CRED",
          "CPT_CRED_7CRED",
          "Lote_Pag_Reg_7CRED",
          "EESS_Ate_7CRED",
          "Prof_7CRED",
          "difcred7dias",
        ],
      },
      {
        id: "cred_mayor_8",
        label: "8vo control CRED",
        columnas: [
          "fecha_8CRED",
          "Lab_8CRED",
          "edad_8CRED",
          "CIE_CRED_8CRED",
          "CPT_CRED_8CRED",
          "Lote_Pag_Reg_8CRED",
          "EESS_Ate_8CRED",
          "Prof_8CRED",
          "difcred8dias",
        ],
      },
      {
        id: "cred_mayor_9",
        label: "9no control CRED",
        columnas: [
          "fecha_9CRED",
          "Lab_9CRED",
          "edad_9CRED",
          "CIE_CRED_9CRED",
          "CPT_CRED_9CRED",
          "Lote_Pag_Reg_9CRED",
          "EESS_Ate_9CRED",
          "Prof_9CRED",
          "difcred9dias",
        ],
      },
      {
        id: "cred_mayor_10",
        label: "10mo control CRED",
        columnas: [
          "fecha_10CRED",
          "Lab_10CRED",
          "edad_10CRED",
          "CIE_CRED_10CRED",
          "CPT_CRED_10CRED",
          "Lote_Pag_Reg_10CRED",
          "EESS_Ate_10CRED",
          "Prof_10CRED",
          "difcred10dias",
        ],
      },
      {
        id: "cred_mayor_11",
        label: "11vo control CRED",
        columnas: [
          "fecha_11CRED",
          "Lab_11CRED",
          "edad_11CRED",
          "CIE_CRED_11CRED",
          "CPT_CRED_11CRED",
          "Lote_Pag_Reg_11CRED",
          "EESS_Ate_11CRED",
          "Prof_11CRED",
          "difcred11dias",
        ],
      },
    ],
  },

  {
    id: "vacuna_neumococo",
    label: "Vacuna Neumococo",
    icon: Syringe,
    columnas: [], // no tiene columnas directas, solo subgrupos
    subgrupos: [
      {
        id: "vacuna_neumococo_1",
        label: "1ra dosis Neumococo",
        columnas: [
          "fecha_NEU",
          "Lab_NEU",
          "edad_NEU",
          "CIE_NEU",
          "Lote_Pag_Reg_NEU",
          "EESS_Ate_NEU",
        ],
      },
      {
        id: "vacuna_neumococo_2",
        label: "2da dosis Neumococo",
        columnas: [
          "fecha_NEU2",
          "Lab_NEU2",
          "edad_NEU2",
          "CIE_NEU2",
          "Lote_Pag_Reg_NEU2",
          "EESS_Ate_NEU2",
        ],
      },
    ],
  },

  {
    id: "vacuna_rotavirus",
    label: "Vacuna Rotavirus",
    icon: Syringe,
    columnas: [], // no tiene columnas directas, solo subgrupos
    subgrupos: [
      {
        id: "vacuna_rotavirus_1",
        label: "1ra dosis Rotavirus",
        columnas: [
          "fecha_1Rot",
          "Lab_1Rot",
          "edad_1Rot",
          "CIE_NEU_1Rot",
          "Lote_Pag_Reg_1Rot",
          "EESS_Ate_1Rot",
        ],
      },
      {
        id: "vacuna_rotavirus_2",
        label: "2da dosis Rotavirus",
        columnas: [
          "fecha_2Rot",
          "Lab_2Rot",
          "edad_2Rot",
          "CIE_NEU_2Rot",
          "Lote_Pag_Reg_2Rot",
          "EESS_Ate_2Rot",
        ],
      },
    ],
  },

  {
    id: "vacuna_antipolio",
    label: "Vacuna Antipolio",
    icon: Syringe,
    columnas: [], // no tiene columnas directas, solo subgrupos
    subgrupos: [
      {
        id: "vacuna_antipolio_1",
        label: "1ra dosis Antipolio",
        columnas: [
          "fecha_1ANT",
          "Lab_1ANT",
          "edad_1ANT",
          "CIE_ANT_1ANT",
          "Lote_Pag_Reg_1ANT",
          "EESS_Ate_1ANT",
        ],
      },
      {
        id: "vacuna_antipolio_2",
        label: "2da dosis Antipolio",
        columnas: [
          "fecha_2ANT",
          "Lab_2ANT",
          "edad_2ANT",
          "CIE_ANT_2ANT",
          "Lote_Pag_Reg_2ANT",
          "EESS_Ate_2ANT",
        ],
      },
      {
        id: "vacuna_antipolio_3",
        label: "3ra dosis Antipolio",
        columnas: [
          "fecha_3ANT",
          "Lab_3ANT",
          "edad_3ANT",
          "CIE_ANT_3ANT",
          "Lote_Pag_Reg_3ANT",
          "EESS_Ate_3ANT",
        ],
      },
    ],
  },

  {
    id: "vacuna_pentavalente",
    label: "Vacuna Pentavalente",
    icon: Syringe,
    columnas: [], // no tiene columnas directas, solo subgrupos
    subgrupos: [
      {
        id: "vacuna_pentavalente_1",
        label: "1ra dosis Pentavalente",
        columnas: [
          "fecha_1PENT",
          "Lab_1PENT",
          "edad_1PENT",
          "CIE_PEN_1PENT",
          "Lote_Pag_Reg_1PENT",
          "EESS_Ate_1PENT",
        ],
      },
      {
        id: "vacuna_pentavalente_2",
        label: "2da dosis Pentavalente",
        columnas: [
          "fecha_2PENT",
          "Lab_2PENT",
          "edad_2PENT",
          "CIE_PEN_2PENT",
          "Lote_Pag_Reg_2PENT",
          "EESS_Ate_2PENT",
        ],
      },
      {
        id: "vacuna_pentavalente_3",
        label: "3ra dosis Pentavalente",
        columnas: [
          "fecha_3PENT",
          "Lab_3PENT",
          "edad_3PENT",
          "CIE_PEN_3PENT",
          "Lote_Pag_Reg_3PENT",
          "EESS_Ate_3PENT",
        ],
      },
    ],
  },

  {
    id: "tratamiento_anemia",
    label: "Tratamiento Anemia",
    icon: ScanHeart,
    columnas: [], // no tiene columnas directas, solo subgrupos
    subgrupos: [
      {
        id: "tratamiento_anemia_1",
        label: "1er tratamiento Anemia",
        columnas: [
          "fecha_1Hier",
          "Lab_1Hier",
          "edad_1Hier",
          "CIE_TratHierro_1Hier",
          "CIE_Anemia_1Hier",
          "Lote_Pag_Reg_1Hier",
          "EESS_Ate_1Hier",
        ],
      },
      {
        id: "tratamiento_anemia_2",
        label: "2do tratamiento Anemia",
        columnas: [
          "fecha_2Hier",
          "Lab_2Hier",
          "edad_2Hier",
          "CIE_TratHierro_2Hier",
          "CIE_Anemia_2Hier",
          "Lote_Pag_Reg_2Hier",
          "EESS_Ate_2Hier",
        ],
      },
      {
        id: "tratamiento_anemia_3",
        label: "3er tratamiento Anemia",
        columnas: [
          "fecha_3Hier",
          "Lab_3Hier",
          "edad_3Hier",
          "CIE_TratHierro_3Hier",
          "CIE_Anemia_3Hier",
          "Lote_Pag_Reg_3Hier",
          "EESS_Ate_3Hier",
        ],
      },
      {
        id: "tratamiento_anemia_4",
        label: "4to tratamiento Anemia",
        columnas: [
          "fecha_4Hier",
          "Lab_4Hier",
          "edad_4Hier",
          "CIE_TratHierro_4Hier",
          "CIE_Anemia_4Hier",
          "Lote_Pag_Reg_4Hier",
          "EESS_Ate_4Hier",
        ],
      },
      {
        id: "tratamiento_anemia_5",
        label: "5to tratamiento Anemia",
        columnas: [
          "fecha_5Hier",
          "Lab_5Hier",
          "edad_5Hier",
          "CIE_TratHierro_5Hier",
          "CIE_Anemia_5Hier",
          "Lote_Pag_Reg_5Hier",
          "EESS_Ate_5Hier",
        ],
      },
      {
        id: "tratamiento_anemia_6",
        label: "6to tratamiento Anemia",
        columnas: [
          "fecha_6Hier",
          "Lab_6Hier",
          "edad_6Hier",
          "CIE_TratHierro_6Hier",
          "CIE_Anemia_6Hier",
          "Lote_Pag_Reg_6Hier",
          "EESS_Ate_6Hier",
        ],
      },
    ],
  },

  {
    id: "suplementacion_hierro_menor_6",
    label: "Suplementación Hierro menor 6 meses",
    icon: Activity,
    columnas: [], // no tiene columnas directas, solo subgrupos
    subgrupos: [
      {
        id: "suplementacion_hierro_menor_6_1",
        label: "1ra suplementación Hierro menor 6 meses",
        columnas: [
          "fecha_1prev",
          "Lab_1prev",
          "edad_1prev",
          "CIE_Hierro_1prev",
          "CPT_PMT_1prev",
          "Lote_Pag_Reg_1prev",
          "EESS_Ate_1prev",
        ],
      },
      {
        id: "suplementacion_hierro_menor_6_2",
        label: "2da suplementación Hierro menor 6 meses",
        columnas: [
          "fecha_2prev",
          "Lab_2prev",
          "edad_2prev",
          "CIE_Hierro_2prev",
          "CPT_PMT_2prev",
          "Lote_Pag_Reg_2prev",
          "EESS_Ate_2prev",
        ],
      },
      {
        id: "suplementacion_hierro_menor_6_3",
        label: "3ra suplementación Hierro menor 6 meses",
        columnas: [
          "fecha_3prev",
          "Lab_3prev",
          "edad_3prev",
          "CIE_Hierro_3prev",
          "CPT_PMT_3prev",
          "Lote_Pag_Reg_3prev",
          "EESS_Ate_3prev",
        ],
      },
      {
        id: "suplementacion_hierro_menor_6_4",
        label: "4ta suplementación Hierro menor 6 meses",
        columnas: [
          "fecha_4prev",
          "Lab_4prev",
          "edad_4prev",
          "CIE_Hierro_4prev",
          "CPT_PMT_4prev",
          "Lote_Pag_Reg_4prev",
          "EESS_Ate_4prev",
        ],
      },
      {
        id: "suplementacion_hierro_menor_6_5",
        label: "5ta suplementación Hierro menor 6 meses",
        columnas: [
          "fecha_5prev",
          "Lab_5prev",
          "edad_5prev",
          "CIE_Hierro_5prev",
          "CPT_PMT_5prev",
          "Lote_Pag_Reg_5prev",
          "EESS_Ate_5prev",
        ],
      },
    ],
  },

  {
    id: "suplementacion_hierro_mayor_6",
    label: "Suplementación Hierro mayor 6 meses",
    icon: SquareActivity,
    columnas: [], // no tiene columnas directas, solo subgrupos
    subgrupos: [
      {
        id: "suplementacion_hierro_mayor_6_1",
        label: "1ra suplementación Hierro mayor 6 meses",
        columnas: [
          "fecha_1prevhierr",
          "Lab_1prevhierr",
          "edad_1prevhierr",
          "CIE_Hierro_1prevhierr",
          "Lote_Pag_Reg_1prevhierr",
          "EESS_Ate_1prevhierr",
          "Intervalo1s",
        ],
      },
      {
        id: "suplementacion_hierro_mayor_6_2",
        label: "2da suplementación Hierro mayor 6 meses",
        columnas: [
          "fecha_2prevhierr",
          "Lab_2prevhierr",
          "edad_2prevhierr",
          "CIE_Hierro_2prevhierr",
          "Lote_Pag_Reg_2prevhierr",
          "EESS_Ate_2prevhierr",
          "Intervalo2s",
        ],
      },
      {
        id: "suplementacion_hierro_mayor_6_3",
        label: "3ra suplementación Hierro mayor 6 meses",
        columnas: [
          "fecha_3prevhierr",
          "Lab_3prevhierr",
          "edad_3prevhierr",
          "CIE_Hierro_3prevhierr",
          "Lote_Pag_Reg_3prevhierr",
          "EESS_Ate_3prevhierr",
          "Intervalo3s",
        ],
      },
      {
        id: "suplementacion_hierro_mayor_6_4",
        label: "4ta suplementación Hierro mayor 6 meses",
        columnas: [
          "fecha_4prevhierr",
          "Lab_4prevhierr",
          "edad_4prevhierr",
          "CIE_Hierro_4prevhierr",
          "Lote_Pag_Reg_4prevhierr",
          "EESS_Ate_4prevhierr",
          "Intervalo4s",
        ],
      },
      {
        id: "suplementacion_hierro_mayor_6_5",
        label: "5ta suplementación Hierro mayor 6 meses",
        columnas: [
          "fecha_5prevhierr",
          "Lab_5prevhierr",
          "edad_5prevhierr",
          "CIE_Hierro_5prevhierr",
          "Lote_Pag_Reg_5prevhierr",
          "EESS_Ate_5prevhierr",
          "Intervalo5s",
        ],
      },
      {
        id: "suplementacion_hierro_mayor_6_6",
        label: "6ta suplementación Hierro mayor 6 meses",
        columnas: [
          "fecha_6prevhierr",
          "Lab_6prevhierr",
          "edad_6prevhierr",
          "CIE_Hierro_6prevhierr",
          "Lote_Pag_Reg_6prevhierr",
          "EESS_Ate_6prevhierr",
          "Intervalo6s",
        ],
      },
    ],
  },

  {
    id: "dosaje_hemoglobina",
    label: "Dosaje Hemoglobina",
    icon: HeartPulse,
    columnas: [], // no tiene columnas directas, solo subgrupos
    subgrupos: [
      {
        id: "dosaje_hemoglobina_1",
        label: "1er dosaje Hemoglobina",
        columnas: [
          "fecha_1DH",
          "Lab_1DH",
          "edad_1DH",
          "CIE_DH_1DH",
          "Lote_Pag_Reg_1DH",
          "EESS_Ate_1DH",
        ],
      },
    ],
  },
];