# Jātaka Cosmos pilot source audit

## Primary source stack

1. **Canonical Pāli stanza**: SuttaCentral Mahāsaṅgīti (MS) edition, Bilara exact byte pins and segment IDs in `packs/source-pins.json`. The three pilots have one stanza each. Ja 1’s `ja1:1.1` is the homage, not the pilot stanza. Preserve all four original numbered segments verbatim, but do not treat chapter headers or colophons as verse. [Licensing](https://suttacentral.net/licensing): original Buddhist texts are public domain; SuttaCentral's own material is CC0. Modern Bhikkhu Sujato **English verse translation** is separate, matched at the same segment IDs, and covered by SuttaCentral CC0 policy for its original material. Do not represent a canonical verse as containing the later prose plot.
2. **Jātaka commentary and plot**: Viggo Fausbøll (ed.), *The Jātaka together with its Commentary*, Roman-script Pāli vol. I (Trübner, London, 1877); [inspectable edition](https://static.sirimangalo.org/pdf/jataka1.pdf). Robert Chalmers (trans.), E. B. Cowell (ed.), *The Jātaka*, vol. I (Cambridge University Press, 1895); [original edition scan](https://www.discoveringbuddha.org/wp-content/uploads/2016/08/CUP-Jataka-vol-1-Chalmers-Cowell-1895.pdf) and [public-domain text catalog](https://indike.org/pramana/in.bauddha.theravada.sp.khuddaka.jataka!jatakatthavannana~en-cowell). The original 1895 translation is public domain; that does not additionally license later formatting, illustrations, OCR, or editorial matter. Link original scans, use original retellings as needed, cite the printed work/page and layer for every relation. Square bracket pages in the Chalmers transcription are Fausbøll’s **Pāli pages**, NOT English printed pagination.
3. **Traditional Sinhala numbering**: [University of Sri Jayewardenepura Pansiyapanas Jātaka index](https://www.sjp.ac.lk/buddhism/download-buddhist-555-jathaka-katha-free-pdf/). The medieval Sinhala work is not the modern editor’s copyright; the modern text/PDF and scan permissions are unverified. “Free download” is not a redistribution grant. Keep only links, title identifiers and factual crosswalk. Original Sinhala retellings independently written from the public-domain Chalmers layer are safe editorial derivations and must be labeled “අටුවාව ඇසුරින් සකස් කළ නව සිංහල සාරාංශය” (not verified verbatim Sinhala/BJT). Do not mirror institutional PDF scans.
4. **Older witnesses** (supplemental, never imply verified against unseen folios). Royal Danish Library PA (Sinh.) 22, Cod. Pal. XXVI, the palm-leaf Pāli commentary manuscript on which Fausbøll chiefly relied: catalog pp. 33–35 gives Ja1 folio gṛ r.5, Ja3 gḷ v.2, Ja12 ghū r.1. Royal Danish Library Rask ES (Sinh.) 2 is a Sinhala *Eḷu Jātaka-pota* copy dated 1812 in its colophon. [Primary catalogue](https://www.kb.dk/e-mat/dod/130022081838-bw.pdf). Published Gogerly 1847 journal scan [Tamil Digital Library](https://www.tamildigitallibrary.in/admin/assets/periodicals/TVA_PRL_0034468/TVA_PRL_0034468_Journal_of_the_Ceylon_branch_of_the_Royal_Asiatic_Society_1847_no_3.pdf), printed pp.112–113, does contain all three English stanzas; longer legend accounts on pp.117ff include #1 and #3, not #12. [Royal Asiatic Society catalogue](https://royalasiaticarchives.org/index.php/informationobject/browse?creators=23569&repos=452&sort=alphabetic&sortDir=asc&subjects=23539&topLod=0) independently records a pre-6 November 1847 Gogerly notebook with all three verses. [Rhys Davids’ 1880 *Buddhist Birth Stories*](https://www.gutenberg.org/cache/epub/51880/pg51880-images.html) is another inspectable early English commentary rendering (all three); follow its starting printed page for precise anchors. Neither scan dates the ancient underlying narrative.

## Crosswalk and story evidence

| Canonical | English Chalmers 1895 | Traditional Sinhala USJ index | Commentary plot and identity receipts |
|---|---|---|---|
| ja1 · Apaṇṇaka; අපණ්ණක ජාතකය | I pp. 1–8; [readable text](https://www.wisdomlib.org/buddhism/book/jataka-tales-english/d/doc80047.html) | 001 [USJ item](https://dr.lib.sjp.ac.lk/handle/123456789/2151) | Fausbøll I [98–104]: two traders, first discards water on a deceptive promise, second keeps water after asking for signs of rain and crosses safely. I [106], final identification: Devadatta is identified as the first merchant and the Buddha as the wise merchant. Use story-world predicate “protects” only tied to the checking/keeping-water episode; reflect practical judgment as editorial, not explicit canonical causation. |
| ja3 · Serivavāṇija (MS), Serivāṇija (Chalmers); සේරිවාණිජ ජාතකය | I pp. 12–14; [readable text](https://www.wisdomlib.org/buddhism/book/jataka-tales-english/d/doc80049.html) | 003 [USJ item](https://dr.lib.sjp.ac.lk/handle/123456789/2153) | Fausbøll I [111–113]: two traders both called Serivan in the translation; first conceals the value of a gold bowl; second discloses it and exchanges his money and wares, keeping scales, bag and boat fare by consent. Grandmother and granddaughter are distinct unnamed roles. Conclusion [113] specifically identifies Devadatta as first trader, Buddha as second. Canonical verse refers to regret after failing in True Dhamma; “honest bargaining” is commentary-based teaching/application, not the verse's literal claim. |
| ja12 · Nigrodhamiga; නිග්‍රෝධමිග ජාතකය | I pp. 36–42; [readable text](https://www.wisdomlib.org/buddhism/book/jataka-tales-english/d/doc80058.html) | **016**, not 012 [USJ item](https://dr.lib.sjp.ac.lk/handle/123456789/2166) | Fausbøll I [149–153]: Nigrodha/Banyan and Sākha/Branch lead separate deer herds; Nigrodha offers himself in place of a pregnant doe after Sākha declines, prompting Brahmadatta to grant progressively wider protection. [153] final traditional identifications: Buddha→Nigrodha, Devadatta→Sākha, Ānanda→king, the renunciant→doe, Prince Kumāra Kassapa→fawn. Preserve those as commentary `identified_as`, not independent historically proven identities. At [152] distinguish widening protections in the narrative from later editorial association with “compassion”. |

Recommended evidence fields: `work_id, witness_id, textual_layer, segment_ids or printed page, pinned file sha256, quote/license if applicable, assertion_status, direction, scope`. A link to a Pāli stanza cannot verify a plot/character edge from commentarial prose. If using only a story-level chapter locator, mark `verified_source_locator` rather than pretending paragraph/line-level raw hash coverage. Preserve alternate spellings and explicitly maintain different identifications by story and edition.

### Additional exact commentary byte pin

`commentary-pin.json` is a separately verified English commentary witness, T. W. Rhys Davids (1880), PG HTML 51880. Its three tested HTML identifiers are `#No_1_Holding_to_the_Truth`, `#No_3`, and `#No_12`; the next story’s heading is an explicit exclusive boundary. Printed starts 134, 153, and 199. This downloadable exact-byte witness can independently repin commentary/retelling links without mutating the 1895 Chalmers work ID. Rhys Davids describes the branch herd leader in Ja12 as “Monkey Deer” rather than Chalmers’s “Branch Deer”; both are linked to Sākha in their own commentary, so retain the witness-specific alias. The [1877 Fausbøll PDF](https://static.sirimangalo.org/pdf/jataka1.pdf) byte SHA-256 was `2b6daab14229ad94219b12e867185222e4460362bb948b1beec184fcb6b1a6f6`; cite/link this scan, not the modern image file in the hosted site.

## What the published SHA-256 checks bind

- The canonical Bilara file hash binds every byte of its immutable revision; each published selection must match one complete, contiguous numbered stanza.
- A commentary mirror hash marked `wisdomlib-story-content-v1` binds the checked story title, ordered in-story page markers and normalized paragraphs between its content and footnotes markers. It ignores surrounding navigation, links' markup, layout, and footnote marker superscripts. Missing bounds, a different story, changed prose, or changed marker order fails verification. Mirror markers are locator evidence, not a correction to a print edition’s pagination.
- `usj-catalogue-row-v1` binds the exact edition number, visible title, repository host and handle pathname. It ignores unrelated rows, navigation and page layout. It is not a hash of the hosted Sinhala PDF.

## First expansion: Sasapaṇḍita and Mahākapi

Both new stories use the same three layers as the pilot. Only one complete four-segment canonical stanza is published for each, not the whole canonical poem. Neither modern Sinhala scans nor verbatim English mirror prose are redistributed. The family summaries and discussion questions are original editorial text. Printed pagination before brackets belongs to the 1897 English edition; brackets are the Fausbøll Pāli commentary pagination.

| ID | Canonical pinned Pāli excerpt | English commentary | Sinhala catalog |
|---|---|---|---|
| ja316 | [Sasapaṇḍita](https://suttacentral.net/ja316/pli/ms), 3.1–3.4 (hospitality scene, monkey's offering) | [Francis and Neil, 1897, III 34–37](https://www.wisdomlib.org/buddhism/book/jataka-tales-english/d/doc80486.html), Fausbøll III 51–56; stable normalized mirror marker list [35,36,37] | [USJ #308](https://dr.lib.sjp.ac.lk/handle/123456789/2468), indexed label 308 sasa Jathakaya |
| ja407 | [Mahākapi](https://suttacentral.net/ja407/pli/ms), 1.1–1.4 (the king addresses the monkey king about the bridge) | [Francis and Neil, 1897, III 225–227](https://www.wisdomlib.org/buddhism/book/jataka-tales-english/d/doc80577.html), Fausbøll III 369–375; stable normalized markers [225,226,227] | [USJ #396](https://dr.lib.sjp.ac.lk/handle/123456789/2560), indexed label 396 maha kapi Jathakaya |

[Original 1897 volume III page images](https://static.sirimangalo.org/pdf/cowelljataka3.pdf) verify translators and chapter starts. The mirror's collection-level attribution to Robert Chalmers is not specific to these texts. Ja407 is not Ja516, the well-rescue story of the same title, separately indexed by USJ as #502. In this release the display title distinguishes the bridge story, and no identity or plot was copied from Ja516. The bridge is neither an instruction to imitate the action nor a guarantee of physical safety; the family question asks for safe help.

## Identity receipts (research metadata, not historical facts)

- **Ja316** bounded normalized commentary paragraph 14, SHA-256 `670e2f284fb5df02cf97cbedbca31a330ea2a441f98a1f45c855d698c99f9b41`: the commentary identifies the Buddha with the wise hare, Ānanda with the otter, Moggallāna with the jackal, Sāriputta with the monkey. These identities are separate from the canonical excerpt; Sakka's identity in the plot is not proof of a separate past-life identification.
- **Ja407** bounded normalized paragraph 12, SHA-256 `0d93f12a9d1188f4a0a18b3cd7f7beb7ac3badf8b63d91ae278114136c88a689`: the commentary identifies the Buddha with the monkey king, Ānanda with the human king, and the assembly with the monkey's followers. The chosen edition's closing paragraph does not separately identify an antagonist as Devadatta; do not import Ja516's present-life frame.

## Vessantara (Ja547): edition-specific family reading

- [MS/Bilara Pāli](https://suttacentral.net/ja547/pli/ms): `ja547:224.1–224.4`, one complete selected stanza, not the complete poem. Exact canonical input at pinned revision `8105c9fa86e604e7aa7399fc3b2453faceac9686`, SHA-256 `eb31bc079631f9718e81811a26be3c5458958ad02816ecc3097d0bf6e63713cf`.
- [Cowell and Rouse, vol. VI, Entering the Forest](https://ancient-buddhist-texts.net/English-Texts/Jataka/547.htm#:~:text=The%20Yakkhas%20made%20the%20journey%20short): the journey is shortened out of sympathy for the children at English stanza **226**, not **224**. English 224 describes Maddī marvelling at the trees and aligns with MS 222. The independent [edition-alignment registry](../packs/verse-alignments.json) fingerprints both witness passages and the contrasting canonical stanza. It guards a human-reviewed crosswalk; it does not infer any general numerical offset.
- [English commentary pp. 246–305](https://www.wisdomlib.org/buddhism/book/jataka-tales-english/d/doc80728.html), [1907 edition scan](https://static.sirimangalo.org/pdf/cowelljataka6.pdf#page=2): the selected mirror contains 956 checked narrative paragraphs and native mirror markers 247–305. The reviewed character appearances refer to exact normalized paragraph hashes, not canonical identity claims. The mirror text is linked, not bundled.
- [USJ Sinhala catalogue 541](https://dr.lib.sjp.ac.lk/handle/123456789/2739): the index's literal label starts `541- `, a checked exception to the default space separator. It is not Sinhala item 547. Catalogue and PDF links are not redistribution permission; no Sinhala scan is bundled.
- The newly written family reading opens with the forest journey and makes its limited scope clear. A bilingual note precedes the optional fuller reading and stays visible when it opens. That summary acknowledges the children's harm, Maddī's search and reunification without graphic description or presenting the treatment of the children as something to imitate.

### Cūḷaseṭṭhi / Cullaka (Ja 4; Sinhala 004)

- [SuttaCentral MS](https://suttacentral.net/ja4/pli/ms) labels the story Cūḷaseṭṭhi; the pinned Bilara selection is exactly `ja4:1.1–1.4`. The verse compares advancement from small means to fanning a small flame. The modern Sujato translation has the same verse references; it is not the commentary.
- The USJ catalogue literally lists **004 Chullasetti Jathakaya** at [handle 2154](https://dr.lib.sjp.ac.lk/handle/123456789/2154), independently checked, not inferred from the canonical number. The Sinhala volume is link-only.
- [Chalmers, vol. I, story 4](https://www.wisdomlib.org/buddhism/book/jataka-tales-english/d/doc80050.html), English mirror markers 15–20, Fausbøll references [114–123]. Story-content fingerprint covers 48 ordered paragraphs, not surrounding site material. Paragraphs 39, 41 and 42 pin five separate character appearances. Paragraph 47 identifies Little Wayman as the pupil and the Buddha as the treasurer within the commentary. It is **not** an identity in the canonical stanza, or a historical link. Household and trade particulars not supported by the stanza are editorially confined to the prose layer.

### Taṇḍulanāḷi (Ja 5; Sinhala 005)

- [SuttaCentral MS](https://suttacentral.net/ja5/pli/ms) gives the heading Taṇḍulanāḷi and the complete stanza `ja5:1.1–1.4`. The stanza asks the king about the value of a measure of rice against horses and Bārāṇasī with its surroundings. The number **500**, the change of appraiser and the bribe are represented in Chalmers prose, not as words in the pinned Pāli stanza.
- The [USJ item](https://dr.lib.sjp.ac.lk/handle/123456789/2155) is independently indexed as **005 Thandula naali Jathakaya**. The modern Sinhala scan is linked only.
- [Chalmers, vol. I, story 5](https://www.wisdomlib.org/buddhism/book/jataka-tales-english/d/doc80051.html), mirror markers 21–23 and Fausbøll references [123–126]. Paragraphs 8–11 pin the former appraiser, king, replacement appraiser and dealer separately. Paragraph 18 traditionally identifies the earlier appraisers with the Buddha and Udāyi. No cross-story historical identity is asserted.

### Temporary witness outages

Online checks make at most three bounded attempts to fetch and verify the **same** pinned witness. A timeout, unexpected HTML or changed fingerprint cannot pass. Local fixtures are attempted once. The university catalogue is read once per attempt, and all published rows must pass checks against the same copy. This changes retrieval only, not any edition, hash, paragraph, or required source proof.

For Ja 547, the online gate now checks the publisher’s [same-edition PDF](https://ancient-buddhist-texts.net/English-Texts/Jataka/The-Jataka.pdf#page=3179), PDF pages 3179–3180 (printed 3131–3132), because the HTML rendering proved unreliable in CI. It requires the approved full PDF SHA-256, both exact printed headers, the named section, and the same existing stanza 224 and 226 fingerprints. The original HTML remains the reader link and a supported independent local fixture. No edition or alignment changed.

### Devadhamma (Ja 6; Sinhala 006)

- [SuttaCentral MS](https://suttacentral.net/ja6/pli/ms) identifies Devadhamma and preserves the stanza at ja6:1.1–1.4. It names ethical qualities; it does not mention princes, a forest pool or their rescue. The pinned Sujato English translation provides a verse-level check, not a commentary crosswalk.
- The [university record](https://dr.lib.sjp.ac.lk/handle/123456789/2156) is indexed literally as **006 Dewa darma Jathakaya**; the modern Sinhala scan stays link-only.
- [Chalmers I, story 6](https://www.wisdomlib.org/buddhism/book/jataka-tales-english/d/doc80052.html), mirror pages 24–27 and Fausbøll pages [127–133]. Four character appearances are pinned to bounded paragraphs 12, 15, 19 and 20. Its closing identifications belong to the narrative (paragraph 23), not independent biography.

### Kaṭṭhahāri (Ja 7; Sinhala 007)

- [Native MS Ja 7](https://suttacentral.net/ja7/pli/ms), exact stanza ja7:1.1–1.4, is a request for support from a child to a king. The pinned Sujato translation has the same IDs.
- [USJ handle 2157](https://dr.lib.sjp.ac.lk/handle/123456789/2157) is literally indexed as **007 Katahari Jathakaya**. The Sinhala scan is linked, not reproduced.
- [Chalmers I story 7](https://www.wisdomlib.org/buddhism/book/jataka-tales-english/d/doc80053.html), mirror 28–29; source markers [134–136]. Paragraphs 9, 11 and 13 support the three appearances; the closing identification in paragraph 14 is commentary, not a verified historical link.

### Gāmaṇi (Ja 8; Sinhala 008)

- [Native MS Ja 8](https://suttacentral.net/ja8/pli/ms), exact stanza ja8:1.1–1.4; the pinned Sujato translation has the same IDs. First-person Pāli line 3 is not silently harmonized to Chalmers’s rendering.
- [USJ handle 2158](https://dr.lib.sjp.ac.lk/handle/123456789/2158) is literally indexed as **008 Gamini Jathakaya**. The Sinhala scan is linked only.
- [Chalmers I story 8](https://www.wisdomlib.org/buddhism/book/jataka-tales-english/d/doc80054.html), mirror p. 30 and Fausbøll marker [137], has five bounded paragraphs. Paragraphs 2 and 5 support the three graph appearances. The entry links its main narratives to Ja 462 and explicitly distinguishes the verses. No Ja 462 verse, characters or episodes were imported.

### Maghadeva / Makhādeva (Ja 9; Sinhala 009)

- [Native MS Ja 9](https://suttacentral.net/ja9/pli/ms), exact ja9:1.1–1.4, spells the title Maghadevajātaka. The pinned Sujato translation has the same four segment IDs.
- [USJ handle 2159](https://dr.lib.sjp.ac.lk/handle/123456789/2159) is literally indexed as **009 Makadewa Jathakaya**. Modern Sinhala text and scan remain link-only.
- [Chalmers I story 9](https://www.wisdomlib.org/buddhism/book/jataka-tales-english/d/doc80055.html) spells the name Makhādeva. In bounded mirror pages 31–32, paragraphs 5–6 support the three appearances. Paragraph 11 gives traditional identities; none is added as a historical relationship. The king’s grey hair, family and succession are narrative details, not explicit identities in the Pāli stanza.

### Sukhavihāri (Ja 10; Sinhala 010)

- [Native MS Ja 10](https://suttacentral.net/ja10/pli/ms): exact complete stanza `ja10:1.1–1.4`. The chapter colophon and mnemonic that follow it are not part of this stanza. Sujato's pinned translation independently confirms the same segment boundaries.
- [USJ catalogue 010](https://dr.lib.sjp.ac.lk/handle/123456789/2160): literal index entry “010 Suka vihari Jathakaya”; modern Sinhala scan remains link-only.
- [Chalmers I story 10](https://www.wisdomlib.org/buddhism/book/jataka-tales-english/d/doc80056.html): bounded mirror pages 33–34 and Fausbøll markers [140]–[142]. Paragraphs 2, 8, 10 and 11 support the four story-scoped roles. Paragraph 14 gives the traditional past-life identifications; these are not imported as historical facts.

### Ja 11 / Sinhala catalogue 011 · Lakkhaṇa

- [MS/Bilara Pāli](https://suttacentral.net/ja11/pli/ms): the native title is *Lakkhaṇamigajātaka*. The complete stanza has six lines, `ja11:1.1–1.6`, independently located in the pinned Sujato English file. `ja11:2.1` is a closing marker, not a seventh line.
- [Chalmers I, story 11](https://www.wisdomlib.org/buddhism/book/jataka-tales-english/d/doc80057.html) has 15 normalized paragraphs and bounded mirror markers 35–36, with Fausbøll markers [143]–[145]. Paragraphs 8, 10 and 11 support deer-story appearances; 3 and 2 support separate framing-story appearances. The identifications in paragraph 14 are traditional, not historical events.
- The [USJ catalogue 011](https://dr.lib.sjp.ac.lk/handle/123456789/2161) literally labels this story “011 Lakkana miga Jathakaya”. It is not Nigrodhamiga (Ja 12 / Sinhala 016). The modern Sinhala scan is linked only; the bilingual family excerpt is original.

### Ja 13 / Sinhala 017 · Kaṇḍina

- [Native MS Pāli](https://suttacentral.net/ja13/pli/ms) titles the story *Kaṇḍijātaka*. Bilara Pāli and Sujato English agree on the six IDs `ja13:1.1–1.6`; `ja13:2.1` is a closing marker.
- [Chalmers I](https://www.wisdomlib.org/buddhism/book/jataka-tales-english/d/doc80059.html) calls it *Kaṇḍina-jātaka*, pp. 42–43 with mirror waypoint 43. It has 12 bounded paragraphs. The five graph appearances use paragraphs 1, 3, 4, 5 and 6. Paragraph 11's traditional identifications are not historical claims.
- [USJ 017](https://dr.lib.sjp.ac.lk/handle/123456789/2167) is literally “017 Kandina Jathakaya”. The Sinhala scan is linked only. The original bilingual family reader avoids graphic detail and distinguishes an age-appropriate discussion from the stanza’s historical views about women.

### Ja 14 / Sinhala 018 · Vātamiga

- [Native MS Pāli](https://suttacentral.net/ja14/pli/ms) and the pinned Sujato translation support four stanza IDs, `ja14:1.1–1.4`. `ja14:2.1` is the closing marker. The stanza mentions Sañjaya and the wind-deer but does not narrate the deer’s release.
- [Chalmers I](https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja14.html) is witnessed by the independent SuttaCentral 2016 archive. The exact 16-paragraph boundary stops before the attribution, checks translator and English waypoints 45–46 and Pāli waypoints 157–159, and fingerprints the narrative. Paragraphs 1, 12, 13 and 15 support the four character appearances. Paragraph 16's traditional identifications are not historical links.
- [USJ 018](https://dr.lib.sjp.ac.lk/handle/123456789/2168) is literally “018 Watha miga Jathakaya”. The modern Sinhala scan remains link-only. Family and full summaries are original and do not reproduce the archive.

### Alternate commentary witness for the Ja 14 release

WisdomLib returned HTTP 403 for several older receipts in CI. All fifteen legacy English commentary sources were reviewed against the independently hosted [2016 SuttaCentral archive](https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja14.html) of the same public-domain Cowell editions. This is a new witness, not a claim that the transcriptions are byte-identical. The active pins verify canonical story ID, heading, ordered archive Pāli and English waypoints where supplied, paragraph count and a content SHA-256. Ja407 has native Pāli waypoints in this archive but no English anchor markers; printed English pages remain a separate edition citation.

The historical WisdomLib URLs, normalized fingerprints and paragraph pins remain in `packs/commentary-prior-witnesses.json`. Exact new paragraph pins are in `web/stories.json`; they were reconciled story by story against the corresponding character roles. E.g., Ja7 ¶12 contains the child's request, Ja316 ¶¶6 and 8 the otter’s and jackal’s actual offers, and Ja547 ¶519 the plan and ¶712 the mother’s search. The printed English Vessantara stanza PDF check is separate and unchanged. No archive HTML, restricted Sinhala PDF, or new historical identification is included in the release.

### Kharādiya (Ja 15 / Sinhala 019)

- [SuttaCentral Mahāsaṅgīti Ja 15](https://suttacentral.net/ja15/pli/ms), complete stanza 1.1–1.4, separately pinned from chapter headers and colophon.
- [Chalmers I, story 15](https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja15.html), archive English waypoint 47 and Fausbøll Pāli waypoint 160; eight exact normalized paragraphs. Paragraph 1 supports the framing monk appearance, and paragraph 4 supports the pupil, mother, and teacher. Paragraph 8 records the commentary's traditional identifications; no historical identity is asserted in the graph.
- The archived English verse and the [Sujato translation](https://suttacentral.net/ja15/en/sujato) read the line involving seven differently. The archived Chalmers verse reads it as seven successful ruses; the Sujato version reads seven missed appointments. The Chalmers prose says the pupil missed the lesson seven times. Keep the Pāli exact and these witnesses distinct rather than quietly harmonizing them.
- [USJ index item 019](https://dr.lib.sjp.ac.lk/handle/123456789/2169), literal catalogue label “019 karadiya Jathakaya.” Modern Sinhala publication is link-only. The original bilingual family excerpt stops before the commentary's fatal hunting outcome and labels the full reading.

### Tipallatthamiga (Ja 16 / Sinhala 020)
- [Mahāsaṅgīti Pāli Ja 16](https://suttacentral.net/ja16/pli/ms), exact complete stanza 1.1–1.4; chapter headings and colophon excluded.
- [Chalmers I, story 16](https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja16.html), sixteen exact normalized paragraphs; archive markers English 48–50 and Pāli 161–164. Paragraphs 1, 11 and 15 (one-based) support the five appearances. Paragraph 16 records the traditional identifications, not historical identities. The verse does not narrate the entire escape or the lodging episode.
- [USJ Sinhala catalogue row 020](https://dr.lib.sjp.ac.lk/handle/123456789/2170), literal “020 Thipallaththa miga Jathakaya”; metadata linked, scan not redistributed. Ja 15 and Ja 16 are different stories despite related plot elements.

### Māluta (Ja 17 / Sinhala 012)
- [Mahāsaṅgīti Pāli Ja 17](https://suttacentral.net/ja17/pli/ms), complete stanza 1.1–1.4; headings and colophon excluded.
- [Chalmers I, story 17](https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja17.html), eight normalized archive paragraphs, English waypoint 51 and Pāli waypoints 165–166. Paragraphs 1, 5 and 7 pin the five appearances. Paragraph 8 contains the traditional identifications; no shared historical identity is asserted.
- [USJ Sinhala catalogue row 012](https://dr.lib.sjp.ac.lk/handle/123456789/2162), literal “012 Malutha Jathakaya”; scan linked only. USJ 021 is a different story, and canonical Ja 12 is USJ 016.

### Matakabhatta (Ja 18 / Sinhala 021)
- [Mahāsaṅgīti Pāli Ja 18](https://suttacentral.net/ja18/pli/ms), exact complete stanza 1.1–1.4. The fourth line ascribes grief to the one who kills; the canonical stanza does not narrate the goat’s past lives.
- [Chalmers I, story 18](https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja18.html), English waypoints 52–53, Pāli 167–168, eleven normalized paragraphs. Paragraphs 4, 7 and 8 ground the four appearances; paragraph 11 contains a traditional identification only.
- [USJ catalogue entry](https://dr.lib.sjp.ac.lk/handle/123456789/2171), literal `021 Mathaka Baktha Jathakaya`. The catalogue is a crosswalk, not authority to reproduce the modern Sinhala scan. The independent reading summaries are original.

### Āyācitabhatta (Ja 19 / Sinhala 013)

- [Mahāsaṅgīti Pāli Ja 19](https://suttacentral.net/ja19/pli/ms) and [Sujato’s separately pinned translation](https://suttacentral.net/ja19/en/sujato): native whole stanza at 1.1–1.4 contrasts release and bondage; the closing line 2.1 is not part of the stanza.
- [Chalmers I, story 19](https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja19.html), native English waypoint 54 and Pāli waypoint 169; seven normalized paragraphs. The merchants, monks, headman and tree spirit are supported at ¶1, ¶2 and ¶4. The attribution in ¶7 is traditional, not a verified historical identity.
- [USJ catalogue record](https://dr.lib.sjp.ac.lk/handle/123456789/2163): literal **013 Aayachitha bakktha Jathakaya**. Sinhala 019 is Kharādiya (canonical Ja 15); Sinhala 022 is Nalapāna, not Ja 19. The catalogue fixes the edition crosswalk only; the Sinhala scan is link-only.

The Ja 547 English alignment checks the named Ancient Buddhist Texts HTML release first: exact title, named section, and the pre-existing scoped SHA-256 fingerprints for both stanzas 226 and 224. The independently pinned publisher PDF remains an alternate checked witness; changed bytes or passages do not count as evidence.

### Naḷapāna (Ja 20 / Sinhala 022)

- [Mahāsaṅgīti Pāli Ja 20](https://suttacentral.net/ja20/pli/ms) and [Sujato translation](https://suttacentral.net/ja20/en/sujato): exact stanza 1.1–1.4, excluding closing lines and the Sīlavagga summary. Tracks entering water and drinking through a reed are canonical; the animal plot is not.
- [Chalmers I, story 20](https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja20.html): archived English markers 55–56, Pāli 170–172, thirteen paragraphs; five appearances pinned at 1, 1, 7, 4, 8. Paragraph 13 contains traditional identifications; the reed miracle is commentary, not observed history.
- [USJ record](https://dr.lib.sjp.ac.lk/handle/123456789/2172): literal **022 Nalapana Jathakaya**. Catalogue only; modern Sinhala scan remains link-only. Original bilingual educational retellings.

### Kuruṅgamiga (Ja 21 / Sinhala 014)

- [Mahāsaṅgīti Pāli Ja 21](https://suttacentral.net/ja21/pli/ms) and [Sujato translation](https://suttacentral.net/ja21/en/sujato): complete stanza 1.1–1.4; not its closing formula.
- [Chalmers I, story 21](https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja21.html): Pāli waypoints 173–174, English 58, six paragraphs; five appearances scoped to paragraphs 1, 1, 2, 3, 3. Paragraph 6 records traditional identities, not historicity.
- [USJ catalogue record](https://dr.lib.sjp.ac.lk/handle/123456789/2164): literal **014 Kurunga miga Jathakaya** (not similarly titled 199); modern Sinhala edition remains link-only. Original bilingual retellings.

### Ja 22 · Kukkurajātaka
- [Mahāsaṅgīti Pāli](https://suttacentral.net/ja22/pli/ms) and [Sujato translation](https://suttacentral.net/ja22/en/sujato): exact complete stanza 1.1–1.4, excludes the closing formula. It criticizes unequal treatment of royal dogs and weaker dogs.
- [Chalmers I, story 22](https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja22.html): Pāli waypoints 175–178, English 59–61, 15 paragraphs; appearances pinned to ¶6, ¶13, ¶3, ¶3 and ¶6. Traditional identities in ¶15 are not historical assertions.
- [USJ record](https://dr.lib.sjp.ac.lk/handle/123456789/2173): literal **023 Kukkura Jathakaya**. Modern Sinhala scan link-only. Original family excerpt focuses on fair judgment and protects against animal-harm details; no imitation of the narrative's methods.

### Bhojājānīya Jātaka (Ja 23 / Sinhala 024)
- [Mahāsaṅgīti Pāli](https://suttacentral.net/ja23/pli/ms) and [Sujato translation](https://suttacentral.net/ja23/en/sujato): exact stanza 1.1–1.4, not closing formula. The horse asks to be harnessed again.
- [Chalmers I, story 23](https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja23.html): archive Pāli markers 179–181, English 62–63, 8 paragraphs; characters pinned at paragraphs 6, 7, 4, 3 and 3. The mercy narrative and traditional identities are commentary, not the verse or historical claims.
- [USJ item 2174](https://dr.lib.sjp.ac.lk/handle/123456789/2174): literal catalogue row 024 Boja janeeya Jathakaya; not canonical Ja 24. Modern edition link-only.

### Ājañña Jātaka (Ja 24 / Sinhala 015)
- [Mahāsaṅgīti Pāli](https://suttacentral.net/ja24/pli/ms) and [Sujato translation](https://suttacentral.net/ja24/en/sujato): complete stanza 1.1–1.4 (closing formula excluded).
- [Chalmers I, story 24](https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja24.html): archived Pāli marker 182 and English 64, six paragraphs. Paragraphs 2, 3 and 5 refer to preceding Ja23; no merging of identities. Actor pins 3, 3, 3, 5, 2.
- [USJ item 2165](https://dr.lib.sjp.ac.lk/handle/123456789/2165): literal catalogue row 015 Aajanna Jathakaya. Contemporary Sinhala edition link-only.

### Tittha Jātaka (Ja 25 / Sinhala 025)
- [Mahāsaṅgīti Pāli](https://suttacentral.net/ja25/pli/ms) and [Sujato translation](https://suttacentral.net/ja25/en/sujato): complete four-line stanza 1.1–1.4 concerning changing fords and the milk-rice comparison; title and closing formula excluded.
- [Chalmers I, story 25](https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja25.html): archive Pāli markers 183–185, English 65–66; 21 paragraphs. Present-life meditation frame ¶1–15, past horse narrative ¶16–20, traditional identities ¶21. Actor pins 18,17,18,17,2,2,4. Neither the narrative’s miracle nor attainment is independently historically asserted.
- [USJ item 2175](https://dr.lib.sjp.ac.lk/handle/123456789/2175) is literally indexed as 025 Thirtha Jathakaya; modern Sinhala scan link-only.

### Mahiḷāmukha Jātaka (Ja 26 / Sinhala 026)
- [Mahāsaṅgīti Pāli](https://suttacentral.net/ja26/pli/ms) and [Sujato translation](https://suttacentral.net/ja26/en/sujato): complete four-line stanza 1.1–1.4, about the influence of harmful and restrained speech. Closing formula excluded.
- [Chalmers I, story 26](https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja26.html): archive Pāli markers 186–188, English 68–69, 13 paragraphs. Present frame ¶1–4, past narrative ¶5–12, traditional identifications ¶13. Actor pins 8,5,7,8,6,3,2,4,1. No historical identity or animal-behaviour claim.
- [USJ item 2176](https://dr.lib.sjp.ac.lk/handle/123456789/2176): literal catalogue row 026 Mahila muka.pdf Jathakaya; modern Sinhala scan link-only.

### Abhiṇha Jātaka (Ja 27 / Sinhala 027)
- [Mahāsaṅgīti Pāli](https://suttacentral.net/ja27/pli/ms) and [Sujato translation](https://suttacentral.net/ja27/en/sujato): complete four-line stanza 1.1–1.4 on the elephant’s affection for a dog and lack of appetite; closing formula excluded.
- [Chalmers I, story 27](https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja27.html): archive Pāli markers 189–191, English marker 70, ten paragraphs. Present-life frame ¶1–4, past narrative ¶5–9, traditional identifications ¶10; actor paragraph pins 6,5,8,8,5,5,2,2,4. Narrative and historical or medical claims kept separate.
- [USJ item 2177](https://dr.lib.sjp.ac.lk/handle/123456789/2177): literal catalogue row 027 Abinha Jathakaya; modern Sinhala scan link-only.

### Nandivisāla Jātaka (Ja 28 / Sinhala 028)
- [Mahāsaṅgīti Pāli](https://suttacentral.net/ja28/pli/ms) and [Sujato translation](https://suttacentral.net/ja28/en/sujato): six-line stanza 1.1–1.6, pleasant speech and the load being moved; closing formula excluded.
- [Chalmers I, story 28](https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja28.html): Pāli markers 192–193, English marker 72, eight paragraphs. Frame ¶1, past narrative ¶2–5, teaching ¶6–7, traditional identification ¶8; five actor pins 4,5,3,1,1. Family excerpt omits the betting details.
- [USJ item 2178](https://dr.lib.sjp.ac.lk/handle/123456789/2178): literal catalogue row 028 Nani visala Jathakaya; modern Sinhala scan link-only.
