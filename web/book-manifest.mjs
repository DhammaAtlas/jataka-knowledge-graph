// Tiny static release registry. Only source-reviewed editions belong here.
// A full-reader listing is not a certification of historic OCR.
const historicPins={url:'https://tipitaka.lk/library/1878',
 pdf_sha256:'cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390',
 ocr_sha256:'7a9dc09fd20493af49fa771a3cc1be6330a427d7f416dc221c423e22265bd49d'};
export const bookManifest={
 ja28:{path:'data/books/ja28.json',legacyPath:'books/ja28.json',bytes:68862,sha256:'b4194e09436b83c6aed1cd4a4bb5d20320f57bf7af865c0c1f6181ec71b08c36',
  quality:'full_coverage_ocr_needs_review',adapter:'historic-ocr',layers:{english:'complete_public_domain',pali:'canonical_pinned',sinhala:'historic_provisional_ocr'},
  policy:{historic:historicPins,englishParagraphs:8,reviewedRows:75,unresolved:['137:21','137:23','137:37','138:13']}},
 ja3:{path:'data/books/ja3.json',legacyPath:'books/ja3.json',bytes:31196,sha256:'5077d629bbe76b0289174756c7b384c672701e7383f5a133424ec850654e3dd5',
  quality:'full_english_modern_sinhala_draft',adapter:'modern-draft',layers:{english:'complete_public_domain',pali:'canonical_pinned',sinhala:'modern_draft_historic_link_only'},
  policy:{historic:{...historicPins,scope:{start:[77,16],end:[79,30],next_heading:[79,32]},review:{rows:97,provisional:25,uncertain:70,nontext:2,certified:0},status:'link_only_ocr_needs_manual_review'},
   englishParagraphs:15,artwork:{archival:'illustrations/ja3/ja3-babbitt-young-1912-p017.webp',mural:'illustrations/ja3/ja3-golden-bowl-mural.webp'},cover:'mural',
   verseParagraph:13,teachingScene:'teaching',archivalArt:'archival',
   sourceCaption:'Chalmers 1895',sourceLink:{si:'1895 ඉංග්‍රීසි මුල් පිටපත ↗',en:'1895 English edition ↗'},
   readerLabel:{si:'සෙරිවාණිජ සම්පූර්ණ කතාව',en:'Complete Serivāṇija narrative'},
   englishDisclosure:'Complete 1895 English edition. Sinhala is a separately labelled new translation draft; the 1928 Sinhala source remains under review.',
   editionNote:{si:'ෆාර්තිං යනු 1895 ඉංග්‍රීසි සංස්කරණයේ ව්‍යවහාර කළ මුදල් නාමයකි; නූතන මුදල් පරිවර්තනයක් නොවේ.',en:'Farthing is the English edition’s denomination, not a conversion into modern currency.'}}},
 ja1:{
  "path": "data/books/ja1.json",
  "legacyPath": "books/ja1.json",
  "bytes": 91651,
  "sha256": "c1b1fda016f74711605cbf4d6a8b45c9e86e8465cd5ee0cd73a0c00a89a5ddfc",
  "quality": "full_english_modern_sinhala_draft",
  "adapter": "modern-draft",
  "layers": {
    "english": "complete_public_domain",
    "pali": "canonical_pinned",
    "sinhala": "modern_draft_historic_link_only"
  },
  "policy": {
    "historic": {
      "url": "https://tipitaka.lk/library/1878",
      "pdf_sha256": "cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390",
      "ocr_sha256": "7a9dc09fd20493af49fa771a3cc1be6330a427d7f416dc221c423e22265bd49d",
      "scope": {
        "start": [
          67,
          6
        ],
        "end": [
          74,
          13
        ],
        "next_heading": [
          74,
          14
        ]
      },
      "review": {
        "rows": 310,
        "provisional": 89,
        "uncertain": 210,
        "nontext": 9,
        "boundaries": 2,
        "certified": 0
      },
      "status": "link_only_ocr_needs_manual_review"
    },
    "englishParagraphs": 37,
    "artwork": {
      "archival": "illustrations/ja1/ja1-babbitt-young-1912-p050.webp",
      "mural": "illustrations/ja1/ja1-wise-caravan-mural.webp",
      "scene-foolish": "illustrations/ja1/ja1-foolish-mural.webp",
      "scene-occasion": "illustrations/ja1/ja1-occasion-mural.webp",
      "scene-refuges": "illustrations/ja1/ja1-refuges-mural.webp",
      "scene-teaching": "illustrations/ja1/ja1-teaching-mural.webp",
      "scene-transition": "illustrations/ja1/ja1-transition-mural.webp"
    },
    "cover": "mural",
    "verseParagraph": 35,
    "teachingScene": "teaching",
    "archivalArt": "archival",
    "sourceCaption": "Chalmers 1895",
    "sourceLink": {
      "si": "1895 ඉංග්‍රීසි මුල් පිටපත ↗",
      "en": "1895 English edition ↗"
    },
    "readerLabel": {
      "si": "අපණ්ණක සම්පූර්ණ කතාව",
      "en": "Complete Apaṇṇaka narrative"
    },
    "englishDisclosure": "Complete 1895 English edition. Sinhala is a separately labelled new translation draft; the 1928 Sinhala source remains under review.",
    "editionNote": {
      "si": "1895 සංස්කරණයේ සංක්ෂිප්ත පාඨ එලෙසම තබා ඇත. 1928 සංස්කරණයේ ජාතක පොතේ පෙරවදන මෙහි ඉංග්‍රීසි පාඨයට අයත් නොවේ. මුල් පොතට සබැඳිය පමණක් සපයා ඇත.",
      "en": "Abbreviated citations in the 1895 edition are not reconstructed. The collection prologue in the 1928 Sinhala edition has no matching English archive paragraph; the historic source remains link-only."
    }
  }
},
 ja4:{
  "path": "data/books/ja4.json",
  "legacyPath": "books/ja4.json",
  "bytes": 87167,
  "sha256": "a6ce57a65c32fceca6bf528b0d37011d98fdbbde61b260ec7500094a36dd256d",
  "quality": "full_english_modern_sinhala_draft",
  "adapter": "modern-draft",
  "layers": {
    "english": "complete_public_domain",
    "pali": "canonical_pinned",
    "sinhala": "modern_draft_historic_link_only"
  },
  "policy": {
    "historic": {
      "url": "https://tipitaka.lk/library/1878",
      "pdf_sha256": "cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390",
      "ocr_sha256": "7a9dc09fd20493af49fa771a3cc1be6330a427d7f416dc221c423e22265bd49d",
      "scope": {
        "start": [
          79,
          32
        ],
        "end": [
          87,
          10
        ],
        "next_heading": [
          87,
          12
        ]
      },
      "review": {
        "rows": 314,
        "provisional": 93,
        "uncertain": 209,
        "nontext": 10,
        "boundaries": 2,
        "certified": 0
      },
      "status": "link_only_ocr_needs_manual_review"
    },
    "englishParagraphs": 47,
    "artwork": {
      "mural": "illustrations/ja4/ja4-flower-gatherers-mural.webp"
    },
    "cover": "mural",
    "verseParagraph": 46,
    "teachingScene": "teaching",
    "sceneArt": "mural",
    "sourceCaption": "Chalmers 1895",
    "sourceLink": {
      "si": "1895 ඉංග්‍රීසි මුල් පිටපත ↗",
      "en": "1895 English edition ↗"
    },
    "readerLabel": {
      "si": "චුල්ලසෙට්ඨි සම්පූර්ණ කතාව",
      "en": "Complete Cūḷaseṭṭhi narrative"
    },
    "englishDisclosure": "Complete 1895 English edition. Sinhala is a separately labelled new translation draft; the 1928 Sinhala source remains under review.",
    "editionNote": {
      "si": "1895 සංස්කරණයේ ෆාර්තිං සහ පැන්ස යන මුදල් නාම එලෙසම දක්වා ඇත; නූතන මුදල් පරිවර්තනයක් නොවේ. 1928 මුල් සිංහල පොතේ සබැඳිය පමණක් දක්වා ඇත.",
      "en": "Farthing and pence are denominations in the 1895 edition, not modern currency conversions. The historical Sinhala print remains link-only."
    }
  }
},
 ja5:{
  "path": "data/books/ja5.json",
  "legacyPath": "books/ja5.json",
  "bytes": 33478,
  "sha256": "a9c1f214516566309d188851f4d2eff09ff9f911c762883bb8786e30b69b443a",
  "quality": "full_english_modern_sinhala_draft",
  "adapter": "modern-draft",
  "layers": {
    "english": "complete_public_domain",
    "pali": "canonical_pinned",
    "sinhala": "modern_draft_historic_link_only"
  },
  "policy": {
    "historic": {
      "url": "https://tipitaka.lk/library/1878",
      "pdf_sha256": "cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390",
      "ocr_sha256": "7a9dc09fd20493af49fa771a3cc1be6330a427d7f416dc221c423e22265bd49d",
      "scope": {
        "start": [
          87,
          12
        ],
        "end": [
          90,
          6
        ],
        "next_heading": [
          90,
          8
        ]
      },
      "review": {
        "rows": 116,
        "provisional": 25,
        "uncertain": 86,
        "nontext": 3,
        "boundaries": 2,
        "certified": 0
      },
      "status": "link_only_ocr_needs_manual_review"
    },
    "englishParagraphs": 17,
    "artwork": {
      "mural": "illustrations/ja5/ja5-rice-valuation-mural.webp"
    },
    "cover": "mural",
    "verseParagraph": 15,
    "teachingScene": "teaching",
    "sceneArt": "mural",
    "sourceCaption": "Chalmers 1895",
    "sourceLink": {
      "si": "1895 ඉංග්‍රීසි මුල් පිටපත ↗",
      "en": "1895 English edition ↗"
    },
    "readerLabel": {
      "si": "තණ්ඩුලනාළි සම්පූර්ණ කතාව",
      "en": "Complete Taṇḍulanāḷi narrative"
    },
    "englishDisclosure": "Complete 1895 English edition. Sinhala is a separately labelled new translation draft; the 1928 Sinhala source remains under review.",
    "editionNote": {
      "si": "1895 සංස්කරණයේ සහල් මිනුම හා දුර මිනුම් එලෙසම දක්වා ඇත. නූතන මුදල් හෝ භූගෝලීය මිනුමක් ලෙස නොගත යුතුය. 1928 මුල් සිංහල පොතේ සබැඳිය පමණක් දක්වා ඇත.",
      "en": "Rice and distance measures follow the 1895 edition; no modern conversion or geographic identification is asserted. The historical Sinhala print remains link-only."
    }
  }
},
 ja6:{
  "path": "data/books/ja6.json",
  "legacyPath": "books/ja6.json",
  "bytes": 46090,
  "sha256": "44b329df7f9024ca1ef49db9c02c0b4f47d9cea0cca606be180141349cba8001",
  "quality": "full_english_modern_sinhala_draft",
  "adapter": "modern-draft",
  "layers": {
    "english": "complete_public_domain",
    "pali": "canonical_pinned",
    "sinhala": "modern_draft_historic_link_only"
  },
  "policy": {
    "historic": {
      "url": "https://tipitaka.lk/library/1878",
      "pdf_sha256": "cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390",
      "ocr_sha256": "7a9dc09fd20493af49fa771a3cc1be6330a427d7f416dc221c423e22265bd49d",
      "scope": {
        "start": [
          90,
          8
        ],
        "end": [
          94,
          3
        ],
        "next_heading": [
          94,
          5
        ]
      },
      "review": {
        "rows": 158,
        "provisional": 18,
        "uncertain": 136,
        "nontext": 2,
        "boundaries": 2,
        "certified": 0
      },
      "status": "link_only_ocr_needs_manual_review"
    },
    "englishParagraphs": 23,
    "artwork": {
      "mural": "illustrations/ja6/ja6-brothers-reunited-mural.webp"
    },
    "cover": "mural",
    "verseParagraph": 18,
    "teachingScene": "pool",
    "sceneArt": "mural",
    "sourceCaption": "Chalmers 1895",
    "sourceLink": {
      "si": "1895 ඉංග්‍රීසි මුල් පිටපත ↗",
      "en": "1895 English edition ↗"
    },
    "readerLabel": {
      "si": "දේවධර්ම ජාතක සම්පූර්ණ කතාව",
      "en": "Complete Devadhamma narrative"
    },
    "englishDisclosure": "Complete 1895 English edition. Sinhala is a separately labelled new translation draft; the 1928 Sinhala source remains under review.",
    "editionNote": {
      "si": "1895 සංස්කරණයේ අටුවා කතාව වෙනම දක්වා ඇත. චරිතවල අදහස් ඓතිහාසික සාක්ෂි හෝ නූතන උපදෙස් ලෙස නොගත යුතුය. 1928 මුල් සිංහල පොතේ සබැඳිය පමණක් දක්වා ඇත.",
      "en": "The 1895 commentary and traditional identifications are presented as narrative, not historical fact or contemporary advice. The historical Sinhala print remains link-only."
    }
  }
},
 ja7:{
  "path": "data/books/ja7.json",
  "legacyPath": "books/ja7.json",
  "bytes": 24134,
  "sha256": "7efd01aa75e128e2181b4a06f65e4838af6a877c22cb48fa08ffb2bc09f08662",
  "quality": "full_english_modern_sinhala_draft",
  "adapter": "modern-draft",
  "layers": {
    "english": "complete_public_domain",
    "pali": "canonical_pinned",
    "sinhala": "modern_draft_historic_link_only"
  },
  "policy": {
    "familyOptIn": true,
    "historic": {
      "url": "https://tipitaka.lk/library/1878",
      "pdf_sha256": "cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390",
      "ocr_sha256": "7a9dc09fd20493af49fa771a3cc1be6330a427d7f416dc221c423e22265bd49d",
      "scope": {
        "start": [
          94,
          5
        ],
        "end": [
          95,
          40
        ],
        "next_heading": [
          96,
          0
        ]
      },
      "review": {
        "rows": 74,
        "provisional": 19,
        "uncertain": 51,
        "nontext": 2,
        "boundaries": 2,
        "certified": 0
      },
      "status": "link_only_ocr_needs_manual_review"
    },
    "englishParagraphs": 14,
    "artwork": {
      "mural": "illustrations/ja7/ja7-king-cares-for-child-mural.webp"
    },
    "cover": "mural",
    "verseParagraph": 12,
    "teachingScene": "appeal",
    "sceneArt": "mural",
    "sourceCaption": "Chalmers 1895",
    "sourceLink": {
      "si": "1895 ඉංග්‍රීසි මුල් පිටපත ↗",
      "en": "1895 English edition ↗"
    },
    "readerLabel": {
      "si": "කට්ඨහාරී ජාතක සම්පූර්ණ කතාව",
      "en": "Complete Wood Gatherer narrative"
    },
    "englishDisclosure": "Complete 1895 English edition. Sinhala is a separately labelled new translation draft; the 1928 Sinhala source remains under review.",
    "editionNote": {
      "si": "1895 සංස්කරණයේ අටුවා කතාව වෙනම දක්වා ඇත. චරිතවල අදහස් ඓතිහාසික සාක්ෂි හෝ නූතන උපදෙස් ලෙස නොගත යුතුය. 1928 මුල් සිංහල පොතේ සබැඳිය පමණක් දක්වා ඇත.",
      "en": "The 1895 commentary and traditional identifications are presented as narrative, not historical fact or contemporary advice. The historical Sinhala print remains link-only."
    }
  }
},
 ja8:{
  "path": "data/books/ja8.json",
  "legacyPath": "books/ja8.json",
  "bytes": 11631,
  "sha256": "07a6cbd35505055e89be469977b5d120937d246c4c873dbac9fbe09decf80d71",
  "quality": "complete_abridged_entry_modern_draft",
  "adapter": "modern-draft",
  "layers": {
    "english": "complete_abridged_public_domain",
    "pali": "canonical_pinned",
    "sinhala": "modern_draft_historic_link_only"
  },
  "policy": {
    "historic": {
      "url": "https://tipitaka.lk/library/1878",
      "pdf_sha256": "cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390",
      "ocr_sha256": "7a9dc09fd20493af49fa771a3cc1be6330a427d7f416dc221c423e22265bd49d",
      "scope": {
        "start": [
          96,
          0
        ],
        "end": [
          96,
          26
        ],
        "next_heading": [
          96,
          28
        ]
      },
      "review": {
        "rows": 27,
        "provisional": 11,
        "uncertain": 13,
        "nontext": 1,
        "boundaries": 2,
        "certified": 0
      },
      "status": "link_only_ocr_needs_manual_review"
    },
    "englishParagraphs": 5,
    "artwork": {
      "mural": "illustrations/ja8/ja8-grateful-king-mural.webp"
    },
    "cover": "mural",
    "verseParagraph": 3,
    "teachingScene": "gratitude",
    "sceneArt": "mural",
    "sourceCaption": "Chalmers 1895",
    "sourceLink": {
      "si": "1895 ඉංග්‍රීසි මුල් පිටපත ↗",
      "en": "1895 English edition ↗"
    },
    "readerLabel": {
      "si": "ගාමණී ජාතකයේ 1895 සංක්ෂිප්ත සටහන",
      "en": "Gamani Jātaka — complete abridged entry"
    },
    "englishDisclosure": "All five paragraphs of the 1895 abridged English entry. For the full linked narrative read the separate JA462 source. The stanzas differ; the 1928 Sinhala remains under review.",
    "editionNote": {
      "si": "මෙම සංක්ෂිප්ත සටහනේ සඳහන් සමවර ජාතකය වෙනම මූලාශ්‍රයකි. සිදුවීම් සමාන බව 1895 සංස්කරණය කියන නමුත් ගාථා වෙනස්ය. JA462 පාඨය ගාමණී ජාතකයේ පාඨය ලෙස නොදක්වයි.",
      "en": "The abridged entry explicitly refers to the distinct Samvara Jātaka (JA462): same incidents, different stanzas. The linked source is never merged into JA8."
    },
    "entryScope": "abridged_cross_reference"
  }
},
 ja9:{
  "path": "data/books/ja9.json",
  "legacyPath": "books/ja9.json",
  "bytes": 22460,
  "sha256": "5072b709368a4756645741a1b796d97714b6f52ddd346044770c71b47a879f5e",
  "quality": "full_english_modern_sinhala_draft",
  "adapter": "modern-draft",
  "layers": {
    "english": "complete_public_domain",
    "pali": "canonical_pinned",
    "sinhala": "modern_draft_historic_link_only"
  },
  "policy": {
    "historic": {
      "url": "https://tipitaka.lk/library/1878",
      "pdf_sha256": "cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390",
      "ocr_sha256": "7a9dc09fd20493af49fa771a3cc1be6330a427d7f416dc221c423e22265bd49d",
      "scope": {
        "start": [
          96,
          28
        ],
        "end": [
          98,
          14
        ],
        "next_heading": [
          98,
          16
        ]
      },
      "review": {
        "rows": 70,
        "provisional": 24,
        "uncertain": 36,
        "nontext": 8,
        "boundaries": 2,
        "certified": 0
      },
      "status": "link_only_ocr_needs_manual_review"
    },
    "englishParagraphs": 11,
    "artwork": {
      "mural": "illustrations/ja9/ja9-first-grey-hair-mural.webp"
    },
    "cover": "mural",
    "verseParagraph": 9,
    "teachingScene": "handover",
    "sceneArt": "mural",
    "sourceCaption": "Chalmers 1895",
    "sourceLink": {
      "si": "1895 ඉංග්‍රීසි මුල් පිටපත ↗",
      "en": "1895 English edition ↗"
    },
    "readerLabel": {
      "si": "මඛාදේව ජාතක සම්පූර්ණ කතාව",
      "en": "Complete Makhādeva narrative"
    },
    "englishDisclosure": "Complete 1895 English edition. Sinhala is a separately labelled new translation draft; the 1928 Sinhala source remains under review.",
    "editionNote": {
      "si": "1895 සංස්කරණයේ අටුවා කතාව හා කැනොනික පාළි ගාථාව වෙන වෙනම දක්වා ඇත. දීර්ඝ ආයුෂ හා පෙරභව හඳුනාගැනීම් අටුවා කතාවේ විස්තර මිස තහවුරු කළ ඓතිහාසික කරුණු නොවේ. 1928 මුල් සිංහල පොතේ සබැඳිය පමණි.",
      "en": "The 1895 commentary and traditional identifications are separate from the canonical Pāli stanza. Extraordinary lifetimes are narrative, not verified historical chronology. The historical Sinhala print remains link-only."
    }
  }
},
 ja10:{
  "path": "data/books/ja10.json",
  "legacyPath": "books/ja10.json",
  "bytes": 26033,
  "sha256": "3b64eb9d0107bb13bdca5897580f59df2e7607ce25ea646aa1e4f0d9e9157b1f",
  "quality": "full_english_modern_sinhala_draft",
  "adapter": "modern-draft",
  "layers": {
    "english": "complete_public_domain",
    "pali": "canonical_pinned",
    "sinhala": "modern_draft_historic_link_only"
  },
  "policy": {
    "historic": {
      "url": "https://tipitaka.lk/library/1878",
      "pdf_sha256": "cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390",
      "ocr_sha256": "7a9dc09fd20493af49fa771a3cc1be6330a427d7f416dc221c423e22265bd49d",
      "scope": {
        "start": [
          98,
          16
        ],
        "end": [
          100,
          14
        ],
        "next_heading": [
          100,
          15
        ]
      },
      "review": {
        "rows": 82,
        "provisional": 0,
        "uncertain": 72,
        "nontext": 8,
        "boundaries": 2,
        "certified": 0
      },
      "status": "link_only_ocr_needs_manual_review"
    },
    "englishParagraphs": 14,
    "artwork": {
      "mural": "illustrations/ja10/ja10-ascetic-peace-mural.webp"
    },
    "cover": "mural",
    "verseParagraph": 12,
    "teachingScene": "teaching",
    "sceneArt": "mural",
    "sourceCaption": "Chalmers 1895",
    "sourceLink": {
      "si": "1895 ඉංග්‍රීසි මුල් පිටපත ↗",
      "en": "1895 English edition ↗"
    },
    "readerLabel": {
      "si": "සුඛවිහාරී ජාතක සම්පූර්ණ කතාව",
      "en": "Complete Sukhavihāri narrative"
    },
    "englishDisclosure": "Complete 1895 English edition. Sinhala is a separately labelled new translation draft; the 1928 Sinhala source remains under review.",
    "editionNote": {
      "si": "1895 සංස්කරණයේ අටුවා කතාව හා කැනොනික පාලි ගාථාව වෙන වෙනම දක්වා ඇත. ධ්‍යාන සමාපත්ති හා පෙරභව හඳුනාගැනීම් අටුවා කතාවේ විස්තර මිස තහවුරු කළ ඓතිහාසික කරුණු නොවේ. 1928 මුල් සිංහල පොතේ සබැඳිය පමණි.",
      "en": "The 1895 commentary and traditional identifications are separate from the canonical Pāli stanza. Attainments and rebirth are narrative, not verified historical events. The historical Sinhala print remains link-only."
    }
  }
},
 ja11:{
  "path": "data/books/ja11.json",
  "legacyPath": "books/ja11.json",
  "bytes": 27267,
  "sha256": "1470fa605fc300aa7fe8a89ebbe93d0d97282a1194f3a4e1815fa9bd875ebbe5",
  "quality": "full_english_modern_sinhala_draft",
  "adapter": "modern-draft",
  "layers": {
    "english": "complete_public_domain",
    "pali": "canonical_pinned",
    "sinhala": "modern_draft_historic_link_only"
  },
  "policy": {
    "historic": {
      "url": "https://tipitaka.lk/library/1878",
      "pdf_sha256": "cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390",
      "ocr_sha256": "7a9dc09fd20493af49fa771a3cc1be6330a427d7f416dc221c423e22265bd49d",
      "scope": {
        "start": [
          100,
          15
        ],
        "end": [
          102,
          28
        ],
        "next_heading": [
          102,
          31
        ]
      },
      "review": {
        "rows": 91,
        "provisional": 59,
        "uncertain": 27,
        "nontext": 3,
        "boundaries": 2,
        "certified": 0
      },
      "status": "link_only_ocr_needs_manual_review"
    },
    "englishParagraphs": 14,
    "artwork": {
      "mural": "illustrations/ja11/ja11-night-herd-mural.webp"
    },
    "cover": "mural",
    "verseParagraph": 12,
    "teachingScene": "teaching",
    "sceneArt": "mural",
    "sourceCaption": "Chalmers 1895",
    "sourceLink": {
      "si": "1895 ඉංග්‍රීසි මුල් පිටපත ↗",
      "en": "1895 English edition ↗"
    },
    "readerLabel": {
      "si": "ලක්ඛණ මිග ජාතක සම්පූර්ණ කතාව",
      "en": "Complete Lakkhaṇa narrative"
    },
    "englishDisclosure": "Complete 1895 English edition. Sinhala is a separately labelled new translation draft; the 1928 Sinhala source remains under review.",
    "editionNote": {
      "si": "1895 සංස්කරණයේ අටුවා කතාව හා කැනොනික පාලි ගාථාව වෙන වෙනම දක්වා ඇත. සංඝ භේදය හා පෙරභව හඳුනාගැනීම් අටුවා කතාවේ විස්තර මිස තහවුරු කළ ඓතිහාසික කරුණු නොවේ. 1928 මුල් සිංහල පොතේ සබැඳිය පමණි.",
      "en": "The 1895 commentary and traditional identifications are separate from the canonical Pāli stanza. The schism account and rebirth identifications remain traditional narrative, not verified historical events. The historical Sinhala print remains link-only."
    }
  }
},
 ja12:{
  "path": "data/books/ja12.json",
  "legacyPath": "books/ja12.json",
  "bytes": 69670,
  "sha256": "90ecdc8ed9b0bf87f136f3b89866084c25a235e83ba4b8bd2c652198287c94fb",
  "quality": "full_english_modern_sinhala_draft",
  "adapter": "modern-draft",
  "layers": {
    "english": "complete_public_domain",
    "pali": "canonical_pinned",
    "sinhala": "modern_draft_historic_link_only"
  },
  "policy": {
    "historic": {
      "url": "https://tipitaka.lk/library/1878",
      "pdf_sha256": "cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390",
      "ocr_sha256": "7a9dc09fd20493af49fa771a3cc1be6330a427d7f416dc221c423e22265bd49d",
      "scope": {
        "start": [
          102,
          31
        ],
        "end": [
          109,
          36
        ],
        "next_heading": [
          110,
          2
        ]
      },
      "review": {
        "rows": 296,
        "provisional": 214,
        "uncertain": 72,
        "nontext": 8,
        "boundaries": 2,
        "certified": 0
      },
      "status": "link_only_ocr_needs_manual_review"
    },
    "englishParagraphs": 34,
    "artwork": {
      "mural": "illustrations/ja12/ja12-banyan-listens-to-doe-mural.webp"
    },
    "cover": "mural",
    "familyOptIn": true,
    "verseParagraph": 30,
    "teachingScene": "teaching",
    "sceneArt": "mural",
    "sourceCaption": "Chalmers 1895",
    "sourceLink": {
      "si": "1895 ඉංග්‍රීසි මුල් පිටපත ↗",
      "en": "1895 English edition ↗"
    },
    "readerLabel": {
      "si": "නිග්‍රෝධමිග ජාතක සම්පූර්ණ කතාව",
      "en": "Complete Banyan Deer narrative"
    },
    "englishDisclosure": "Complete 1895 English edition. Sinhala is a separately labelled new translation draft; the 1928 Sinhala source remains under review.",
    "editionNote": {
      "si": "1895 සංස්කරණයේ අටුවා කතාව හා කැනොනික පාලි ගාථාව වෙන වෙනම දක්වා ඇත. පෙරභව හඳුනාගැනීම් සහ විස්තර අටුවා කතාවට අයත් වන අතර ඒවා තහවුරු කළ ඓතිහාසික කරුණු නොවේ. 1928 මුල් සිංහල පොතේ සබැඳිය පමණි.",
      "en": "The 1895 commentary and traditional identifications are separate from the canonical Pāli stanza. The accusations, inquiry, rescue and rebirth identifications remain traditional narrative, not verified historical events. The historical Sinhala print remains link-only."
    }
  }
},
 ja13:{
  "path": "data/books/ja13.json",
  "legacyPath": "books/ja13.json",
  "bytes": 22924,
  "sha256": "54d71e34781c1236425b0ad9b402f58f6bfe792fa5e0f0030d778c3a091e09e6",
  "quality": "full_english_modern_sinhala_draft",
  "adapter": "modern-draft",
  "layers": {
    "english": "complete_public_domain",
    "pali": "canonical_pinned",
    "sinhala": "modern_draft_historic_link_only"
  },
  "policy": {
    "historic": {
      "url": "https://tipitaka.lk/library/1878",
      "pdf_sha256": "cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390",
      "ocr_sha256": "7a9dc09fd20493af49fa771a3cc1be6330a427d7f416dc221c423e22265bd49d",
      "scope": {
        "start": [
          110,
          2
        ],
        "end": [
          111,
          22
        ],
        "next_heading": [
          111,
          25
        ]
      },
      "review": {
        "rows": 66,
        "provisional": 51,
        "uncertain": 10,
        "nontext": 3,
        "boundaries": 2,
        "certified": 0
      },
      "status": "link_only_ocr_needs_manual_review"
    },
    "englishParagraphs": 11,
    "artwork": {
      "mural": "illustrations/ja13/ja13-doe-warning-mural.webp"
    },
    "cover": "mural",
    "familyOptIn": true,
    "verseParagraph": 7,
    "teachingScene": "grove-deity",
    "sceneArt": "mural",
    "sourceCaption": "Chalmers 1895",
    "sourceLink": {
      "si": "1895 ඉංග්‍රීසි මුල් පිටපත ↗",
      "en": "1895 English edition ↗"
    },
    "readerLabel": {
      "si": "කණ්ඩින ජාතක සම්පූර්ණ කතාව",
      "en": "Complete Kaṇḍina narrative"
    },
    "englishDisclosure": "Complete 1895 English edition. Sinhala is a separately labelled new translation draft; the 1928 Sinhala source remains under review.",
    "editionNote": {
      "si": "1895 අටුවා කතාවෙහි සතකු දඩයම් කර මැරීම හා ස්ත්‍රීන් අවමානයට ලක් කරන පැරණි අදහස් මූලාශ්‍රයට අදාළ ප්‍රකාශ ලෙස රැක තබා ඇත; මෙම කියවනය ඒවා අනුමත නොකරයි. 2 හා 10 ඡේද සංස්කාරක සටහන්ය. ඉංග්‍රීසි ගාථාව හා කැනොනික පාලි පාඨය වෙන වෙනම දක්වා ඇත. 1928 මුල් සිංහල පොතට සබැඳිය පමණි.",
      "en": "The archival commentary includes animal killing and historical disparagement of women. These are preserved as source-attributed statements, not endorsed. Paragraphs 2 and 10 are edition notes. The English rendering and canonical Pāli are separate; the 1928 Sinhala print is link-only."
    }
  }
},
 ja14:{
  "path": "data/books/ja14.json",
  "legacyPath": "books/ja14.json",
  "bytes": 32172,
  "sha256": "44aa38bc5259fb305c34ef53668078e476a33c0170b008b4c8737f075af8cf5d",
  "quality": "full_english_modern_sinhala_draft",
  "adapter": "modern-draft",
  "layers": {
    "english": "complete_public_domain",
    "pali": "canonical_pinned",
    "sinhala": "modern_draft_historic_link_only"
  },
  "policy": {
    "historic": {
      "url": "https://tipitaka.lk/library/1878",
      "pdf_sha256": "cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390",
      "ocr_sha256": "7a9dc09fd20493af49fa771a3cc1be6330a427d7f416dc221c423e22265bd49d",
      "scope": {
        "start": [
          111,
          25
        ],
        "end": [
          113,
          40
        ],
        "next_heading": [
          114,
          0
        ]
      },
      "review": {
        "rows": 100,
        "provisional": 66,
        "uncertain": 29,
        "nontext": 3,
        "boundaries": 2,
        "certified": 0
      },
      "status": "link_only_ocr_needs_manual_review"
    },
    "englishParagraphs": 16,
    "artwork": {
      "mural": "illustrations/ja14/ja14-deer-return-mural.webp"
    },
    "cover": "mural",
    "familyOptIn": true,
    "verseParagraph": 14,
    "teachingScene": "release",
    "sceneArt": "mural",
    "sourceCaption": "Chalmers 1895",
    "sourceLink": {
      "si": "1895 ඉංග්‍රීසි මුල් පිටපත ↗",
      "en": "1895 English edition ↗"
    },
    "readerLabel": {
      "si": "වාතමිග ජාතක සම්පූර්ණ කතාව",
      "en": "Complete Vātamiga narrative"
    },
    "englishDisclosure": "Complete 1895 English edition. Sinhala is a separately labelled new translation draft; the 1928 Sinhala source remains under review.",
    "editionNote": {
      "si": "1895 අටුවා කතාවෙහි දින හතක් ආහාර නොගැනීම, පුද්ගලයකුට බලපෑම් කිරීම සහ සතකු සිර කිරීම කතා සිදුවීම් ලෙස දක්වා ඇත; ඒවා අනුගමනය කිරීමට උපදෙස් නොවේ. 9 ඡේදයේ “hound by the bonds” යන්න එලෙසම රැක ඇත; සිංහල කෙටුම්පත සන්දර්භය අනුව බැඳී සිටීමේ අර්ථය දක්වයි. 14 ඡේදය ඉංග්‍රීසි ගාථා අර්ථයයි. එහි “At borne” යන මුද්‍රිත පාඨය එලෙසම තබා ඇති අතර සිංහල කෙටුම්පතෙහි නිවස යන සන්දර්භීය අර්ථය භාවිත කර ඇත. කැනොනික පාලි පාඨය වෙනමයි. 1928 මුල් සිංහල පොතට සබැඳිය පමණි.",
      "en": "The archive includes refusal of food for seven days, coercion and animal trapping; these source-attributed events are not advice. Paragraph 14 is the English rendering. The archive’s “hound by the bonds” (paragraph 9, contextual bound) and “At borne” (paragraph 14) are preserved exactly; the new Sinhala draft uses the contextual residence/home sense. Canonical Pāli is separate; the 1928 Sinhala print is link-only."
    }
  }
},
 ja15:{
  "path": "data/books/ja15.json",
  "legacyPath": "books/ja15.json",
  "bytes": 15258,
  "sha256": "a41cbe9b451c96106b70b7795f1763bfeb648a3a44a7ea46d06d87c5f63c4587",
  "quality": "full_english_modern_sinhala_draft",
  "adapter": "modern-draft",
  "layers": {
    "english": "complete_public_domain",
    "pali": "canonical_pinned",
    "sinhala": "modern_draft_historic_link_only"
  },
  "policy": {
    "historic": {
      "url": "https://tipitaka.lk/library/1878",
      "pdf_sha256": "cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390",
      "ocr_sha256": "7a9dc09fd20493af49fa771a3cc1be6330a427d7f416dc221c423e22265bd49d",
      "scope": {
        "start": [
          114,
          0
        ],
        "end": [
          114,
          34
        ],
        "next_heading": [
          115,
          0
        ]
      },
      "review": {
        "rows": 35,
        "provisional": 13,
        "uncertain": 19,
        "nontext": 1,
        "boundaries": 2,
        "certified": 0
      },
      "status": "link_only_ocr_needs_manual_review"
    },
    "englishParagraphs": 8,
    "artwork": {
      "mural": "illustrations/ja15/ja15-mother-asks-teacher-mural.webp"
    },
    "cover": "mural",
    "familyOptIn": true,
    "verseParagraph": 6,
    "teachingScene": "teaching",
    "sceneArt": "mural",
    "sourceCaption": "Chalmers 1895",
    "sourceLink": {
      "si": "1895 ඉංග්‍රීසි මුල් පිටපත ↗",
      "en": "1895 English edition ↗"
    },
    "readerLabel": {
      "si": "ඛරාදිය ජාතක සම්පූර්ණ කතාව",
      "en": "Complete Kharādiya narrative"
    },
    "englishDisclosure": "Complete 1895 English edition. Sinhala is a separately labelled new translation draft; the 1928 Sinhala source remains under review.",
    "editionNote": {
      "si": "සම්පූර්ණ අටුවා කතාවෙහි මුව පැටවෙකු උගුලකට හසු වී මිය යයි. 6 ඡේදය චාමර්ස්ගේ ඉංග්‍රීසි ගාථා අර්ථයයි; හත පිළිබඳ වචන එම ඉංග්‍රීසි සංස්කරණයට අනුවම තබා ඇත. කැනොනික පාලි පාඨය වෙනමයි. 1928 මුල් සිංහල පොතට සබැඳිය පමණි.",
      "en": "The complete commentary includes a young deer trapped and killed. Paragraph 6 preserves Chalmers’ English rendering of the verse, including his interpretation of seven tricks. Canonical Pāli is separate; the 1928 Sinhala print is link-only."
    }
  }
},
 ja16:{
  "path": "data/books/ja16.json",
  "legacyPath": "books/ja16.json",
  "bytes": 37357,
  "sha256": "5ba46ed82142ebbf96e4bd296f061eae63b91aa56a76b57ec42e352c30df0fba",
  "quality": "full_english_modern_sinhala_draft",
  "adapter": "modern-draft",
  "layers": {
    "english": "complete_public_domain",
    "pali": "canonical_pinned",
    "sinhala": "modern_draft_historic_link_only"
  },
  "policy": {
    "historic": {
      "url": "https://tipitaka.lk/library/1878",
      "pdf_sha256": "cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390",
      "ocr_sha256": "7a9dc09fd20493af49fa771a3cc1be6330a427d7f416dc221c423e22265bd49d",
      "scope": {
        "start": [
          115,
          0
        ],
        "end": [
          117,
          41
        ],
        "next_heading": [
          118,
          0
        ]
      },
      "review": {
        "rows": 120,
        "provisional": 47,
        "uncertain": 70,
        "nontext": 1,
        "boundaries": 2,
        "certified": 0
      },
      "status": "link_only_ocr_needs_manual_review"
    },
    "englishParagraphs": 16,
    "artwork": {
      "mural": "illustrations/ja16/ja16-return-to-mother-mural.webp"
    },
    "cover": "mural",
    "familyOptIn": true,
    "verseParagraph": 13,
    "teachingScene": "lesson",
    "sceneArt": "mural",
    "sourceCaption": "Chalmers 1895",
    "sourceLink": {
      "si": "1895 ඉංග්‍රීසි මුල් පිටපත ↗",
      "en": "1895 English edition ↗"
    },
    "readerLabel": {
      "si": "තිපල්ලත්ථ මිග ජාතක සම්පූර්ණ කතාව",
      "en": "Complete Tipallatthamiga narrative"
    },
    "englishDisclosure": "Complete 1895 English edition. Sinhala is a separately labelled new translation draft; the 1928 Sinhala source remains under review.",
    "editionNote": {
      "si": "සම්පූර්ණ අටුවා කතාවෙහි මුව පැටවෙකු උගුලකට හසු වුවත් ජීවිතය බේරා ගනියි. 13 ඡේදය චාමර්ස්ගේ ඉංග්‍රීසි ගාථා අර්ථයයි; උපාය හය පිළිබඳ වචන එම සංස්කරණයට අනුවම තබා ඇත. කැනොනික පාලි පාඨය වෙනමයි. 1928 මුල් සිංහල පොතට සබැඳිය පමණි.",
      "en": "The complete commentary includes trapping and hunting, but the young deer survives. Paragraph 13 preserves Chalmers’ English rendering of the verse, including his interpretation of six tricks. Canonical Pāli is separate; the 1928 Sinhala print is link-only."
    }
  }
},
 ja17:{
  "path": "data/books/ja17.json",
  "legacyPath": "books/ja17.json",
  "bytes": 18643,
  "sha256": "5b923a2bbd60651063481dc9cc092ef563101e5098f96f929a9aa3ff92e08565",
  "quality": "full_english_modern_sinhala_draft",
  "adapter": "modern-draft",
  "layers": {
    "english": "complete_public_domain",
    "pali": "canonical_pinned",
    "sinhala": "modern_draft_historic_link_only"
  },
  "policy": {
    "historic": {
      "url": "https://tipitaka.lk/library/1878",
      "pdf_sha256": "cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390",
      "ocr_sha256": "7a9dc09fd20493af49fa771a3cc1be6330a427d7f416dc221c423e22265bd49d",
      "scope": {
        "start": [
          118,
          0
        ],
        "end": [
          118,
          40
        ],
        "next_heading": [
          119,
          0
        ]
      },
      "review": {
        "rows": 41,
        "provisional": 15,
        "uncertain": 21,
        "nontext": 3,
        "boundaries": 2,
        "certified": 0
      },
      "status": "link_only_ocr_needs_manual_review"
    },
    "englishParagraphs": 8,
    "artwork": {
      "mural": "illustrations/ja17/ja17-hermit-reconciles-friends-mural.webp"
    },
    "cover": "mural",
    "verseParagraph": 6,
    "teachingScene": "teaching",
    "sceneArt": "mural",
    "sourceCaption": "Chalmers 1895",
    "sourceLink": {
      "si": "1895 ඉංග්‍රීසි මුල් පිටපත ↗",
      "en": "1895 English edition ↗"
    },
    "readerLabel": {
      "si": "මාලුත ජාතක සම්පූර්ණ කතාව",
      "en": "Complete Māluta narrative"
    },
    "englishDisclosure": "Complete 1895 English edition. Sinhala is a separately labelled new translation draft; the 1928 Sinhala source remains under review.",
    "editionNote": {
      "si": "1895 සංස්කරණයේ 6 ඡේදය ඉංග්‍රීසි ගාථා අර්ථයයි; කැනොනික පාලි ගාථාව වෙනමයි. මෙය කාලගුණය පිළිබඳ පොදු නීතියක් නොවේ. අටුවාවේ පෙරභව හඳුනාගැනීම් සහ පළමු මාර්ග ඵලය පිළිබඳ විස්තර සම්ප්‍රදායික කතාවට අයත් වන අතර තහවුරු කළ ඓතිහාසික කරුණු නොවේ. 1928 මුල් සිංහල පොතට සබැඳිය පමණි.",
      "en": "Paragraph 6 is Chalmers’ English verse; canonical Pāli is separate. The weather statement is traditional narrative, not a general weather law. Attainments and rebirth identifications are commentary-scoped, not historical authentication. The 1928 Sinhala print remains link-only."
    }
  }
}
};
const SHA=/^[a-f0-9]{64}$/;
const layersFor={ 'historic-ocr':{quality:'full_coverage_ocr_needs_review',sinhala:'historic_provisional_ocr'},
 'modern-draft':{quality:'full_english_modern_sinhala_draft',sinhala:'modern_draft_historic_link_only'}};
export function validateBookManifest(manifest){
 if(!manifest||typeof manifest!=='object'||Array.isArray(manifest))throw Error('Invalid full-reader registry');
 for(const [id,entry] of Object.entries(manifest)){
   const abridged=entry?.policy?.entryScope==='abridged_cross_reference';
   if(entry?.policy?.entryScope!==undefined&&!abridged)throw Error('Unknown source edition scope: '+id);
   const expected=Object.hasOwn(layersFor,entry?.adapter)?layersFor[entry.adapter]:null;
   if(!/^ja[1-9]\d*$/.test(id)||!expected||entry.path!=='data/books/'+id+'.json'||entry.legacyPath!=='books/'+id+'.json'||
      !SHA.test(entry.sha256??'')||!Number.isSafeInteger(entry.bytes)||entry.bytes<1||entry.bytes>5*1024*1024||
      entry.quality!==(abridged?'complete_abridged_entry_modern_draft':expected.quality)||entry.layers?.english!==(abridged?'complete_abridged_public_domain':'complete_public_domain')|| (abridged&&(id!=='ja8'||entry.adapter!=='modern-draft'))||entry.layers?.pali!=='canonical_pinned'||
      entry.layers?.sinhala!==expected.sinhala||!Number.isSafeInteger(entry.policy?.englishParagraphs)||entry.policy.englishParagraphs<1||
      !entry.policy.historic||!SHA.test(entry.policy.historic.pdf_sha256??'')||!SHA.test(entry.policy.historic.ocr_sha256??''))
      throw Error('Invalid full-reader registry entry: '+id);
   const p=entry.policy;
   if(entry.adapter==='modern-draft'){
     const r=p.historic.review,scope=p.historic.scope;
     if(p.historic.status!=='link_only_ocr_needs_manual_review'||!r||r.certified!==0||
        !['rows','provisional','uncertain','nontext'].every(k=>Number.isSafeInteger(r[k])&&r[k]>=0)||
        (r.boundaries!==undefined&&(!Number.isSafeInteger(r.boundaries)||r.boundaries<0))||
        r.rows!==r.provisional+r.uncertain+r.nontext+(r.boundaries??0)||
        !['start','end','next_heading'].every(k=>Array.isArray(scope?.[k])&&scope[k].length===2&&scope[k].every(Number.isSafeInteger))||
        !p.artwork||!Object.hasOwn(p.artwork,p.cover)||Object.values(p.artwork).some(x=>typeof x!=='string'||!new RegExp('^illustrations/'+id+'/[a-z0-9_-]+[.]webp$').test(x)))
       throw Error('Invalid modern-edition policy: '+id);
   }else if(!Number.isSafeInteger(p.reviewedRows)||p.reviewedRows<1||!Array.isArray(p.unresolved)||new Set(p.unresolved).size!==p.unresolved.length||p.unresolved.some(x=>!/^\d+:\d+$/.test(x)))
     throw Error('Invalid historical-edition policy: '+id);
 }
 return manifest;
}
function freeze(value){if(value&&typeof value==='object'&&!Object.isFrozen(value)){for(const v of Object.values(value))freeze(v);Object.freeze(value);}return value;}
freeze(validateBookManifest(bookManifest));
export const bookIndex=Object.freeze(Object.fromEntries(Object.entries(bookManifest).map(([id,e])=>[id,e.path])));
export const bookEntry=(id,manifest=bookManifest)=>Object.hasOwn(manifest,id)?manifest[id]:null;
