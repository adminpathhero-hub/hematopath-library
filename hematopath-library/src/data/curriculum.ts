export type Level = 'C' | 'AR' | 'F';

export interface Leaf {
  subtopic?: string;
  detail?: string;
  level: Level;
}

export interface Topic {
  topic: string;
  level?: Level;
  leaves: Leaf[];
}

export interface Category {
  category: string;
  topics: Topic[];
}

export const LEVEL_LABELS: Record<Level, string> = {
  C: 'Competent',
  AR: 'Advanced resident',
  F: 'Fellow',
};

export const curriculum: Category[] = [
  {
    category: 'Testing in Hematology and Hematopathology',
    topics: [
      {
        topic: 'General Consideration',
        leaves: [
          { subtopic: 'RBC Analysis', level: 'C' },
          { subtopic: 'WBC Analysis', level: 'C' },
          { subtopic: 'Platelet Analysis', level: 'C' },
        ],
      },
      {
        topic: 'Hemoglobinopathy Analysis',
        leaves: [
          { subtopic: 'Alkaline & Acid Electrophoresis', level: 'AR' },
          { subtopic: 'High Performance Liquid Chromatography (HPLC)', level: 'AR' },
          { subtopic: 'Capillary Electrophoresis', level: 'AR' },
          { subtopic: 'Isoelectric Focusing', level: 'AR' },
          { subtopic: 'Advanced Hemoglobinopathy Analysis', level: 'F' },
        ],
      },
      {
        topic: 'Specimen Handling & Morphologic Methods',
        leaves: [
          { subtopic: 'Bone Marrow Specimen Collection and Processing', level: 'C' },
          { subtopic: 'Lymph Node Triage and Handling', level: 'C' },
          { subtopic: 'Staining Methods', detail: 'Romanovsky Type Stains', level: 'C' },
          { subtopic: 'Staining Methods', detail: 'Routine and Special Histologic Stains', level: 'C' },
          { subtopic: 'Staining Methods', detail: 'Cytochemical and Advanced Hematology Stains', level: 'F' },
          { subtopic: 'Peripheral Blood Smear Review', level: 'C' },
          { subtopic: 'Fluid Review', level: 'C' },
          { subtopic: 'Bone Marrow Review', level: 'C' },
          { subtopic: 'Review of Other Tissues in Hematopathology', level: 'C' },
        ],
      },
      {
        topic: 'Hemostasis and Thrombosis Testing',
        leaves: [
          { subtopic: 'Specimen Collection and Processing', level: 'C' },
          { subtopic: 'Coagulation and Fibrinolysis', level: 'AR' },
          { subtopic: 'Platelet Testing, including von Willebrand Disease', level: 'AR' },
          { subtopic: 'Thrombophilia Testing', level: 'AR' },
        ],
      },
      {
        topic: 'Immunohistochemistry',
        leaves: [
          { subtopic: 'Basic Methods', level: 'AR' },
          { subtopic: 'Pitfalls', level: 'AR' },
        ],
      },
      {
        topic: 'Flow Cytometry',
        leaves: [
          { subtopic: 'Basic Methodology', level: 'C' },
          { subtopic: 'PNH & Other Non-Neoplastic Disease Testing', level: 'C' },
          { subtopic: 'Lymphoid Testing', level: 'C' },
          { subtopic: 'Myeloid Testing', level: 'C' },
          { subtopic: 'Advanced Flow Cytometry', level: 'F' },
        ],
      },
      {
        topic: 'Cytogenetic Testing',
        leaves: [
          { subtopic: 'Classical', level: 'AR' },
          { subtopic: 'FISH', level: 'AR' },
          { subtopic: 'Other Cytogenetic Techniques (e.g., aCGH, SNP)', level: 'AR' },
        ],
      },
      {
        topic: 'Molecular Testing',
        leaves: [
          { subtopic: 'Clonality/Lineage', level: 'AR' },
          { subtopic: 'Translocations/Mutations', level: 'AR' },
          { subtopic: 'Other Molecular Assays (e.g., Gene Expression Arrays)', level: 'AR' },
          { subtopic: 'Coagulation-Related Molecular Testing', level: 'AR' },
        ],
      },
    ],
  },
  {
    category: 'Normal Anatomy, Histology, Hematopoiesis and Hemostasis',
    topics: [
      { topic: 'Erythrocytes (RBCs)', level: 'C', leaves: [] },
      {
        topic: 'Leukocytes (WBCS)',
        leaves: [
          { subtopic: 'Myeloid', detail: 'Granulocytes', level: 'C' },
          { subtopic: 'Myeloid', detail: 'Monocytes/Dendritic Cells', level: 'C' },
          { subtopic: 'Myeloid', detail: 'Eosinophils/Basophils/Mast Cells', level: 'C' },
          { subtopic: 'Myeloid', detail: 'Other Myeloid Cells', level: 'C' },
          { subtopic: 'Lymphoid', detail: 'B-Cells', level: 'C' },
          { subtopic: 'Lymphoid', detail: 'T-Cells', level: 'C' },
          { subtopic: 'Lymphoid', detail: 'NK-Cells', level: 'C' },
          { subtopic: 'Lymphoid', detail: 'Other Lymphoid Cells', level: 'C' },
        ],
      },
      { topic: 'Plasma Cells', level: 'C', leaves: [] },
      {
        topic: 'Normal Hemostasis & Thrombosis',
        leaves: [
          { subtopic: 'Platelets & Megakaryocytes', level: 'C' },
          { subtopic: 'Coagulation and Fibrinolysis', level: 'C' },
        ],
      },
      { topic: 'General Hematopoiesis', level: 'C', leaves: [] },
      { topic: 'Peripheral Blood', level: 'C', leaves: [] },
      { topic: 'Bone Marrow', level: 'C', leaves: [] },
      { topic: 'Lymph Nodes', level: 'C', leaves: [] },
      { topic: 'Spleen', level: 'C', leaves: [] },
      { topic: 'Thymus', level: 'C', leaves: [] },
      { topic: 'Other Lymphoid Tissues (e.g., Tonsils)', level: 'C', leaves: [] },
      { topic: 'Pediatric Issues, Including Fetal Hematopoiesis', level: 'AR', leaves: [] },
    ],
  },
  {
    category: 'Non-Neoplastic Disorders of Erythrocytes',
    topics: [
      {
        topic: 'Anemias',
        leaves: [
          { subtopic: 'Iron Deficiency and Related Disorders', level: 'C' },
          { subtopic: 'Sideroblastic Anemias', detail: 'Acquired', level: 'AR' },
          { subtopic: 'Sideroblastic Anemias', detail: 'Inherited', level: 'F' },
          { subtopic: 'Erythrocyte Membrane Disorders', detail: 'Hereditary Spherocytosis', level: 'AR' },
          { subtopic: 'Erythrocyte Membrane Disorders', detail: 'Hereditary Elliptocytosis', level: 'AR' },
          { subtopic: 'Erythrocyte Membrane Disorders', detail: 'Other Erythrocyte Membrane Disorders (e.g., Spur Cell)', level: 'AR' },
          { subtopic: 'Erythrocyte Enzyme Disorders', detail: 'G6PD', level: 'AR' },
          { subtopic: 'Erythrocyte Enzyme Disorders', detail: 'Pyruvate Kinase Deficiency', level: 'AR' },
          { subtopic: 'Erythrocyte Enzyme Disorders', detail: 'Other Erythrocyte Enzyme Disorders', level: 'AR' },
          { subtopic: 'Other Hemolytic Anemias', detail: 'Immune', level: 'C' },
          { subtopic: 'Other Hemolytic Anemias', detail: 'Non-Immune (e.g., Thermal Injury)', level: 'C' },
          { subtopic: 'Other Hemolytic Anemias', detail: 'Microangiopathic Hemolytic Anemia', level: 'C' },
          { subtopic: 'Megaloblastic Anemias', level: 'C' },
          { subtopic: 'Aplastic Anemias', level: 'C' },
          { subtopic: 'Anemia Related to Chronic Disease & Other Disorders', level: 'C' },
          { subtopic: 'Congenital Dyserythropoietic Anemia', level: 'F' },
          { subtopic: 'Hemoglobinopathies', detail: 'Hb S and Related Disorders', level: 'C' },
          { subtopic: 'Hemoglobinopathies', detail: 'Hb C Disorders', level: 'C' },
          { subtopic: 'Hemoglobinopathies', detail: 'Hb E Disorders', level: 'C' },
          { subtopic: 'Hemoglobinopathies', detail: 'Other Hemoglobinopathies', level: 'AR' },
          { subtopic: 'Thalassemias', level: 'C' },
          { subtopic: 'PNH', level: 'AR' },
          { subtopic: 'Porphyrias', level: 'AR' },
          { subtopic: 'Other Causes of Anemia', detail: 'Drugs and Toxins', level: 'AR' },
          { subtopic: 'Other Causes of Anemia', detail: 'Diamond-Blackfan Anemia', level: 'F' },
          { subtopic: 'Other Causes of Anemia', detail: 'Other Nutritional Deficiencies', level: 'F' },
        ],
      },
      { topic: 'Erythrocytosis', level: 'AR', leaves: [] },
      { topic: 'Cold Agglutinin Disease', level: 'AR', leaves: [] },
      { topic: 'Advanced Erythrocyte Abnormalities', level: 'AR', leaves: [] },
    ],
  },
  {
    category: 'Non-Neoplastic Disorders of Leukocytes',
    topics: [
      {
        topic: 'Inherited Disorders with Morphologic Correlates',
        leaves: [
          { subtopic: 'Pelger-Huet Anomaly', level: 'C' },
          { subtopic: 'Alder-Reilly Anomaly', level: 'AR' },
          { subtopic: 'Chediak-Higashi Syndrome', level: 'AR' },
        ],
      },
      { topic: 'Neutrophils - Quantitative & Qualitative Aspects', level: 'C', leaves: [] },
      { topic: 'Monocytes - Quantitative & Qualitative Aspects', level: 'C', leaves: [] },
      {
        topic: 'Histiocytic and Dendritic Disorders',
        leaves: [
          { subtopic: 'HLH/Macrophage Activation Disorders/Hemophagocytic Disorders', level: 'C' },
          { subtopic: 'Storage Disorders', level: 'AR' },
          { subtopic: 'Other Histiocytic and Dendritic Disorders', level: 'F' },
        ],
      },
      { topic: 'Plasmacytoid Dendritic Cells', level: 'F', leaves: [] },
      { topic: 'Lymphocytes - Including Quantitative Aspects', level: 'C', leaves: [] },
      { topic: 'Eosinophils and Basophils', level: 'C', leaves: [] },
      { topic: 'Plasma Cells', level: 'C', leaves: [] },
    ],
  },
  {
    category: 'Multilineage Benign Hematopoietic Disorders',
    topics: [
      { topic: 'Inherited Disorders (e.g., May-Hegglin Anomaly)', level: 'AR', leaves: [] },
      { topic: 'Other Benign Hematopoietic Disorders', level: 'F', leaves: [] },
    ],
  },
  {
    category: 'Infections with Manifestation in the Peripheral Blood',
    topics: [
      {
        topic: 'Erythrocyte & Plasma Infections',
        leaves: [
          { subtopic: 'Malaria', level: 'C' },
          { subtopic: 'Babesia', level: 'C' },
          { subtopic: 'Other Erythrocyte & Plasma Infections', level: 'AR' },
        ],
      },
      {
        topic: 'Leukocyte Infections',
        leaves: [
          { subtopic: 'Infectious Mononucleosis', level: 'C' },
          { subtopic: 'Anaplasma & Ehrlichia', level: 'AR' },
          { subtopic: 'Other Infections of Leukocytes (e.g., Fungi including Histoplasma, Pertussis)', level: 'AR' },
        ],
      },
    ],
  },
  {
    category: 'Benign Hematologic Disorders of the Bone Marrow Not Otherwise Classified',
    topics: [
      { topic: 'Infectious Disorders (e.g., Parvovirus)', level: 'C', leaves: [] },
      { topic: 'Therapy Related Effects', level: 'AR', leaves: [] },
      {
        topic: 'Bone Abnormalities',
        leaves: [
          { subtopic: 'Paget Disease', level: 'AR' },
          { subtopic: 'Renal Osteodystrophy', level: 'AR' },
        ],
      },
      { topic: 'Other Benign Disorders of Bone Marrow', level: 'F', leaves: [] },
    ],
  },
  {
    category: 'Benign Disorders of the Lymphoid Tissues',
    topics: [
      {
        topic: 'Lymph Node',
        leaves: [
          { subtopic: 'Dermatopathic Lymphadenopathy', level: 'C' },
          { subtopic: 'Cat Scratch Disease', level: 'AR' },
          { subtopic: 'Toxoplasmosis', level: 'AR' },
          { subtopic: 'Infectious Mononucleosis', level: 'AR' },
          { subtopic: 'Other Infectious Disorders', level: 'AR' },
          { subtopic: 'Kikuchi-Fujimoto Disease (i.e., Histiocytic Necrotizing Lymphadenitis)', level: 'AR' },
          { subtopic: 'Rosai-Dorfman Disease', level: 'AR' },
          { subtopic: 'Castleman Disease', level: 'AR' },
          { subtopic: 'Autoimmune Disorders', level: 'AR' },
          { subtopic: 'Non-Lymphoid Inclusions (e.g., Mesothelial)', level: 'AR' },
          { subtopic: 'Syphilis', level: 'F' },
          { subtopic: 'Drug-Related (e.g., Phenytoin)', level: 'F' },
          { subtopic: 'Other Benign Disorders of the Lymph Nodes', level: 'F' },
        ],
      },
      {
        topic: 'Spleen',
        leaves: [
          { subtopic: 'Lymphoid Hyperplasias', level: 'AR' },
          { subtopic: 'Splenic Cysts & Other Non-Neoplastic Proliferations (e.g., Hamartomas)', level: 'AR' },
        ],
      },
      {
        topic: 'Thymus',
        leaves: [
          { subtopic: 'Thymic Hyperplasia', level: 'AR' },
          { subtopic: 'Other Benign Thymus Disorders (e.g., Thymoma)', level: 'AR' },
        ],
      },
      { topic: 'Extranodal Lymphoid Tissue', level: 'AR', leaves: [] },
    ],
  },
  {
    category: 'Fluid Specimens',
    topics: [
      { topic: 'CSF', level: 'C', leaves: [] },
      { topic: 'Other Body Fluids', level: 'C', leaves: [] },
    ],
  },
  {
    category: 'Immunodeficiency Disorders',
    topics: [
      { topic: 'Primary Immunodeficiencies', level: 'F', leaves: [] },
      {
        topic: 'Secondary Immunodeficiencies',
        leaves: [
          { subtopic: 'Viral-Associated', level: 'F' },
          { subtopic: 'Iatrogenic', level: 'F' },
        ],
      },
      {
        topic: 'Immunodeficiency-Associated Lymphoproliferative Disorders',
        leaves: [
          { subtopic: 'HIV-Associated', level: 'AR' },
          { subtopic: 'PTLD', level: 'AR' },
          { subtopic: 'Other Iatrogenic Lymphoproliferative Disorders', level: 'F' },
        ],
      },
    ],
  },
  {
    category: 'Hemostasis and Thrombosis',
    topics: [
      { topic: 'Coagulation Specimen Collection and Handling', level: 'C', leaves: [] },
      {
        topic: 'Coagulation and Fibrinolytic Disorders',
        leaves: [
          { subtopic: 'Factor Deficiency or Functional Abnormalities', level: 'C' },
          { subtopic: 'Factor Inhibitors', level: 'AR' },
          { subtopic: 'Fibrinolysis', level: 'AR' },
        ],
      },
      {
        topic: 'Platelet Disorders and von Willebrand Disease',
        leaves: [
          { subtopic: 'Qualitative Issues with Normal Platelet Counts', level: 'C' },
          { subtopic: 'Thrombocytosis', level: 'C' },
          { subtopic: 'Thrombocytopenia', detail: 'Immune', level: 'C' },
          { subtopic: 'Thrombocytopenia', detail: 'Inherited', level: 'AR' },
          { subtopic: 'Thrombocytopenia', detail: 'Other Causes of Thrombocytopenia', level: 'AR' },
          { subtopic: 'von Willebrand Disease', level: 'C' },
          { subtopic: 'Abnormal Platelet Morphology, Not Otherwise Specified', level: 'AR' },
        ],
      },
      {
        topic: 'Thrombophilic Disorders',
        leaves: [
          { subtopic: 'Heparin Induced Thrombocytopenia', level: 'C' },
          { subtopic: 'TTP/HUS', level: 'C' },
          { subtopic: 'DIC', level: 'C' },
          { subtopic: 'Thrombophilia Testing', level: 'AR' },
          { subtopic: 'Antiphospholipid Syndrome', level: 'AR' },
        ],
      },
      {
        topic: 'Antiplatelet and Anticoagulant Drugs',
        leaves: [
          { subtopic: 'Warfarin and Warfarin Monitoring', level: 'C' },
          { subtopic: 'Heparin and Heparinoid Monitoring', level: 'C' },
          { subtopic: 'Antiplatelet Agent Monitoring', level: 'AR' },
          { subtopic: 'Direct Thrombin and Factor Xa Inhibitor Measuring', level: 'AR' },
        ],
      },
    ],
  },
  {
    category: 'Myeloid Neoplasms',
    topics: [
      { topic: 'Acquired Myeloid Neoplasm Precursor Conditions (e.g., CHIP, CCUS, VEXAS)', level: 'AR', leaves: [] },
      {
        topic: 'Myeloproliferative Neoplasms',
        leaves: [
          { subtopic: 'CML (BCR-ABL1+)', level: 'C' },
          { subtopic: 'Polycythemia Vera', level: 'AR' },
          { subtopic: 'Primary Myelofibrosis', level: 'AR' },
          { subtopic: 'Essential Thrombocythemia', level: 'AR' },
          { subtopic: 'Chronic Eosinophilic Leukemia, Not Otherwise Specified', level: 'AR' },
          { subtopic: 'Other Myeloproliferative Neoplasms (e.g., CNL)', level: 'F' },
        ],
      },
      { topic: 'Mastocytosis', level: 'AR', leaves: [] },
      { topic: 'Myeloid & Lymphoid Neoplasms with Eosinophilia and Tyrosine Kinase Fusions', level: 'AR', leaves: [] },
      {
        topic: 'Myelodysplastic/Myeloproliferative Neoplasms',
        leaves: [
          { subtopic: 'CMML', level: 'C' },
          { subtopic: 'Other MDS/MPN Disorders', level: 'AR' },
        ],
      },
      { topic: 'Juvenile Myelomonocytic Leukemia', level: 'F', leaves: [] },
      { topic: 'Myelodysplastic Syndromes', level: 'AR', leaves: [] },
      {
        topic: 'AML and Related Precursor Neoplasms',
        leaves: [
          { subtopic: 'AML with Recurrent Genetic Abnormalities', detail: 'AML with t(8;21)', level: 'AR' },
          { subtopic: 'AML with Recurrent Genetic Abnormalities', detail: 'AML with inv(16) or t(16;16)', level: 'AR' },
          { subtopic: 'AML with Recurrent Genetic Abnormalities', detail: 'APL with t(15;17)', level: 'C' },
          { subtopic: 'AML with Recurrent Genetic Abnormalities', detail: 'Other AML with Recurrent Genetic Abnormalities', level: 'F' },
          { subtopic: 'AML Myelodysplasia-Related', level: 'AR' },
          { subtopic: 'Therapy-Related Myeloid Neoplasms', level: 'AR' },
          { subtopic: 'AML, Not Otherwise Specified', detail: 'Acute Monoblastic/Monocytic Leukemia', level: 'AR' },
          { subtopic: 'AML, Not Otherwise Specified', detail: 'Acute Erythroid Leukemia', level: 'F' },
          { subtopic: 'AML, Not Otherwise Specified', detail: 'Acute Megakaryoblastic Leukemia', level: 'F' },
          { subtopic: 'AML, Not Otherwise Specified', detail: 'Other AML, Not Otherwise Specified', level: 'F' },
          { subtopic: 'Myeloid Sarcoma', level: 'AR' },
          { subtopic: 'Myeloid Proliferations Associated with Germline Predisposition', detail: 'Myeloid Proliferations with Down Syndrome', level: 'AR' },
          { subtopic: 'Blastic Plasmacytoid Dendritic Cell Neoplasm', level: 'AR' },
          { subtopic: 'Germline Predisposition to Myeloid Neoplasia', level: 'F' },
        ],
      },
    ],
  },
  {
    category: 'Acute Leukemias of Ambiguous Lineage',
    topics: [{ topic: 'Acute Leukemias of Ambiguous Lineage', level: 'F', leaves: [] }],
  },
  {
    category: 'Lymphoid Neoplasms',
    topics: [
      {
        topic: 'B Lymphoblastic Leukemia/Lymphoma',
        leaves: [
          { subtopic: 'B Lymphoblastic Leukemia/Lymphoma, Not Otherwise Specified', level: 'C' },
          { subtopic: 'B Lymphoblastic Leukemia/Lymphoma with Recurrent Genetic Abnormalities', level: 'AR' },
          { subtopic: 'Other B Lymphoblastic Leukemias & Lymphomas', level: 'F' },
        ],
      },
      { topic: 'T Lymphoblastic Leukemia/Lymphoma', level: 'C', leaves: [] },
      {
        topic: 'Mature B-cell Neoplasms',
        leaves: [
          { subtopic: 'CLL/SLL including Monoclonal B-cell Lymphocytosis', level: 'C' },
          { subtopic: 'MALT Lymphoma', level: 'C' },
          { subtopic: 'Follicular Lymphoma', level: 'C' },
          { subtopic: 'Mantle cell Lymphoma', level: 'C' },
          { subtopic: 'Large cell Lymphomas', detail: 'Diffuse Large B-cell Lymphoma, Not Otherwise Specified', level: 'C' },
          { subtopic: 'Large cell Lymphomas', detail: 'Primary Mediastinal Large B-cell Lymphoma', level: 'AR' },
          { subtopic: 'Large cell Lymphomas', detail: 'Other Large B-cell Lymphomas', level: 'F' },
          { subtopic: 'Burkitt Lymphoma', level: 'C' },
          { subtopic: 'Splenic Marginal Zone Lymphoma (SMZL)', level: 'AR' },
          { subtopic: 'Hairy Cell Leukemia (HCL)', level: 'AR' },
          { subtopic: 'Lymphoplasmacytic Lymphoma (LPL)', level: 'AR' },
          { subtopic: 'Nodal Marginal Zone Lymphoma (MZL)', level: 'AR' },
          { subtopic: 'In situ Lymphoid Neoplasia', level: 'F' },
        ],
      },
      {
        topic: 'Mature T- and NK-cell Neoplasms',
        leaves: [
          { subtopic: 'T-cell and NK-cell LGL', level: 'C' },
          { subtopic: 'Extranodal NK/T-cell Lymphoma, Nasal Type', level: 'C' },
          { subtopic: 'Anaplastic Large Cell Lymphoma (ALK + and ALK -)', level: 'C' },
          { subtopic: 'T-cell PLL', level: 'AR' },
          { subtopic: 'Adult T-cell Leukemia/Lymphoma', level: 'AR' },
          { subtopic: 'Hepatosplenic T-cell Lymphoma', level: 'AR' },
          { subtopic: 'Mycosis Fungoides & Sézary Syndrome', level: 'AR' },
          { subtopic: 'PTCL, Not Otherwise Specified', level: 'AR' },
          { subtopic: 'Angioimmunoblastic T-cell Lymphoma', level: 'AR' },
          { subtopic: 'Enteropathy-Associated T-cell Lymphoma and Other Intestinal T-cell Lymphomas', level: 'F' },
          { subtopic: 'CD30+ Cutaneous Lymphoproliferative Disorders', level: 'F' },
          { subtopic: 'Other Cutaneous T-cell Lymphomas', level: 'F' },
          { subtopic: 'Other Mature T- and NK-cell Neoplasms', level: 'F' },
        ],
      },
      {
        topic: 'Hodgkin Lymphoma',
        leaves: [
          { subtopic: 'Nodular Lymphocyte Predominant', level: 'C' },
          { subtopic: 'Classic', level: 'C' },
        ],
      },
    ],
  },
  {
    category: 'Plasma Cell Neoplasms, Paraprotein Disorders, & Amyloidosis',
    topics: [
      { topic: 'Plasma cell Myeloma, Monoclonal Gammopathy of Unknown Significance (MGUS)', level: 'C', leaves: [] },
      { topic: 'Amyloidosis', level: 'C', leaves: [] },
      { topic: 'Cryoglobulinemia', level: 'AR', leaves: [] },
      { topic: 'POEMS (Polyneuropathy, Organomegaly, Endocrinopathy/Edema, Monoclonal Protein, and Skin Changes)', level: 'AR', leaves: [] },
    ],
  },
  {
    category: 'Histiocytic/Dendritic Cell Neoplasms',
    topics: [
      { topic: 'Langerhans cell Histiocytosis/Sarcoma', level: 'AR', leaves: [] },
      { topic: 'Follicular Dendritic Cell Sarcoma', level: 'F', leaves: [] },
      { topic: 'Histiocytic Sarcoma', level: 'F', leaves: [] },
      { topic: 'Other Histiocytic/Dendritic Neoplasms', level: 'F', leaves: [] },
    ],
  },
  {
    category: 'Metastatic Neoplasms',
    topics: [
      { topic: 'Metastases to the Bone Marrow', level: 'C', leaves: [] },
      { topic: 'Metastases to the Lymph Nodes', level: 'C', leaves: [] },
      { topic: 'Metastases to Other Lymphoid Tissue', level: 'C', leaves: [] },
    ],
  },
  {
    category: 'Hematology & Hematopathology-Specific Administration & Laboratory Management',
    topics: [
      { topic: 'Hematology & Hematopathology Laboratory Management', level: 'F', leaves: [] },
      { topic: 'Rules and Regulations', level: 'F', leaves: [] },
      { topic: 'Laboratory Inspections', level: 'F', leaves: [] },
      { topic: 'QA/QC Issue', level: 'F', leaves: [] },
      { topic: 'Other Administration/Laboratory Management Issues', level: 'F', leaves: [] },
    ],
  },
];

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Every leaf item, flattened — used for counts and the search index. */
export function flattenCategory(cat: Category) {
  const items: { topic: string; subtopic?: string; detail?: string; level: Level }[] = [];
  for (const t of cat.topics) {
    if (t.leaves.length === 0) {
      items.push({ topic: t.topic, level: t.level ?? 'C' });
    } else {
      for (const l of t.leaves) {
        items.push({ topic: t.topic, subtopic: l.subtopic, detail: l.detail, level: l.level });
      }
    }
  }
  return items;
}

export const allItems = curriculum.flatMap((c) =>
  flattenCategory(c).map((i) => ({ ...i, category: c.category }))
);

export interface LeafItem {
  key: string;
  category: string;
  categorySlug: string;
  topic: string;
  subtopic?: string;
  detail?: string;
  level: Level;
  /** The most granular label available — what the link text shows. */
  name: string;
  slug: string;
  /** Site path for this objective's content page. */
  path: string;
}

export function leafKey(category: string, topic: string, subtopic?: string, detail?: string) {
  return [category, topic, subtopic ?? '', detail ?? ''].join('|');
}

/**
 * Every objective, flattened and given a stable URL.
 *
 * The link target is always the most granular level available: detail if present,
 * otherwise sub-topic, otherwise topic. The category is part of the path because
 * names repeat across categories ("Plasma Cells" appears twice, "Infectious
 * Mononucleosis" twice) and a flat slug would collide.
 */
export const allLeaves: LeafItem[] = (() => {
  const seen = new Map<string, number>();
  const out: LeafItem[] = [];

  for (const cat of curriculum) {
    const categorySlug = slugify(cat.category);
    for (const t of cat.topics) {
      const rows =
        t.leaves.length === 0
          ? [{ subtopic: undefined, detail: undefined, level: t.level ?? ('C' as Level) }]
          : t.leaves;

      for (const row of rows) {
        const name = row.detail ?? row.subtopic ?? t.topic;
        const base = slugify(name);
        const path = `/topics/${categorySlug}/${base}/`;
        const count = seen.get(path) ?? 0;
        seen.set(path, count + 1);
        const slug = count === 0 ? base : `${base}-${count + 1}`;

        out.push({
          key: leafKey(cat.category, t.topic, row.subtopic, row.detail),
          category: cat.category,
          categorySlug,
          topic: t.topic,
          subtopic: row.subtopic,
          detail: row.detail,
          level: row.level,
          name,
          slug,
          path: `/topics/${categorySlug}/${slug}/`,
        });
      }
    }
  }

  return out;
})();

export const leavesByKey = new Map(allLeaves.map((l) => [l.key, l]));

export const levelCounts = allItems.reduce<Record<Level, number>>(
  (acc, i) => {
    acc[i.level] += 1;
    return acc;
  },
  { C: 0, AR: 0, F: 0 }
);
