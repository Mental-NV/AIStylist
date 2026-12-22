'use strict';

const $ = id => document.getElementById(id);
const paths = {
  hanger:'M9 6a3 3 0 1 1 4.2 2.8Q12 9.3 12 11L2 17q-1 2 1 2h18q2 0 1-2l-10-6',
  branch:'M3 9h6v6H3z M15 3h6v6h-6z M15 15h6v6h-6z M9 12h3V6h3 M12 12v6h3',
  map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z M9 3v16 M15 5v16',
  note:'M15 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-8 M18 3l3 3-10 10-4 1 1-4z',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5',
  menu:'M3 6h18M3 12h18M3 18h18',
  close:'M5 5l14 14M19 5 5 19',
  download:'M4 16v4h16v-4M12 3v12m-5-5 5 5 5-5',
  zoom:'M9 4H4v5m11-5h5v5M9 20H4v-5m11 5h5v-5',
  link:'M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2m3 4a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2',
  right:'M5 12h14m-6-6 6 6-6 6',
  left:'M19 12H5m6-6-6 6 6 6',
  next:'m9 6 6 6-6 6',
  open:'M14 4h6v6M20 4 9 15M10 5H5v14h14v-5',
  loop:'M3 4v6h6M3 10a9 9 0 1 1 2 8',
  auto:'M10 3l2.5 6.5L19 12l-6.5 2.5L10 21l-2.5-6.5L1 12l6.5-2.5zM19 2v6m-3-3h6',
  talk:'M21 5v11a2 2 0 0 1-2 2H9l-5 4v-4H3V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z M7 9h10m-10 4h6'
};
const icon = (name,size=17) => '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[name]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(n=>n.innerHTML=icon(n.dataset.icon));
const typeClass = s=>s.original?'original':s.id.startsWith('P')?'proposal':'sketch';
const dot = s=>'<i class="mark '+typeClass(s)+'" aria-hidden="true"></i>';
const code = s=>'<span class="kind '+(s.id.startsWith('P')?'p':'')+'">'+dot(s)+s.id+'</span>';
const source = s=>s.original?s:states.get(s.form.base);
const external = (s,label)=>'<a class="kind" href="'+source(s).src+'" target="_blank" rel="noopener">'+label+icon('open',14)+'</a>';
const zoomButton = (s,after=false)=>'<button class="icon" data-zoom="'+s.id+'" '+(after?'data-after':'')+' aria-label="Enlarge '+s.id+' · '+s.title+'" title="Enlarge '+s.id+'">'+icon('zoom',15)+'</button>';
const mainView=$('main');
let current=states.get('S01'), selected=0, from='', mapMode=false, lastRoute='S01';
let trail=[], pointer=-1;
const pageTitle='AI Stylist · Workflow review';
const openGroups=new Set([0,1,2,3,4,5]);
const query=()=>$('find').value.trim().toLowerCase();
function renderIndex(reveal=false) {
  const q=query();
  $('index').innerHTML=sections.map(({title,ids},i)=>{
    const matching=ids.map(id=>states.get(id)).filter(s=>
      [s.title,s.id,s.type,title,...s.actions.map(a=>a.label)].join(' ').toLowerCase().includes(q));
    if(!matching.length) return '';
    const expanded=q!==''||openGroups.has(i);
    return '<button class="group-head" data-group="'+i+'" aria-expanded="'+expanded+'">'+icon('next',13)+title+'<b>'+matching.length+'</b></button>'+
      '<div '+(expanded?'':'hidden')+'>'+matching.map(s=>{
        const active=!mapMode&&s===current;
        return '<a href="#'+s.id+'" class="index-row'+(active?' active':'')+'" '+(active?'aria-current="page"':'')+' title="'+s.type+'"><small>'+s.id+'</small><span>'+s.title+'</span>'+dot(s)+'</a>';
      }).join('')+'</div>';
  }).join('')||'<p class="empty">No matching screens.</p>';
  const active=$('index').querySelector('.active');
  if(reveal&&active) {
    const rect=active.getBoundingClientRect(), box=$('index').getBoundingClientRect();
    if(rect.top<box.top||rect.bottom>box.bottom) $('index').scrollTop+=rect.top-box.top-box.height*.35;
  }
}
function toggleIndex(open) {
  $('sidebar').classList.toggle('open',open);
  $('shade').hidden=!open;
  $('toggle').setAttribute('aria-expanded',open);
  if(open) renderIndex(true);
}
$('toggle').onclick=()=>toggleIndex(!$('sidebar').classList.contains('open'));
$('shade').onclick=()=>toggleIndex(false);
$('find').oninput=()=>renderIndex();
$('find').onkeydown=e=>{if(e.key==='Enter') $('index').querySelector('a')?.click()};
$('index').onclick=e=>{
  const head=e.target.closest('[data-group]');
  if(head) {
    const id=Number(head.dataset.group);
    const open=head.getAttribute('aria-expanded')!=='true';
    if(open) openGroups.add(id);else openGroups.delete(id);
    head.setAttribute('aria-expanded',open);
    head.nextElementSibling.hidden=!open;
  }
  if(e.target.closest('a')) {
    $('find').value='';
    toggleIndex(false);
    if(e.target.closest('a').hash===location.hash) renderIndex(true);
  }
};
document.addEventListener('keydown',e=>{
  if(document.querySelector('dialog[open]')) return;
  if(e.key==='Escape') {
    toggleIndex(false);
    if(query()) {$('find').value='';renderIndex(true)}
  }
  if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(e.target.tagName)) {
    e.preventDefault();
    if(matchMedia('(max-width:1040px)').matches) toggleIndex(true);
    $('find').focus();
  }
});

// Journey links use the same transitions as the explorer, including alternate outcomes.
const journeys=[
  ['setup','First visit','Set up with photos','S01e S02 S03 S03a S03b'],
  ['setup','First visit','Confirm a suggestion','S03b S04 S04b S04'],
  ['setup','First visit','Keep one result or edit it','S03b S04c S04d S04'],
  ['setup','First visit','Choose colours without a body photo','S01e P02 P02a S04b'],
  ['goals','Goals','Start with an idea','S01e S05 S06 S11e'],
  ['goals','Goals','Use reference photos','S01e P01 P04 P05 P06'],
  ['goals','Goals','Start with an item in hand','S01e P03 P05 S08'],
  ['goals','Goals','Switch the active target','S01 S06b S05a S01'],
  ['shop','In store','Check a garment','S01 S07 S08 S09 S10a'],
  ['shop','In store','Continue without camera access','S07 S07d S07m S09'],
  ['shop','In store','Correct an uncertain colour','S09 S10c S08 S09'],
  ['shop','In store','Recover from a failed check','S09 S09b S09d S08'],
  ['shop','In store','Check the same item elsewhere','S09 S10b S10d S09'],
  ['shop','In store','Keep a manual exception','S10b S10e S14'],
  ['looks','Outfits','Build an outfit from saved pieces','S10a S11 S12 S13 S13s'],
  ['looks','Outfits','Find a missing pair','S12 S12p S13b S07'],
  ['looks','Outfits','Try another piece after saving','S10a P07 S07 S08'],
  ['looks','Outfits','Return to a look by goal','S12 P08 S13s P09 P10'],
  ['looks','Outfits','Swap an over-budget pair','P09 P11 S13b S13'],
  ['looks','Outfits','Handle a deleted garment','S14 S14d S13r S09'],
  ['privacy','Privacy','Remove a profile input','S01 S04m S15 S15a S15d']
];
const href=(id,n=0,origin='')=>'#'+id+((n||origin)?'/'+(n+1):'')+(origin?'/'+origin:'');
const targetId=edge=>destination(current,edge,from);
function navTools() {
  return '<div class="toolbar"><div class="trail"><button id="prev" class="icon" title="Previous view" aria-label="Previous view" '+(pointer<=0?'disabled':'')+'>'+icon('left')+'</button>'+
    '<button id="forward" class="icon" title="Next view" aria-label="Next view" '+(pointer>=trail.length-1?'disabled':'')+'>'+icon('right')+'</button></div>'+
    '<button class="quiet" id="link" aria-label="Copy link" title="Copy link to this view">'+icon('link')+'Copy link</button></div>';
}
function showJourneys(filter) {
  const groups = new Map([['all','All journeys'],...journeys.map(j=>[j[0],j[1]])]);
  if(!groups.has(filter)) filter='all';
  const tabs=[...groups].map(([key,title])=>'<a class="'+(key===filter?'active':'')+'" href="#map/'+key+'">'+title+'</a>').join('');
  const rows=journeys.map(([key,_,title,route],n)=>{
    if(key!==filter&&filter!=='all') return '';
    const chain=route.split(' ').map(id=>states.get(id));
    const pieces=chain.map((s,i)=>{
      const next=chain[i+1];
      const node='<a class="node" href="#'+s.id+'"><span class="phone"><img loading="lazy" src="'+s.src+'" alt=""></span><span class="label">'+code(s)+'<b>'+s.title+'</b></span></a>';
      if(!next) return node;
      const j=s.actions.findIndex(a=>a.to===next.id);
      if(j<0) throw Error(s.id+' has no transition to '+next.id);
      const edge=s.actions[j];
      return node+'<a class="bridge" href="'+href(s.id,j)+'" title="Inspect '+escapeText(edge.label)+'"><b>'+escapeText(edge.label)+'</b><span></span></a>';
    }).join('');
    return '<section class="journey"><div class="row-heading"><span class="num">'+String(n+1).padStart(2,'0')+'</span><h2>'+title+'</h2></div><div class="chain">'+pieces+'</div></section>';
  }).join('');
  mainView.innerHTML='<div class="bar"><div class="bar-left"><div class="meta"><span class="kind">Workflow review</span></div><h1>Journey map</h1><p>Select a screen to see all its actions. Select an arrow to inspect that transition.</p></div>'+navTools()+'</div><nav class="filters" aria-label="Filter journeys">'+tabs+'</nav><div class="rows dots">'+rows+'</div>';
}
function hotspots() {
  return current.actions.map((a,i)=>(a.areas||[]).map(([x,y,w,h])=>
    '<button class="hotspot" data-action="'+i+'" aria-label="Preview '+escapeText(a.label)+'" title="'+escapeText(a.label)+'" style="left:'+x/3.9+'%;top:'+y/8.44+'%;width:'+w/3.9+'%;height:'+h/8.44+'%"></button>').join('')).join('');
}
function edgeCard(edge,i) {
  const to=targetId(edge), same=to===current.id, next=states.get(to);
  const badge=edge.kind==='Action'?'':'<span class="edge-type '+(edge.kind==='Proposal'?'propose':'')+'">'+edge.kind+'</span>';
  const nextText=same?'Stays here':to+' · '+next.title;
  const follow=same?'<button data-action="'+i+'" aria-label="Inspect in-place change" class="follow">'+icon('loop')+'</button>':
    '<a class="follow" title="Go to '+nextText+'" aria-label="Go to '+nextText+'" href="'+href(to,0,current.id)+'">'+icon('right')+'</a>';
  return '<div class="edge"><button class="edge-info" data-action="'+i+'" aria-expanded="false" aria-controls="effect'+i+'"><span class="n">'+(edge.kind==='System'?icon('auto'):i+1)+'</span><span class="edge-copy">'+
    '<span class="edge-title">'+escapeText(edge.label)+badge+'</span><span class="edge-target">'+nextText+'</span>'+
    '<span id="effect'+i+'" class="effect" hidden>'+escapeText(edge.effect)+'</span></span></button>'+follow+'</div>';
}
function showExplorer() {
  const s=current;
  const badge='<span class="kind '+(s.id.startsWith('P')?'p':'')+'">'+dot(s)+s.type+'</span>';
  mainView.innerHTML='<div class="bar"><div class="bar-left"><div class="meta"><b>'+s.id+'</b>'+badge+'<span class="section-name">'+s.section.title+'</span></div>'+
    '<h1>'+s.title+'</h1><p>'+escapeText(s.entry)+'</p></div>'+navTools()+'</div>'+
    '<div class="diagram dots"><div class="stage" id="stage"><svg id="lines" aria-hidden="true"></svg>'+
    '<section class="screen current"><div class="caption"><strong>Current screen</strong>'+zoomButton(s)+'</div>'+
    '<div id="origin" class="phone"><img src="'+s.src+'" alt="'+s.title+' · '+s.type+'">'+hotspots()+'</div>'+
    '<div class="under">'+external(s,s.original?'Original SVG':'Based on '+s.form.base)+'</div>'+
    '</section><div class="mobile-arrow" aria-hidden="true">'+icon('right',22)+'</div>'+
    '<section class="edges"><div class="caption"><strong>Available actions</strong><span class="total">'+s.actions.length+'</span></div>'+
    '<div class="stack">'+s.actions.map(edgeCard).join('')+'</div><div class="hint">Select to preview · Follow an arrow to move</div></section>'+
    '<section class="screen" id="target" aria-live="polite"></section></div>'+
    '<section class="ask">'+icon('talk',22)+'<div><div class="eyebrow">For discussion</div><p>'+escapeText(s.question)+'</p></div>'+
    '<button class="quiet" id="discuss">'+icon('note')+'<span id="note-label">Add note</span></button></section></div>';
  $('discuss').onclick=openNotes;
  updateNoteCount();
  selectAction(selected);
  observer.observe($('stage'));
}
function selectAction(index) {
  selected=index;
  const edge=current.actions[index], next=states.get(targetId(edge)), same=next===current;
  document.querySelectorAll('.edge').forEach((el,i)=>{
    el.classList.toggle('select',i===selected);
    el.querySelector('.edge-info').setAttribute('aria-expanded',i===selected);
    el.querySelector('.effect').hidden=i!==selected;
  });
  document.querySelectorAll('.hotspot').forEach(el=>{
    const yes=Number(el.dataset.action)===index;
    el.classList.toggle('selected',yes);
    el.setAttribute('aria-pressed',yes);
  });
  const image='<img src="'+next.src+'" alt="'+next.title+' · '+next.type+'">';
  const url=href(next.id,0,current.id);
  const flag=next.original?'':dot(next)+'<span class="example-label">'+next.type+'</span>';
  $('target').innerHTML='<div class="caption"><strong>'+(same?'Same screen':'Next screen')+'</strong>'+flag+zoomButton(next,same)+'</div>'+
    (same?'<div class="phone" id="dest">'+image+outcome(next,edge)+'</div>':'<a class="phone screen-link" id="dest" href="'+url+'">'+image+'</a>')+
    '<div class="under">'+(same?'<span class="next-link same">'+icon('loop')+'Stays here</span>':'<a href="'+url+'" class="next-link"><span><b>'+next.id+' · </b>'+next.title+'</span>'+icon('right')+'</a>')+'</div>';
  drawLines();
}
const observer=new ResizeObserver(()=>drawLines());
function drawLines(){
  const stage=$('stage');
  if(!stage||!$('dest')||matchMedia('(max-width:775px)').matches) return;
  const ref=stage.getBoundingClientRect();
  const point=el=>{
    const r=el.getBoundingClientRect();
    return {x:r.left-ref.left, right:r.right-ref.left, y:r.top+r.height/2-ref.top};
  };
  const origin=point($('origin')), target=point($('dest'));
  const all=[...document.querySelectorAll('.edge')].map(point);
  const color='#32775b', faint='#a5b8ab';
  function curve(x,y,X,Y,active,system) {
    const dx=(X-x)*.55;
    const c=active?color:faint;
    return '<path d="M'+x+' '+y+' C'+(x+dx)+' '+y+' '+(X-dx)+' '+Y+' '+(X-6)+' '+Y+'" fill="none" stroke="'+c+'" stroke-width="'+(active?2:1.35)+'" '+(system?'stroke-dasharray="4 3"':'')+'/>'+
      '<path d="M'+(X-10)+' '+(Y-4)+' l8 4 -8 4" fill="none" stroke="'+c+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"/>';
  }
  const link=i=>curve(origin.right+1,origin.y,all[i].x-2,all[i].y,i===selected,current.actions[i].kind==='System');
  const chosen=all[selected];
  const svg=$('lines');
  svg.setAttribute('width',ref.width);
  svg.setAttribute('height',ref.height);
  svg.innerHTML=all.map((_,i)=>i===selected?'':link(i)).join('')+link(selected)+
    curve(chosen.right,chosen.y,target.x-2,target.y,true,current.actions[selected].kind==='System');
}
window.addEventListener('resize',()=>{
  if(!matchMedia('(max-width:1040px)').matches) toggleIndex(false);
  drawLines();
});

function openZoom(id,after) {
  const s=states.get(id);
  $('zoom-title').textContent=id+' · '+s.title;
  $('large').innerHTML='<div class="zoom-frame"><img src="'+s.src+'" alt="'+s.title+'">'+(after?outcome(s,current.actions[selected]):'')+'</div>';
  $('source').innerHTML=external(s,s.original?'Open original form':'Open related form '+s.form.base);
  $('zoom').showModal();
  $('zoom').scrollTop=0;
}
const noteKey='ai-stylist-workflow-v1';
let notes={}, durable=true;
try {
  const saved=JSON.parse(localStorage.getItem(noteKey)||'{}');
  for(const [id,value] of Object.entries(saved)) if(states.has(id)&&typeof value==='string') notes[id]=value;
} catch { durable=false }
function updateNoteCount() {
  $('count').textContent=Object.keys(notes).length||'';
  if($('note-label')) $('note-label').textContent=notes[current.id]?'Edit note':'Add note';
  $('export').disabled=!Object.keys(notes).length;
  $('persist').textContent=durable?'Saved on this browser only. Export to keep a copy.':'Browser storage is unavailable. Export notes before leaving.';
}
function openNotes() {
  $('memo-state').textContent=current.id+' · '+current.title;
  $('prompt').textContent=current.question;
  $('entry').value=notes[current.id]||'';
  $('other').innerHTML=Object.keys(notes).filter(id=>id!==current.id).map(id=>'<a data-close href="#'+id+'">'+id+' · '+states.get(id).title+' →</a>').join('');
  updateNoteCount();
  $('memo').showModal();
  $('entry').focus();
}
$('entry').oninput=e=>{
  const value=e.target.value.trim();
  if(value) notes[current.id]=value;
  else delete notes[current.id];
  try {localStorage.setItem(noteKey,JSON.stringify(notes))} catch {durable=false}
  updateNoteCount();
};
$('notes').onclick=openNotes;
$('export').onclick=()=>{
  const text=['# AI Stylist · Review notes'];
  for(const [id,s] of states) if(notes[id]) {
    text.push('## '+id+' · '+s.title+' ('+s.type+')',s.question,notes[id]);
  }
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([text.join('\n\n')+'\n'],{type:'text/markdown;charset=utf-8'}));
  link.download='ai-stylist-notes.md';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
};
document.querySelectorAll('dialog').forEach(d=>{
  d.addEventListener('click',e=>{
    if(e.target.closest('[data-close]')) d.close();
  });
});
let notifyTimer;
function notify(msg) {
  clearTimeout(notifyTimer);
  $('toast').textContent=msg;$('toast').hidden=false;
  notifyTimer=setTimeout(()=>$('toast').hidden=true,2400);
}
function visit(route,remember=true) {
  observer.disconnect();
  const [id,n,origin]=route.split('/');
  mapMode=id==='map';
  if(remember && trail[pointer]!==route) {
    trail=trail.slice(0,pointer+1);
    pointer=trail.push(route)-1;
  }
  $('explorer').classList.toggle('active',!mapMode);
  $('journeys').classList.toggle('active',mapMode);
  if(mapMode) {
    showJourneys(n);
    document.title='Journey map · '+pageTitle;
  } else {
    current=states.get(id)||states.get('S01');
    selected=current.actions[Number(n)-1]?Number(n)-1:0;
    from=states.has(origin)?origin:'';
    lastRoute=href(current.id,selected,from).slice(1);
    openGroups.add(sections.indexOf(current.section));
    showExplorer();
    document.title=current.id+' · '+current.title+' · '+pageTitle;
  }
  $('explorer').href='#'+lastRoute;
  $('prev').onclick=()=>move(-1);
  $('forward').onclick=()=>move(1);
  $('link').onclick=async()=>{
    try {await navigator.clipboard.writeText(location.href);notify('Link copied')}
    catch {window.prompt('Copy the link to this view',location.href)}
  };
  if(!remember||!mapMode) $('find').value='';
  renderIndex(true);
  window.scrollTo(0,0);
}
function move(offset) {
  if(!trail[pointer+offset]) return;
  pointer+=offset;
  history.replaceState(null,'','#'+trail[pointer]);
  visit(trail[pointer],false);
}
mainView.addEventListener('click',e=>{
  const zoom=e.target.closest('[data-zoom]');
  if(zoom) return openZoom(zoom.dataset.zoom,zoom.hasAttribute('data-after'));
  const el=e.target.closest('[data-action]');
  if(!el) return;
  selectAction(Number(el.dataset.action));
  const route=href(current.id,selected,from);
  lastRoute=trail[pointer]=route.slice(1);
  $('explorer').href=route;
  history.replaceState(null,'',route);
  if(el.classList.contains('hotspot')&&matchMedia('(max-width:775px)').matches) {
    document.querySelector('.edge.select').scrollIntoView({block:'center'});
  }
});
window.addEventListener('hashchange',()=>visit(location.hash.slice(1)||'S01'));
visit(location.hash.slice(1)||'S01');
