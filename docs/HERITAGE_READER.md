# Heritage reader: first verified vertical slice

The source-bound story data, verse/paragraph identifiers, images, facsimiles,
crosswalk and verification report are unchanged. JA28 remains the one
full-narrative reference book with four unresolved Sinhala readings; the
other 29 indexed stories remain summaries, not full editions.

- Entry surface: teak/cinnabar reading room and a dedicated JA28 heritage-book
  entry; a deep-linked selected story appears before the rest of the room.
- Reader/Cosmos switch retains the selected story and scene; URLs include
  `view=cosmos` when graph-first. Existing evidence/character maps are retained.
- Desktop spread: illustration and source text side by side; mobile: separate
  text/illustration page views, with deliberate swipe, keyboard, or edge buttons
  to change scenes. Reduced-motion preference disables page animation.
- Shelf: 550 numbered university catalogue titles and 549 temple Sinhala-script
  titles, paged in ranges of 50; independent source witnesses, with checked
  hashes and links. A 1928 scan provides one separate title-only witness.
  Only the 30 source-checked Sinhala/Pāli crosswalks link to readers; 520
  queued entries are catalogue metadata only, not a verified story identity.
  Adjacent links skip queued slots.
- Search includes both independent catalogue witnesses and the existing editorial summaries, without implying
  that they represent full-text translations. In-book JA28 search remains
  source-based.

Verification: `npm test`, `npm run build`, and the existing
`scripts/browser-smoke.mjs` runner with additional heritage checks. The source
preparation pipeline can later add verified ready-to-read stories without
inventing missing editions. The build requires the source pilot's catalogue manifest, checks each row's
receipt fingerprint and every existing crosswalk, and exports only confirmed
identity fields. Title-match candidates are never published to the front end.
When adding a newly audited story, regenerate the catalogue manifest with the
source proof before release.
