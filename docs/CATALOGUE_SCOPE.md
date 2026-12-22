# Independent Jātaka catalogue metadata (22 December 2026)

The new `packs/catalogue/catalogue.json` is **metadata, not a new corpus ingestion or a verified 550-story crosswalk**. The published graph's existing 30-story evidence set and JA28 reader audit remain unchanged.

| Witness | Coverage | Authority / scope |
|---|---:|---|
| University of Sri Jayewardenepura [catalogue](https://www.sjp.ac.lk/buddhism/download-buddhist-555-jathaka-katha-free-pdf/) | 550/550 numbered links | University edition's own numbering and literal Roman-letter title labels; 501 has no separator in the original. |
| Sri Vijayanandaramaya's four [Sinhala title lists](https://srivijayanandaramaya.com/pansiya-panas-jathaka-potha-1-144/) | 550 slots, 549 actual Sinhala-script titles | Independently published title metadata, not evidence of identical textual content. Slot 47 says “non”. Spelling is preserved, not silently corrected. |
| Original [1928 print](https://tipitaka.lk/library/1878) | Additional title witness | PDF page 187, printed p.121, title visually checked against scan, OCR line 10. USJ 047 title transliteration corroborates Sinhala title, but 1928 ordering differs and temple lists lack it. This is a title witness, not proof of numbering. |
| [SuttaCentral 2016 Pāli index](https://dhammatalks.net/suttacentral/sc2016/sc/ja.html) | 547/547 native numbered Pāli titles | Exact archived index IDs, title metadata and PTS locators; soft hyphens removed for readability. Does not imply equivalence to Sinhala edition numbers. |

Every row has its source key, locator and SHA-256 of its normalized exact metadata object; source HTML fingerprints record the retrieval snapshot. University rows reuse the existing hash schema. All 30 current graph story mappings matched their independent University pins. The remaining **520 crosswalks are unresolved**. Of them, 84 distinct rows have a single exact diacritic-insensitive normalized title candidate (after removing Jātaka suffixes and punctuation). These are search leads only; title reuse, editorial variants, reordered stories and abridgements mean title matches are not sufficient to verify identities. Do not show candidates as canonical links or count them in graph evidence.

Each unknown reader should have a real catalogue title, link and explicit crosswalk/reading status, not an anonymous placeholder. Do not imply that a missing title in one witness means the story is absent in other editions. The 550 and 547 counts are independent edition numbering scopes.

## Reproduction

Fetch the six source HTML files (university index, SuttaCentral index, four Sinhala-script index pages 1–144, 145–288, 289–432, 433–550). Use only catalogue title metadata, not any book PDF or story prose. Then:

```sh
python scripts/prepare-catalogue.py usj.html pali.html si1.html si2.html si3.html si4.html catalogue.json
node --test tests/catalogue.test.mjs
```

The parser rejects missing/duplicate numbers and incompatible existing source receipts. It records newly fetched whole HTML hashes; compare row hashes and manually review changes rather than assuming a refresh is authoritative. To resolve further crosswalks, verify exact corresponding canonical stanza/source edition and independently anchored Sinhala narrative (or explicit edition cross-reference), then add separately audited story records in a later task. Nothing here changes reader readiness.
