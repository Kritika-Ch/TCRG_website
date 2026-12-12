// ============================================================================
// LAB MEMBERS & ALUMNI DATA
// ----------------------------------------------------------------------------
// HOW TO ADD A CURRENT LAB MEMBER:
// 1. Upload their photo into the "assets/images/" folder (e.g., "ravi.jpg").
// 2. Copy one { ... }, block inside LAB_PEOPLE below and edit the fields.
//    Leave photo as "" if no photo is ready yet (their initials will be shown).
//
// HOW TO MOVE SOMEONE TO ALUMNI:
// 1. Cut their block from LAB_PEOPLE (or add a new block in LAB_ALUMNI).
// 2. Paste/add it inside LAB_ALUMNI with "period" and "currentPosition".
// 3. Save / Commit changes. Home, People, and Alumni pages update automatically!
// ============================================================================

window.LAB_PI = {
  name: "Dr. Pankaj V. Alone",
  shortName: "Pankaj V. Alone",
  role: "Principal Investigator",
  title: "Principal Investigator · Associate Professor",
  email: "pankaj@niser.ac.in",
  displayEmail: "pankaj(at)niser.ac.in",
  photo: "assets/images/pankaj.jpg",
  niserUrl: "https://www.niser.ac.in/users/pankaj",
  pubmedUrl: "https://www.ncbi.nlm.nih.gov/pubmed/?term=alone+pv",
  bioParagraphs: [
    "Pankaj V. Alone received his B.Sc. (with Gold Medal) and M.Sc. in Biochemistry from Nagpur University, and earned his Ph.D. in Molecular Biology from the National Institute of Immunology (NII), New Delhi in 2001, studying structure-function relationships of the N-terminal α1 helix of heat-labile enterotoxin chain B in [i]Escherichia coli[/i] and [i]Vibrio cholerae[/i].",
    "He completed postdoctoral training at the National Institutes of Health (NIH), Bethesda, USA (2001–2006) under a Fogarty International Center fellowship, receiving the NIH Fellows Award for Research Excellence (NIH-FARE) in 2005 and 2006. There he mapped interaction interfaces of translation initiation factor eIF2γ with eIF2α, eIF2β, eIF5, eIF2Bε, and Met-tRNA[sub]i[/sub][sup]Met[/sup]. From 2006 to 2008, he served as Assistant Project Scientist III at the University of California, Davis, investigating phosphorylation and structural assemblies of the mammalian eIF3 complex before establishing the Laboratory of Translational Control at NISER Bhubaneswar."
  ]
};

window.LAB_PEOPLE = [
  {
    name: "Anup Kumar Ram",
    role: "Ph.D. Scholar",
    email: "anupram51190@niser.ac.in",
    displayEmail: "anupram51190(at)niser.ac.in",
    photo: "assets/images/anup.jpg",
    bio: "Anup completed his M.Sc. in Microbiology from St. Xavier's College, Kolkata. He joined the laboratory in July 2014 as a Project Fellow and continued as a Ph.D. scholar. His research investigates the molecular mechanism of non-canonical CUG and GUG start codon recognition in yeast and the proteome-wide consequences of translation initiation fidelity defects.",
    selectedPapers: [
      "Ram, A.K., Mallik, M., Reddy, R.R., Suryawanshi, A.R., and Alone, P.V. Altered proteome in translation initiation fidelity defective eIF5[sup]G31R[/sup] mutant causes oxidative stress and DNA damage. [i]Sci. Rep.[/i] 2022; 12: 5033.",
      "Antony, A.C., Ram, A.K., Dutta, K., and Alone, P.V. Ribosomal mutation in helix 32 of 18S rRNA alters fidelity of eukaryotic translation start site selection. [i]FEBS Lett.[/i] 2019."
    ]
  },
  {
    name: "Aranyadeep Gayen",
    role: "Ph.D. Scholar",
    email: "Aranydeep.gayen@niser.ac.in",
    displayEmail: "aranyadeep.gayen(at)niser.ac.in",
    photo: "",
    initials: "AG",
    bio: "Ph.D. researcher in the Laboratory of Translational Control, School of Biological Sciences, NISER Bhubaneswar.",
    selectedPapers: []
  },
  {
    name: "Subash",
    role: "Lab Member / Research Staff",
    email: "",
    displayEmail: "",
    photo: "assets/images/subash.jpg",
    bio: "Member of the Laboratory of Translational Control at the School of Biological Sciences, NISER Bhubaneswar.",
    selectedPapers: []
  },
  {
    name: "Pasha",
    role: "Ph.D. Scholar",
    email: "",
    displayEmail: "",
    photo: "assets/images/pasha.jpg",
    bio: "Graduate researcher in the Laboratory of Translational Control, School of Biological Sciences, NISER Bhubaneswar.",
    selectedPapers: []
  }
];

window.LAB_ALUMNI = [
  {
    name: "Dr. Charles Anthony",
    role: "Ph.D. Scholar",
    period: "2010–2017",
    detailPeriod: "joined August 2010",
    currentPosition: "Postdoctoral Researcher, Perelman School of Medicine, University of Pennsylvania, USA",
    email: "charlesbt07@gmail.com",
    photo: "assets/images/charles.jpg",
    bio: "Charles hails from Coimbatore, Tamil Nadu, and completed his Master's in Genomics at Madurai Kamaraj University before joining the laboratory in August 2010. He worked on the molecular mechanism of UUG codon recognition in yeast and currently pursues postdoctoral research at the Perelman School of Medicine, University of Pennsylvania, USA.",
    quote: ""
  },
  {
    name: "Kamal Gupta",
    role: "Integrated M.Sc.",
    period: "2010–2012",
    detailPeriod: "January 2010 – June 2012",
    currentPosition: "Ph.D. Scholar, NII New Delhi (Best Thesis Award)",
    email: "kamal@nii.ac.in",
    photo: "assets/images/kamal.jpg",
    bio: "Kamal worked on the identification of ribosomal residues involved in UUG codon recognition in the eIF5[sup]G31R[/sup] mutant of [i]Saccharomyces cerevisiae[/i], graduating with the Best Thesis Award in May 2012. He pursued his Ph.D. at NII, New Delhi under Dr. Amitabha Mukhopadhyay.",
    quote: "It is my great pleasure to be part of the Translational Control lab, the very first lab in which I started my research career... Being an undergraduate student, I was given an opportunity to drive the whole project under the direct supervision of Dr. Pankaj Alone. Consistent guidance of Dr. Alone, support from lab colleagues, and hard work led me to the best thesis award for the M.Sc. project."
  },
  {
    name: "Pooja Gupta",
    role: "Integrated M.Sc.",
    period: "2010–2012",
    detailPeriod: "January 2010 – June 2012",
    currentPosition: "Scientific Officer-C, BARC Mumbai",
    email: "pooja.niser@gmail.com",
    photo: "assets/images/pooja.jpg",
    bio: "Pooja investigated the molecular mechanism of non-canonical start codon recognition based on consensus sequence utilization by mutant initiation factor eIF5 in [i]S. cerevisiae[/i]. She subsequently joined the BARC Training Centre and serves as Scientific Officer-C at BARC, Mumbai.",
    quote: "I started my research career in Dr. Pankaj Alone's lab in 2010 as my M.Sc. research project... In this lab, I learnt everything a budding researcher requires, from holding a pipette to developing a scientific problem-solving attitude. Under the guidance of Dr. Pankaj, I learnt how to design experiments and troubleshoot when experiments fail."
  },
  {
    name: "Ansuman Sahoo",
    role: "Integrated M.Sc.",
    period: "2013–2015",
    detailPeriod: "joined August 2013",
    currentPosition: "Ph.D. Scholar, SUNY Buffalo, USA",
    email: "ansumans@buffalo.edu",
    photo: "assets/images/ansuman.jpg",
    bio: "From Puri, Odisha, Ansuman joined the lab in August 2013 and studied the role of sequence context in alternate start codon recognition. He subsequently pursued his Ph.D. at SUNY Buffalo, USA.",
    quote: ""
  },
  {
    name: "Vivek Kumar Sahoo",
    role: "Integrated M.Sc.",
    period: "2014–2016",
    detailPeriod: "joined August 2014",
    currentPosition: "Ph.D. Scholar, LMU Munich, Germany",
    email: "Vivek.sahoo@med.uni-muenchen.de",
    photo: "assets/images/vivek.jpg",
    bio: "From Bhubaneswar, Vivek joined the lab in August 2014 to investigate cooperative tRNA binding and GTPase activity of eIF2γ and eIF2β. He subsequently pursued doctoral research at the Neuro-molecular Biology Unit, Clinic for Psychiatry and Psychotherapy, LMU Munich, Germany.",
    quote: ""
  }
];
