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
  photo: "assets/images/pankaj.png",
  niserUrl: "https://www.niser.ac.in/profile/pankaj",
  orcidId: "0000-0002-6590-7071",
  orcidUrl: "https://orcid.org/0000-0002-6590-7071",
  scholarUrl: "https://scholar.google.com/citations?user=G1yYhv8AAAAJ&hl=en",
  irinsId: "", // Add numeric NISER IRINS profile ID if available (e.g., "123456")
  irinsUrl: "https://niser.irins.org/profile/",
  pubmedUrl: "https://www.ncbi.nlm.nih.gov/pubmed/?term=alone+pv",
  bioParagraphs: [
    "Pankaj V. Alone received his B.Sc. (with Gold Medal) and M.Sc. in Biochemistry from Nagpur University, and earned his Ph.D. in Molecular Biology from the National Institute of Immunology (NII), New Delhi in 2001, studying structure-function relationships of the N-terminal α1 helix of heat-labile enterotoxin chain B in [i]Escherichia coli[/i] and [i]Vibrio cholerae[/i].",
    "He completed postdoctoral training at the National Institutes of Health (NIH), Bethesda, USA (2001–2006) under a Fogarty International Center fellowship, receiving the NIH Fellows Award for Research Excellence (NIH-FARE) in 2005 and 2006. There he mapped interaction interfaces of translation initiation factor eIF2γ with eIF2α, eIF2β, eIF5, eIF2Bε, and Met-tRNA[sub]i[/sub][sup]Met[/sup]. From 2006 to 2008, he served as Assistant Project Scientist III at the University of California, Davis, investigating phosphorylation and structural assemblies of the mammalian eIF3 complex before joining NISER Bhubaneswar in April 2009 to establish the Translational Control Research Group."
  ]
};

window.LAB_PEOPLE = [
  {
    name: "Binayak Mohapatra",
    role: "PhD Scholar",
    email: "binayak.mohapatra@niser.ac.in",
    displayEmail: "binayak.mohapatra(at)niser.ac.in",
    photo: "assets/images/binayak.jpg",
    initials: "BM",
    bio: "",
    selectedPapers: [
      "Mohapatra, B., Priyadarshini, A., Panda, P.P., Gayen, A., Kole, T., Chowdary, T.K., and Alone, P.V. High-affinity Met-tRNA[sub]i[/sub][sup]Met[/sup] interaction with the eIF2γ subunit rescues defective eIF2β[sup]S264Y[/sup]:eIF2γ interaction to form a ternary complex. [i]FEBS Lett.[/i] 2026 (In press)."
    ]
  },
  {
    name: "Tanaya Kole",
    role: "PhD Scholar",
    email: "tanaya.kole@niser.ac.in",
    displayEmail: "tanaya.kole(at)niser.ac.in",
    photo: "assets/images/tanaya.png",
    initials: "TK",
    bio: "",
    selectedPapers: [
      "Kole, T., and Alone, P.V. mRNA Tethered Ribosome Interactome Profiling (mTRIP): A method for identifying trans-acting factors on ribosome-bound mRNA in yeast. [i]Methods Enzymol.[/i] 2026 (In press).",
      "Antony, A.C., Kole, T., and Alone, P.V. Suppressor mutation screening to understand the molecular mechanisms of the RNA-protein interaction in translation initiation. [i]Methods Enzymol.[/i] 2026.",
      "Ram, A.K., Kole, T., and Alone, P.V. Translation Initiation Fidelity Defective Mutations in eIF5 and eIF2β Show Distinct Sensitivity to the Sequence Context for Recognition of the UUG Start Codon. [i]Biochem. Genet.[/i] 2025; 64(4): 5718–5730."
    ]
  },
  {
    name: "A. Akhil Kumar",
    role: "PhD Scholar",
    email: "aakhil.kumar@niser.ac.in",
    displayEmail: "aakhil.kumar(at)niser.ac.in",
    photo: "assets/images/akhil.png",
    initials: "AK",
    bio: "",
    selectedPapers: []
  },
  {
    name: "Soumya Mazumdar",
    role: "PhD Scholar",
    email: "soumya.mazumdar@niser.ac.in",
    displayEmail: "soumya.mazumdar(at)niser.ac.in",
    photo: "assets/images/soumya.png",
    initials: "SM",
    bio: "",
    selectedPapers: []
  },
  {
    name: "Anabell Antony Biju",
    role: "M.Sc. Student",
    email: "anabellantony.biju@niser.ac.in",
    displayEmail: "anabellantony.biju(at)niser.ac.in",
    photo: "assets/images/anabell.png",
    initials: "AB",
    bio: "",
    selectedPapers: []
  },
  {
    name: "Nandini Pal",
    role: "M.Sc. Student",
    email: "nandini.pal@niser.ac.in",
    displayEmail: "nandini.pal(at)niser.ac.in",
    photo: "assets/images/nandini.png",
    initials: "NP",
    bio: "",
    selectedPapers: []
  },
  {
    name: "Kritika Chauhan",
    role: "M.Sc. Student",
    email: "kritika.chauhan@niser.ac.in",
    displayEmail: "kritika.chauhan(at)niser.ac.in",
    photo: "assets/images/kritika.jpeg",
    initials: "KC",
    bioParagraphs: [
      "I am a fourth-year (seventh semester) Integrated Master’s student in Life Sciences at NISER. My interest is in how molecular machines acquire new functions and elaborate over evolutionary time, and in tracing how their sequences and structures were shaped as lineages diverged across the domains of life. This leads me to ask how much of that change was driven by selection and how much was historical contingency. My master’s thesis examines the evolution and divergence of an initiator-tRNA-binding protein in translation initiation, using phylogenetic and structural approaches to follow how a protein with a shared ancestor settled into distinct roles."
    ],
    selectedPapers: []
  }
];

window.LAB_ALUMNI = [
  {
    name: "Nikitha M. Kumaran",
    role: "M.Sc. Student, School of Biological Sciences, NISER",
    period: "",
    detailPeriod: "",
    currentPosition: "",
    email: "nikitha.mkumaran@niser.ac.in",
    photo: "",
    bio: "",
    quote: ""
  },
  {
    name: "Sumedha Malepati",
    role: "M.Sc. Student, School of Biological Sciences, NISER",
    period: "",
    detailPeriod: "",
    currentPosition: "",
    email: "sumedha.malepati@niser.ac.in",
    photo: "",
    bio: "",
    quote: ""
  },
  {
    name: "Shivanshi Gupta",
    role: "M.Sc. Student, School of Biological Sciences, NISER",
    period: "",
    detailPeriod: "",
    currentPosition: "",
    email: "shivanshi.gupta@niser.ac.in",
    photo: "",
    bio: "",
    quote: ""
  },
  {
    name: "Dr. Anup Kumar Ram",
    role: "Ph.D. Scholar",
    period: "joined July 2014",
    detailPeriod: "joined July 2014",
    currentPosition: "Postdoctoral Researcher, Umeå University (MIMS), Sweden",
    email: "anupram51190@niser.ac.in",
    photo: "assets/images/anup.jpg",
    bio: "Anup completed his M.Sc. in Microbiology from St. Xavier's College, Kolkata and earned his Ph.D. at NISER Bhubaneswar, investigating non-canonical start codon recognition, sequence context sensitivity, and the proteome-wide consequences of translation initiation fidelity defects in yeast. He is currently a Postdoctoral Researcher at Umeå University / MIMS, Sweden.",
    quote: ""
  },
  {
    name: "Aranyadeep Gayen",
    role: "Ph.D. Scholar",
    period: "",
    detailPeriod: "",
    currentPosition: "Former Ph.D. Researcher, School of Biological Sciences, NISER Bhubaneswar",
    email: "aranydeep.gayen@niser.ac.in",
    photo: "",
    bio: "Studied eIF2β zinc-binding domain interactions with eIF2γ and Met-tRNA[sub]i[/sub][sup]Met[/sup] recruitment in the Translational Control Research Group, NISER Bhubaneswar.",
    quote: ""
  },
  {
    name: "Subash",
    role: "Lab Member / Research Staff",
    period: "",
    detailPeriod: "",
    currentPosition: "Former Research Staff, School of Biological Sciences, NISER Bhubaneswar",
    email: "",
    photo: "assets/images/subash.jpg",
    bio: "Former member of the Translational Control Research Group at the School of Biological Sciences, NISER Bhubaneswar.",
    quote: ""
  },
  {
    name: "Pasha",
    role: "Ph.D. Scholar",
    period: "",
    detailPeriod: "",
    currentPosition: "Former Graduate Researcher, School of Biological Sciences, NISER Bhubaneswar",
    email: "",
    photo: "assets/images/pasha.jpg",
    bio: "Former graduate researcher in the Translational Control Research Group at the School of Biological Sciences, NISER Bhubaneswar.",
    quote: ""
  },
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
    email: "vivek.sahoo@med.uni-muenchen.de",
    photo: "assets/images/vivek.jpg",
    bio: "From Bhubaneswar, Vivek joined the lab in August 2014 to investigate cooperative tRNA binding and GTPase activity of eIF2γ and eIF2β. He subsequently pursued doctoral research at the Neuro-molecular Biology Unit, Clinic for Psychiatry and Psychotherapy, LMU Munich, Germany.",
    quote: ""
  }
];
