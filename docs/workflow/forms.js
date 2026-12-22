// Supporting sketches share the dimensions and colours of the original mobile forms.
// Each row can reference one action. All drawings are static examples, never live controls.
function escapeText(value) {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
}
const shirtArt = '<path fill="#435972" stroke="#293e50" d="M51 9h28l9 6 19 9 14 82-17 4-14-55 2 71H38l2-71-14 55-17-4 14-82 19-9Z"/><path fill="#2c445b" d="M51 9l14 17L79 9l9 6-10 21-13-10-13 10-10-21z"/><path stroke="#273d52" fill="none" d="M64 26v99m4-99v99M76 45h11v13l-6 4-5-4z"/><path stroke="#c3cfda" stroke-width="2.5" stroke-dasharray="1 13" d="M66 31v87"/>';
const pantsArt = '<path fill="#594740" stroke="#493832" d="M32 8h66l7 119H75L65 47l-10 80H25z"/><path stroke="#362824" fill="none" d="M32 17h66 M65 17v29 M50 18l-16 21m46-21 16 21M25 121h30m20 0h30"/>';
const shoesArt = [0,34].map(y=>'<g transform="translate(0 '+y+')"><path fill="#35322e" d="M9 61q0-12 20-16l28-7 19-17q11 0 16 12l23-1q6 8 3 33H91l-2-5H63q-30 11-54 1z"/><path fill="none" stroke="#948577" stroke-width="1.5" d="M10 58q24 7 52-3h56M41 43q10 3 12 10m7-16 9 6m-2-11 9 6m-2-11 9 6"/></g>').join('');
const profileArt = '<circle cx="65" cy="68" r="63" fill="#ffffff85"/><circle cx="65" cy="47" r="24" fill="#b08b73"/><path d="M18 113q6-43 47-43t47 43Z" fill="#4a7263"/>';
function makeSketch(s) {
  const {intro,rows,visual,primary,secondary} = s.form;
  const ink='#1e3029',muted='#53655d',pine='#23493d';
  const text=(x,y,label,size=15,weight=400,fill=ink,anchor='start',font='Arial')=>
    '<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="'+weight+'" font-family="'+font+'" text-anchor="'+anchor+'" fill="'+fill+'">'+escapeText(label)+'</text>';
  const box=(x,y,w,h,r,c,line='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+line+'"/>';
  const area=(idx,rect)=>{
    if(idx==null || idx<0) return;
    if(!s.actions[idx]) throw Error('Missing action for '+s.id);
    (s.actions[idx].areas ??= []).push(rect);
  };
  let svg=box(0,0,390,844,0,'#f9f7f1')+text(30,29,'9:41',13,700)+box(339,19,21,10,3,'none',ink)+box(341,21,15,6,1,ink)+box(361,22,2,4,1,ink);
  svg+='<path stroke="#1e3029" fill="none" stroke-width="2" d="M310 23q8-7 16 0m-13 3q5-5 10 0m-7 3q2-2 4 0"/>';
  const exit=s.actions.findIndex(a=>a.label==='Back');
  if(exit>=0) {
    area(exit,[20,46,44,44]);
    svg+=box(20,46,44,44,22,'#e6eee6')+'<path d="M46 60l-8 8 8 8" stroke="#23493d" fill="none" stroke-width="2"/>';
  }
  svg+=text(195,73,'AI Stylist',15,700,pine,'middle')+text(24,138,s.title,s.title.length>18?28:32,400,ink,'start','Georgia');
  const lines=[''];
  for(const word of intro.split(' ')) {
    if((lines.at(-1)+' '+word).length>40) lines.push('');
    lines[lines.length-1]=(lines.at(-1)+' '+word).trim();
  }
  let y=171;
  for(const line of lines){svg+=text(24,y,line,15,400,muted);y+=22}
  y+=8;
  if(visual==='palette') {
    ['#f0e2c6','#b58c5a','#416a65','#3f5061','#55433f'].forEach((c,i)=>svg+=box(24+i*70,y,61,65,13,c));
    y+=85;
  } else if(visual) {
    svg+=box(24,y,342,158,17,visual==='profile'?'#e4ece1':'#eae0d2');
    const art=visual==='outfit'?[shirtArt,pantsArt,shoesArt]:visual==='pair'?[shirtArt,pantsArt]:[visual==='profile'?profileArt:visual==='shoes'?shoesArt:shirtArt];
    const scale=art.length===3?.8:1;
    art.forEach((shape,i)=>{
      const x=195+(i-(art.length-1)/2)*110-65*scale;
      svg+='<g transform="translate('+x+' '+(y+78-66*scale)+') scale('+scale+')">'+shape+'</g>';
    });
    y+=175;
  }
  const height=Math.min(71,Math.floor((694-y)/rows.length)-9);
  rows.forEach(([title,sub,idx])=>{
    svg+=box(24,y,342,height,13,'#fff','#d9dfd6')+text(39,y+height/2+(sub?-3:5),title,15,700);
    if(sub) svg+=text(39,y+height/2+17,sub,13,400,muted);
    if(idx!=null) svg+=text(349,y+height/2+6,'›',19,400,pine,'end');
    area(idx,[24,y,342,height]);y+=height+9;
  });
  svg+=box(...main,15,pine)+text(195,754,s.actions[primary].label,16,700,'white','middle');
  area(primary,main);
  if(secondary>=0){svg+=text(195,803,s.actions[secondary].label,15,700,pine,'middle');area(secondary,lower)}
  svg+=box(127,827,136,4,2,ink);
  return '<svg xmlns="http://www.w3.org/2000/svg" width="390" height="844" viewBox="0 0 390 844">'+svg+'</svg>';
}
for(const s of states.values()) {
  if(s.original) {
    s.src='forms/'+s.form+'.svg';
    for(const a of s.actions) if(a.rect) a.areas=[a.rect];
  } else {
    s.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(makeSketch(s));
  }
}

// Illustrative feedback for actions that leave the same form open. These overlays
// belong to the review only. The underlying artwork stays unchanged.
const feedback = {
  S02: {
    'Add face photo':['1 of 2 photos','Face photo added','Add a full-body photo to continue'],
    'Add full-body photo':['Both photos ready','With a face photo already selected','Review photos is now available']
  },
  S03:{'Replace either photo':['Photo replaced','Other photo unchanged','Review before analysis']},
  S03a:{
    'Keep originals':['Keep originals · On','Originals will be retained by choice','Change this in Privacy'],
    'Review details':['Before you agree','Processing location and retention','must be disclosed here']
  },
  S04b:{'Select a season or Not set':['Summer selected','Preview only · tap Done to apply']},
  S04d:{'Select one option':['Not set selected','No shape advice will be given']},
  P02a:{
    'Choose or replace':['Face photo selected','Review locally before sending'],
    'Review photo use':['Photo use','One image for colour advice','Storage requires separate consent'],
    'Keep original':['Keep original · On','Change this in Privacy'],
    'Inconclusive or offline':['No suggestion yet','Use even daylight or choose a palette','No automatic retry']
  },
  S05:{'Filter style or occasion':['Elegant · Work','One matching example','Clear filters to see other ideas']},
  S06:{
    'Edit name, style or occasion':['Target details','Name · Client meetings','Style · Elegant     Occasion · Work'],
    'Set required or preferred':['Dress code','Closed toes · Required','Muted colours · Preferred'],
    'Set budget and slots':['Outfit requirements','Top · Bottom · Shoes','Maximum total · ₽16,000'],
    'Required value missing':['Select an occasion','Choose where you’ll wear this look','Your other details are still here']
  },
  P04:{
    'Choose details':['Image 1','Cut selected · Colours optional','Note · Only the jacket'],
    'Crop or remove':['Edit reference','Crop the image','Remove from inspiration'],
    'Review photo use':['Reference photos','Review processing and storage','Use only the selected outfit cues'],
    'Conflicting references':['Which cut do you like?','Straight · Relaxed','Or start a separate goal']
  },
  P05:{
    'Change style or occasion':['Smart casual · Date','Style and occasion updated','Review the rules for this event'],
    'Move a rule':['Closed-toe shoes','Moved to Prefer','Open toes will no longer block a look'],
    'Edit limit':['Outfit budget','Maximum total · ₽16,000','Include every required piece']
  },
  S07:{'Toggle flash':['Flash on','Tap again to turn off']},
  S07m:{
    'Pick category and colour':['Garment details','Category · Shirt','Colour · Muted navy'],
    'Add details':['Extra details','Price · ₽3,490     Size · M','Store note · Rail A']
  },
  S08:{
    'Correct category or colour':['Corrected by you','Shirt · Black','Use this colour for the check'],
    'Add price, size or notes':['More details','Price · ₽3,490     Size · M','Store · Rail A     Fabric · Linen']
  },
  S09:{'App interrupted':['Check resumed','Same item · No duplicate request']},
  S09b:{'Connection restored':['Back online','Tap Try again when ready','No upload has started']},
  S11:{'Filter pieces':['Tops · 2 results','Muted navy shirt · ₽3,490','Ivory tee · ₽2,490']},
  S12:{'Generate looks':['Suggestions updated','Complete looks first','Your partial draft is unchanged']},
  S13:{'Pin or unpin':['Muted navy shirt pinned','Keep this top when swapping pieces']},
  S14:{'Mark as bought':['Bought','Updated across both groups','Your match results stay the same']},
  P08:{
    'Change filters':['Elegant · Date','No saved looks match both filters','Clear filters'],
    'Clear filters':['All goals','Elegant workday','Smart casual date']
  },
  P10:{'Toggle Bought':['Navy shirt bought','1 left · ₽6,990 to pay','Whole outfit · ₽15,770']},
  S15:{
    'Keep original photos':['Keep originals · On','Applies to future profile photos'],
    'Photo processing':['Photo processing','Review use and retention terms','No analysis starts here'],
    'Camera permission':['Camera access · Off','Open device settings','Or use gallery or manual entry'],
    'Export my data':['Choose what to export','Profile · Goals · Pieces · Looks','Review before sharing']
  },
  S15d:{'Review linked values':['Remove face photo','Also clear linked suggestion?','Keep manual choices']}
};
function outcome(s,a) {
  const lines=feedback[s.id]?.[a.label];
  if(!lines) return '';
  const y=764-lines.length*42;
  return '<svg class="feedback" viewBox="0 0 390 844" aria-hidden="true"><rect width="390" height="844" fill="#0c251c" opacity=".25"/>'+
    '<rect x="14" y="'+y+'" width="362" height="'+(824-y)+'" rx="20" fill="#fff"/>'+
    '<text x="34" y="'+(y+32)+'" font-size="12" font-weight="700" fill="#6c715a" letter-spacing="1.5">EXAMPLE RESPONSE</text>'+
    lines.map((v,i)=>'<text x="34" y="'+(y+71+i*34)+'" font-family="'+(i?'Arial':'Georgia')+'" font-size="'+(i?16:23)+'" fill="#214d3e">'+escapeText(v)+'</text>').join('')+'</svg>';
}
