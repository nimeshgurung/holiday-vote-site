const activities = [
  {
    "id": "harbour",
    "name": "Old Venetian Harbour & lighthouse stroll",
    "type": "Gentle walk",
    "toddler": "Excellent",
    "drive": "None if staying in Chania",
    "shade": "Some shade in lanes; exposed harbour",
    "stroller": "Good around harbour, cobbles in old town",
    "nap": "Morning or sunset",
    "tags": [
      "toddler",
      "short",
      "rainy"
    ],
    "note": "Easy first-day wander, boats, ice cream, no pressure."
  },
  {
    "id": "nea-chora",
    "name": "Nea Chora Beach",
    "type": "Beach",
    "toddler": "Excellent",
    "drive": "Short / walkable from Chania",
    "shade": "Bring shade; tavernas nearby",
    "stroller": "Good promenade access",
    "nap": "Morning swim then lunch",
    "tags": [
      "toddler",
      "beach",
      "short"
    ],
    "note": "Low-effort beach day with food nearby."
  },
  {
    "id": "agioi",
    "name": "Agioi Apostoloi / Iguana beaches",
    "type": "Beach",
    "toddler": "Excellent",
    "drive": "Short from Chania",
    "shade": "Some trees, still bring shade",
    "stroller": "Mixed sand paths",
    "nap": "Morning or late afternoon",
    "tags": [
      "toddler",
      "beach",
      "short"
    ],
    "note": "Sheltered coves, good for little kids."
  },
  {
    "id": "limnoupolis",
    "name": "Limnoupolis Water Park",
    "type": "Water park",
    "toddler": "Good if Zen likes pools",
    "drive": "Short-medium",
    "shade": "Some, but sun protection needed",
    "stroller": "Good",
    "nap": "Half day, leave before overtired",
    "tags": [
      "toddler",
      "short"
    ],
    "note": "Fun vote option; check toddler pools/opening hours."
  },
  {
    "id": "botanical",
    "name": "Botanical Park & Gardens of Crete",
    "type": "Nature/food",
    "toddler": "Good with pacing",
    "drive": "Medium mountain road",
    "shade": "Good tree cover",
    "stroller": "Not ideal on all paths",
    "nap": "Morning + lunch",
    "tags": [
      "toddler"
    ],
    "note": "Animals, plants, restaurant; avoid hottest midday."
  },
  {
    "id": "maritime",
    "name": "Maritime Museum of Crete",
    "type": "Museum",
    "toddler": "Okay short visit",
    "drive": "None/short",
    "shade": "Indoor",
    "stroller": "Okay",
    "nap": "Rainy/hot hour",
    "tags": [
      "toddler",
      "rainy",
      "short"
    ],
    "note": "Good backup if too hot or windy."
  },
  {
    "id": "archaeological",
    "name": "Archaeological Museum of Chania",
    "type": "Museum",
    "toddler": "Okay if short",
    "drive": "Short",
    "shade": "Indoor",
    "stroller": "Good",
    "nap": "Late morning heat escape",
    "tags": [
      "toddler",
      "rainy",
      "short"
    ],
    "note": "Modern museum; keep visit short for Zen."
  },
  {
    "id": "garden",
    "name": "Chania Municipal Garden & playground",
    "type": "Playground/cafe",
    "toddler": "Excellent",
    "drive": "Short",
    "shade": "Good",
    "stroller": "Good",
    "nap": "Any low-energy slot",
    "tags": [
      "toddler",
      "rainy",
      "short"
    ],
    "note": "Useful reset stop between adult sightseeing."
  },
  {
    "id": "katochori",
    "name": "Katochori / local village taverna day",
    "type": "Village food",
    "toddler": "Good",
    "drive": "Depends on stay location",
    "shade": "Usually shaded tavernas",
    "stroller": "Village surfaces vary",
    "nap": "Lunch day",
    "tags": [
      "toddler"
    ],
    "note": "Slow local day near accommodation once confirmed."
  },
  {
    "id": "kournas",
    "name": "Lake Kournas",
    "type": "Lake/pedal boat",
    "toddler": "Good with supervision",
    "drive": "Medium",
    "shade": "Some tavernas; exposed lake",
    "stroller": "Okay around restaurants",
    "nap": "Morning + lunch",
    "tags": [
      "toddler"
    ],
    "note": "Freshwater, ducks, pedal boats; calmer than a long beach haul."
  },
  {
    "id": "rethymno",
    "name": "Rethymno old town day trip",
    "type": "Town day trip",
    "toddler": "Good if paced",
    "drive": "Medium-long",
    "shade": "Some lanes/cafes",
    "stroller": "Cobbles in places",
    "nap": "Leave after breakfast, return after early dinner",
    "tags": [
      "toddler"
    ],
    "note": "Pretty old town; easier than a hardcore beach expedition."
  },
  {
    "id": "elafonissi",
    "name": "Elafonissi Beach",
    "type": "Iconic beach",
    "toddler": "Maybe — long drive",
    "drive": "Long/windy",
    "shade": "Bring shade",
    "stroller": "Sand not stroller-friendly",
    "nap": "Full day only",
    "tags": [
      "beach"
    ],
    "note": "Beautiful but tiring with a 3-year-old; vote carefully."
  },
  {
    "id": "balos",
    "name": "Balos / Kissamos boat day",
    "type": "Boat/beach",
    "toddler": "Maybe — logistics heavy",
    "drive": "Medium + boat",
    "shade": "Limited; exposed",
    "stroller": "Poor on beach/boat",
    "nap": "Full day",
    "tags": [
      "beach"
    ],
    "note": "Stunning, but sun/boat/timing may be hard for Zen."
  },
  {
    "id": "samaria",
    "name": "Samaria Gorge",
    "type": "Hike",
    "toddler": "Not recommended",
    "drive": "Long + full day",
    "shade": "Partial",
    "stroller": "No",
    "nap": "Adults-only option",
    "tags": [],
    "note": "Keep as adults-only/skip for family day."
  }
];
const restaurants = [
  {
    "id": "tamam",
    "name": "Tamam Restaurant",
    "area": "Old Town",
    "style": "Cretan/Greek",
    "rating": "Popular high-rated old town option — verify latest Google/Tripadvisor score before booking",
    "toddler": "Busy; go early, ask for outdoor/space",
    "racism": "No obvious racism/discrimination signal found in quick web scan; still check latest low-star reviews before going."
  },
  {
    "id": "thalassino",
    "name": "Thalassino Ageri",
    "area": "Tabakaria waterfront",
    "style": "Seafood",
    "rating": "Widely recommended waterfront seafood — verify latest rating",
    "toddler": "Scenic but book early; watch water edge",
    "racism": "No obvious signal found in accessible snippets; check latest reviews."
  },
  {
    "id": "chrisostomos",
    "name": "Chrisostomos",
    "area": "Chania old town",
    "style": "Traditional Cretan",
    "rating": "Commonly recommended traditional restaurant — verify latest rating",
    "toddler": "Hearty food; reserve early slot",
    "racism": "No obvious signal found in accessible snippets; check latest reviews."
  },
  {
    "id": "maridaki",
    "name": "To Maridaki",
    "area": "Chania town",
    "style": "Casual seafood/Greek",
    "rating": "Frequently recommended casual option — verify latest rating",
    "toddler": "Casual is good for Zen; go before peak",
    "racism": "No obvious signal found in accessible snippets; check latest reviews."
  },
  {
    "id": "ginger",
    "name": "Ginger Concept",
    "area": "Old Town",
    "style": "Cafe/brunch/modern",
    "rating": "Popular brunch/lunch option — verify latest rating",
    "toddler": "Good daytime option, easier than formal dinner",
    "racism": "No obvious signal found in accessible snippets; check latest reviews."
  },
  {
    "id": "kouzina",
    "name": "Kouzina E.P.E.",
    "area": "Chania town",
    "style": "Home-style Greek",
    "rating": "Known casual local lunch spot — verify latest rating",
    "toddler": "Good lunch, simple food",
    "racism": "No obvious signal found in accessible snippets; check latest reviews."
  },
  {
    "id": "salis",
    "name": "Salis",
    "area": "Old harbour",
    "style": "Modern Cretan",
    "rating": "Well-known harbour restaurant — verify latest rating",
    "toddler": "Better early dinner; may feel adult/busy",
    "racism": "No obvious signal found in accessible snippets; check latest reviews."
  },
  {
    "id": "kariatis",
    "name": "Kariatis",
    "area": "Old harbour",
    "style": "Mediterranean/Italian",
    "rating": "Harbour dinner option listed in travel guides — verify latest rating",
    "toddler": "Pizza/pasta helpful with child",
    "racism": "No obvious signal found in accessible snippets; check latest reviews."
  },
  {
    "id": "pallas",
    "name": "Pallas",
    "area": "Old harbour",
    "style": "All-day cafe/restaurant",
    "rating": "Central all-day option — verify latest rating",
    "toddler": "Good for flexible daytime stop",
    "racism": "No obvious signal found in accessible snippets; check latest reviews."
  },
  {
    "id": "oasis",
    "name": "Oasis Souvlaki",
    "area": "Chania",
    "style": "Quick souvlaki",
    "rating": "Casual quick-food option — verify latest rating",
    "toddler": "Easy, quick, low commitment",
    "racism": "No obvious signal found in accessible snippets; check latest reviews."
  }
]
const storeKey='crete-family-votes-v2';
let state=JSON.parse(localStorage.getItem(storeKey)||'{"votes":{},"notes":[]}');
const $=id=>document.getElementById(id);
function voter(){return ($('voter').value||'Guest').trim();}
function save(){localStorage.setItem(storeKey,JSON.stringify(state)); renderSummary();}
function vote(kind,id,val){const name=voter(); state.votes[name]=state.votes[name]||{}; state.votes[name][kind+':'+id]=val; save(); render();}
function getVote(kind,id){return state.votes[voter()]?.[kind+':'+id];}
function card(item,kind){const v=getVote(kind,item.id); const isRest=kind==='restaurant'; return `<article class="card ${item.toddler?.startsWith('Not')?'warn':''}">
 <div class="card-top"><h3>${item.name}</h3><span>${isRest?item.area:item.type}</span></div>
 <p>${isRest?item.style:item.note}</p>
 <dl>${isRest?`<dt>Rating</dt><dd>${item.rating}</dd><dt>Toddler note</dt><dd>${item.toddler}</dd><dt>Racism/discrimination scan</dt><dd>${item.racism}</dd>`:`<dt>Zen suitability</dt><dd>${item.toddler}</dd><dt>Shade</dt><dd>${item.shade}</dd><dt>Drive</dt><dd>${item.drive}</dd><dt>Stroller</dt><dd>${item.stroller}</dd><dt>Best timing</dt><dd>${item.nap}</dd>`}</dl>
 <div class="votes" role="group" aria-label="Vote for ${item.name}">${['Yes','Maybe','No'].map(x=>`<button class="${v===x?'sel':''}" onclick="vote('${kind}','${item.id}','${x}')">${x}</button>`).join('')}</div>
 </article>`}
function passFilter(a){const f=[...document.querySelectorAll('.filter:checked')].map(x=>x.value); if(!f.length)return true; return f.every(x=>a.tags?.includes(x));}
function render(){ $('activities').innerHTML=activities.filter(passFilter).map(a=>card(a,'activity')).join(''); $('restaurants').innerHTML=restaurants.map(r=>card(r,'restaurant')).join(''); renderSummary();}
function renderSummary(){let rows=[]; for(const [person,votes] of Object.entries(state.votes)){for(const [key,val] of Object.entries(votes)){const [kind,id]=key.split(':'); const item=(kind==='activity'?activities:restaurants).find(x=>x.id===id); rows.push({person,kind,name:item?.name||id,val});}}
 const counts={}; rows.forEach(r=>{counts[r.name]=counts[r.name]||{Yes:0,Maybe:0,No:0}; counts[r.name][r.val]++;});
 $('summary').innerHTML= rows.length? Object.entries(counts).sort((a,b)=>b[1].Yes-a[1].Yes).map(([name,c])=>`<li><strong>${name}</strong> — ✅ ${c.Yes||0} / 🤔 ${c.Maybe||0} / ❌ ${c.No||0}</li>`).join(''):'<li>No votes yet. Pick your name and vote.</li>';
 $('raw').value=JSON.stringify(state,null,2);
}
function shareVotes(){const name=voter(); const votes=state.votes[name]||{}; const lines=[`Crete votes from ${name}:`]; for(const [key,val] of Object.entries(votes)){const [kind,id]=key.split(':'); const item=(kind==='activity'?activities:restaurants).find(x=>x.id===id); lines.push(`${val}: ${item?.name||id}`)}; const text=encodeURIComponent(lines.join('\n')); location.href=`https://wa.me/?text=${text}`;}
function exportCsv(){let csv='person,type,item,vote\n'; for(const [p,v] of Object.entries(state.votes)){for(const [key,val] of Object.entries(v)){const [kind,id]=key.split(':'); const item=(kind==='activity'?activities:restaurants).find(x=>x.id===id); csv+=`"${p}","${kind}","${(item?.name||id).replaceAll('"','""')}","${val}"\n`;}} const blob=new Blob([csv],{type:'text/csv'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='crete-votes.csv'; a.click();}
function importState(){try{state=JSON.parse($('raw').value); save(); render(); alert('Imported vote record');}catch(e){alert('Could not import JSON');}}
document.addEventListener('change',e=>{if(e.target.classList.contains('filter'))render(); if(e.target.id==='voter')render();}); render();
