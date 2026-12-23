// Navigation vocabulary only: Pāramī is not a claim of attainment or a new
// graph relation. Only explicit, same-sense editorial labels already stored
// on source-checked stories can be surfaced under the corresponding headword.
// Do not infer a Pāramī from an actor, keyword, near synonym, or catalogue title.
export const paramiNames=Object.freeze([
 {id:'dana',si:'දානය',en:'Generosity',theme:'generosity',themeSi:'දානය'},
 {id:'sila',si:'ශීලය',en:'Virtue'},
 {id:'nekkhamma',si:'නෙක්ඛම්මය',en:'Renunciation',theme:'renunciation',themeSi:'අත්හැරීම'},
 {id:'panna',si:'ප්‍රඥාව',en:'Wisdom',theme:'wisdom',themeSi:'ප්‍රඥාව'},
 {id:'viriya',si:'වීරිය',en:'Energy'},
 {id:'khanti',si:'ක්ෂාන්තිය',en:'Patience',theme:'patience',themeSi:'ඉවසීම'},
 {id:'sacca',si:'සත්‍යය',en:'Truthfulness'},
 {id:'adhitthana',si:'අධිෂ්ඨානය',en:'Determination'},
 {id:'metta',si:'මෛත්‍රීය',en:'Loving-kindness'},
 {id:'upekkha',si:'උපේක්ෂාව',en:'Equanimity'}
].map(Object.freeze));
const pinned=s=>s&&/^https:\/\//.test(s.url)&&/^[a-f0-9]{64}$/.test(s.sha256);
export function editorialParami(story,id=null){
 if(!story||!Array.isArray(story.themes)||!Array.isArray(story.sources))return [];
 const commentary=story.sources.find(x=>x.kind==='commentary'),pali=story.sources.find(x=>x.kind==='pali');
 if(!pinned(commentary)||!pinned(pali)||!/^ja\d+:/.test(story.verse?.ref??''))return [];
 return paramiNames.filter(x=>x.theme&&(!id||x.id===id)&&story.themes.some(t=>t.id===x.theme&&t.en===x.en&&t.si===x.themeSi)).map(x=>({parami:x,theme:story.themes.find(t=>t.id===x.theme),commentary,pali,ref:story.verse.ref,scope:'existing_editorial_theme_navigation_not_doctrinal_classification'}));
}
export function filterParami(items,id,storyOf=x=>x.story){
 if(!id)return items;
 return items.filter(x=>editorialParami(storyOf(x),id).length>0);
}
