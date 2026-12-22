(() => {
  const dialog = document.querySelector('#library');
  const input = dialog.querySelector('input');
  const matches = dialog.querySelector('.matches');
  const label = dialog.querySelector('.resultLabel');
  const filters = dialog.querySelector('.filters');
  const reader = document.querySelector('.reader');
  const text = el => el.textContent.trim().replace(/\s+/g,' ');
  const normal = value => value.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  const selectors = new Map();
  window.selectPhase = panel=>selectors.get(panel)?.(panel);
  for(const picker of document.querySelectorAll('.stagePicker')){
    const section = picker.closest('section');
    const phases = [...section.querySelectorAll(':scope > [data-label]')];
    const tabs = phases.map((panel,i)=>{
      const button = document.createElement('button');
      button.id='tab-'+panel.id;
      button.type='button';
      button.textContent=panel.dataset.label;
      button.setAttribute('role','tab');
      button.setAttribute('aria-label',panel.dataset.label+(section.id==='treatment'?' treatment':''));
      button.setAttribute('aria-controls',panel.id);
      panel.setAttribute('role','tabpanel');
      panel.setAttribute('aria-labelledby',button.id);
      button.onclick=()=>{
        const previous=phases.find(p=>!p.hidden);
        if(previous===panel)return;
        if(location.hash==='#'+section.id){
          history.replaceState(null,'','#'+previous.id);
        }
        selectPhase(panel);
        if(picker.getBoundingClientRect().top<72)picker.scrollIntoView({block:'start'});
        if(location.hash !== '#'+panel.id)history.pushState(null,'','#'+panel.id);
      };
      button.onkeydown=e=>{
        const size=phases.length;
        const n={ArrowRight:(i+1)%size,ArrowLeft:(i+size-1)%size,Home:0,End:size-1}[e.key];
        if(n===undefined)return;
        e.preventDefault();
        tabs[n].focus();
        tabs[n].click();
      };
      picker.append(button);
      return button;
    });
    // Both controls use the same selection and URL. The lower one also
    // takes keyboard focus back to the start of the chosen list.
    const repeat = section.querySelector('.returnPicker');
    const jumps = [];
    if(repeat){
      repeat.classList.add('stagePicker');
      repeat.parentElement.hidden=false;
      for(const tab of tabs){
        const jump=document.createElement('button');
        jump.type='button';
        jump.textContent=tab.textContent;
        jump.setAttribute('aria-controls',tab.getAttribute('aria-controls'));
        jump.onclick=()=>{
          tab.click();
          tab.focus({preventScroll:true});
          picker.scrollIntoView({block:'start'});
        };
        repeat.append(jump);
        jumps.push(jump);
      }
    }
    const selectPhase = panel=>{
      phases.forEach((p,i)=>{
        const selected=p===panel;
        p.hidden=!selected;
        tabs[i].setAttribute('aria-selected',selected);
        tabs[i].tabIndex=selected?0:-1;
        jumps[i]?.setAttribute('aria-pressed',selected);
      });
    };
    phases.forEach(panel=>selectors.set(panel,selectPhase));
    picker.hidden=false;
    selectPhase(phases[0]);
  }
  const index = [];
  const firstMatch = {
    mask:'mask', dibh:'dibh', 'breath hold':'dibh', 'follow up':'follow-up',
    dna:'dna', radiation:'basics', 'what is radiation':'basics', radiotherapy:'basics',
    'what is radiotherapy':'basics', 'how does radiation work':'basics',
    immunotherapy:'compare', chemotherapy:'compare', surgery:'compare'
  };
  const aliases = {
    questions:'faq faqs common questions',
    basics:'how radiation works xray xrays diagnostic',
    treatment:'stages before during after treatment steps journey',
    compare:'versus vs chemo surgery immunotherapy differences',
    precision:'cyberknife gamma knife gammaknife sabr srs sbrt',
    urgent:'emergency help fever temperature symptoms sick pain ambulance 000',
    'after-hours':'after hours phone number call night weekend helpline',
    driving:'drive driving car transport licence license',
    'feeling-unwell':'sick illness covid coronavirus cold flu',
    'missed-session':'missed appointment sessions delay missing sick',
    pregnancy:'pregnant contraception birth control fertility',
    family:'children hugs isolation radioactive partner grandchildren',
    mask:'thermoplastic mask claustrophobia anxiety shell',
    dibh:'breast breath holding dibh heart breathing',
    'second-cancer':'second cancer risk secondary long term radiation',
    resources:'download pdf diary calendar appointments planner checklist',
    medicines:'medications drugs systemic therapy chemotherapy interactions',
    'online-advice':'google chatgpt ai internet',
    schedule:'weekends holiday times dates',
    'working-during-rt':'work employment job shifts working',
    'planning-time':'waiting delay MDM peer review',
    consultation:'first appointment MDT specialist',
    suitability:'cannot have treatment reasons unsafe',
    brachytherapy:'brachy internal radiation implants',
    effects:'side effects symptoms area',
    'hair-loss':'hair loss alopecia losing lose hair',
    'radiation-sensitivity':'inherited conditions genetic disorders',
    positioning:'falls lie flat restless'
  };
  function add(el,title,type,body,extra=''){
    if(!el.id) el.id='guide-'+normal(title).replaceAll(' ','-');
    const words = normal(title+' '+(aliases[el.id]||'')+' '+extra);
    index.push({el,title,type,words,body:normal(body)});
  }
  for(const el of document.querySelectorAll('section details:not(.explainer)')){
    const title=text(el.querySelector('summary'));
    const extra=el.closest('#effects')?'side effects '+(/tired/.test(title)?'fatigue exhaustion energy work employment working':''):'';
    const keywords = [
      [/panic/i,'panic cough anxious lie still worried claustrophobia'],
      [/mask fitted/i,'thermoplastic mask anxiety claustrophobia'],
      [/breath hold/i,'deep inspiration breath hold DIBH'],
      [/need to fast/i,'fasting food eating'],
      [/stopping smoking/i,'quit stop smoking'],
      [/empty my bowel/i,'bowels diet preparation'],
      [/treatments at once/i,'chemo chemotherapy immunotherapy systemic therapy'],
      [/treatment worked/i,'follow up results']
    ].filter(([pattern])=>pattern.test(title)).map(([,tags])=>tags).join(' ');
    add(el,title,el.closest('#resources')?'Resources':'Questions',text(el),extra+' '+keywords);
  }
  const topics = {
    'how-it-works':'How does radiation treat cancer?',
    basics:'What is radiation? How does radiotherapy work?',
    linac:'How does a linear accelerator (LINAC) work?',photons:'What are photons?',
    dna:'How does radiation damage cancer cells?',compare:'How do cancer treatments differ?',
    precision:'Stereotactic radiotherapy',urgent:'When to get medical help','after-hours':'Who can I call after hours?',
    questions:'Common questions',pregnancy:'Pregnancy and radiotherapy',family:'Close contact with family',
    medicines:'Medicines and other treatments',suitability:'Is radiotherapy right for me?',
    prepare:'How should I prepare?',effects:'Side effects by treatment area',
    mask:'Thermoplastic masks',dibh:'Deep inspiration breath hold (DIBH)',
    'second-cancer':'Can radiotherapy cause another cancer?',treatment:'Your treatment journey'
  };
  for(const [id,title] of Object.entries(topics)){
    const el=document.getElementById(id);
    const copy=el.cloneNode(true);
    copy.querySelectorAll('details,article').forEach(node=>node.remove());
    add(el,title,'Topics',text(copy));
  }
  for(const el of document.querySelectorAll('.stages article'))add(el,text(el.querySelector('h3')),'Topics',text(el));
  add(document.querySelector('#resources'),'Printable radiotherapy planner','Resources','pdf appointment checklist diary calendar download');
  for(const el of document.querySelectorAll('.resource-card:not([href^="#"])'))add(el,text(el.querySelector('span')),'Resources',text(el));
  const note=document.querySelector('#resources .note');
  add(note,'Getting an interpreter','Resources',text(note));
  // Move each topic once so search results and saved links use the same elements.
  const sheet=document.createElement('dialog');
  sheet.id='topicSheet';
  sheet.innerHTML=`<div class="topicBar">
    <a href="index.html">Go back home</a>
    <button type="button" class="topicBack">← Back</button>
    <a href="#all-topics">All topics</a>
    <a href="#urgent">Get help</a>
    <button type="button" class="guide-top">Back to top</button>
    <button type="button" class="topicClose">Close <span aria-hidden="true">×</span></button>
  </div><div class="topicBody"></div>`;
  document.body.append(sheet);
  const body=sheet.querySelector('.topicBody');
  sheet.querySelector('.guide-top').onclick=()=>body.scrollTo(0,0);
  const back=sheet.querySelector('.topicBack');
  const close=sheet.querySelector('.topicClose');
  const sections=[...document.querySelectorAll('main > section[data-topic]')];
  for(const section of sections){
    const title=section.querySelector('h2');
    if(!title.id)title.id=section.id+'-heading';
    title.tabIndex=-1;
    body.append(section);
  }
  // Returning from a related topic should restore the previous reading position.
  const positions=new Map();
  // A previous hash can still refer to a tab far from the current viewport.
  // Returning from a panel must not activate that hash as a new deep link.
  let returnPoint=null;
  let closingTopics=false;
  function renderTopic(target,restore=false){
    if(closingTopics){
      closingTopics=false;
      // A bookmarked topic may be the first entry in this tab.
      if(target?.closest('[data-topic]')){
        history.replaceState(null,'',location.pathname+location.search);
        target=null;
      }
    }
    const section=target?.closest('[data-topic]');
    if(!section){
      if(!sheet.open)return false;
      sheet.close();
      const origin=returnPoint;
      returnPoint=null;
      if(origin && origin.url===location.href){
        origin.focus?.focus({preventScroll:true});
        window.scrollTo({top:origin.y,behavior:'instant'});
        return true;
      }
      return false;
    }
    for(const item of sections)item.hidden=item!==section;
    const title=section.querySelector('h2');
    sheet.setAttribute('aria-labelledby',title.id);
    back.hidden=!(history.state?.panelDepth>1);
    sheet.querySelector('[href="#all-topics"]').hidden=section.id==='all-topics';
    sheet.querySelector('[href="#urgent"]').hidden=section.id==='urgent';
    if(!sheet.open)sheet.showModal();
    const detail=target.matches('details')?target:target.querySelector(':scope > .techMore');
    if(detail)detail.open=true;
    body.scrollTop=0;
    const focus=target.matches('details')?target.querySelector('summary'):target===section?title:target;
    if(!focus.matches('summary,a,button'))focus.tabIndex=-1;
    focus.focus({preventScroll:true});
    if(target!==section && target!==title){
      body.scrollTop=Math.max(0,target.getBoundingClientRect().top-body.getBoundingClientRect().top-16);
    }
    if(restore && positions.has(location.hash))body.scrollTop=positions.get(location.hash);
    return true;
  }
  function openTopic(target){
    if(!target?.closest('[data-topic]'))return false;
    if(location.hash!=='#'+target.id){
      if(sheet.open)positions.set(location.hash,body.scrollTop);
      else {
        positions.clear();
        returnPoint={url:location.href,y:window.scrollY,focus:document.activeElement};
      }
      const depth=sheet.open?(history.state?.panelDepth||0):0;
      history.pushState({panelDepth:depth+1},'','#'+target.id);
    }
    return renderTopic(target);
  }
  function closeTopic(){
    if(closingTopics)return;
    if(history.state?.panelDepth){
      closingTopics=true;
      history.go(-history.state.panelDepth);
    }
    else {
      history.replaceState(null,'',location.pathname+location.search);
      sheet.close();
      returnPoint=null;
    }
  }
  back.onclick=()=>history.back();
  close.onclick=closeTopic;
  sheet.oncancel=e=>{e.preventDefault();closeTopic()};
  sheet.onclick=e=>{
    if(e.target===sheet)closeTopic();
  };
  document.addEventListener('click',e=>{
    if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
    const a=e.target.closest('a[href^="#"]');
    if(!a)return;
    const target=document.getElementById(a.hash.slice(1));
    if(target?.closest('[data-topic]')){
      e.preventDefault();
      if(a.closest('header nav')){
        const toggle=document.querySelector('header button');
        if(toggle.getAttribute('aria-expanded')==='true')toggle.focus({preventScroll:true});
      }
      openTopic(target);
    }else if(sheet.open && target){
      returnPoint=null;
      sheet.close();
    }
  });
  window.renderTopic=target=>renderTopic(target,true);
  revealAnswer();
  const popular=['treatment','consultation','prepare','effects','driving','feeling-unwell','resources'];
  let filter='All';
  const buttons=['All','Questions','Topics','Resources'].map(name=>{
    const b=document.createElement('button');
    b.textContent=name;
    b.onclick=()=>{filter=name;render()};
    filters.append(b);
    return b;
  });
  // Prioritise dedicated answers for common search terms.
  const related = [
    [/\b(brachytherapy|brachy|internal radiation|internal radiotherapy|implants?)\b/, 'brachytherapy'],
    [/\b(alopecia|hair|baldness)\b/, 'hair-loss'],
    [/\b(work|working|employment|job|shifts?)\b/, 'working-during-rt']
  ];
  function render(){
    const q=normal(input.value);
    let terms=q.split(' ').filter(t=>t&&!['can','do','i','the','is','a','to','my','and','if','have','with','what','how','for','of','on','during','you','me','are'].includes(t));
    const specific=terms.filter(t=>!['before','after','radiotherapy','treatment','radiation','therapy','rt','will','should','need','when','get','about','while'].includes(t));
    if(specific.length)terms=specific;
    if(!terms.length&&q) terms.push(q);
    const preferred=Object.hasOwn(firstMatch,q) ? firstMatch[q]
      : related.find(([pattern])=>pattern.test(q) && !/\b(how|does|worked)\b/.test(q))?.[1];
    for(const b of buttons)b.setAttribute('aria-pressed',b.textContent===filter);
    const featured=!q&&filter==='All';
    const results=featured?popular.map(id=>index.find(x=>x.el.id===id)):index
      .filter(x=>filter==='All'||x.type===filter)
      .map(x=>{
        let score=preferred===x.el.id?50:0;
        const title=normal(x.title);
        for(const t of terms){
          if(title.split(' ').includes(t))score+=16;
          else if(x.words.split(' ').includes(t))score+=10;
          else if(t.length>=3 && x.words.includes(t))score+=5;
          else if(x.body.includes(t))score++;
          else if(preferred!==x.el.id)return null;
        }
        if(q&&title.includes(q))score+=title===q?30:8;
        return {...x,score};
      }).filter(Boolean).sort((a,b)=>b.score-a.score);
    label.textContent=featured?'Popular searches':results.length+' result'+(results.length===1?'':'s');
    matches.replaceChildren();
    for(const x of results){
      const a=document.createElement('a');
      a.href='#'+x.el.id;
      a.textContent=x.title;
      const icon=document.createElement('i');
      icon.className='go';
      a.append(icon);
      matches.append(a);
    }
    if(!results.length){
      const p=document.createElement('p');
      p.textContent='Try a shorter search, such as “mask”, “driving” or “skin”.';
      const reset=document.createElement('button');
      reset.textContent='Show all topics';
      reset.onclick=()=>{filter='Topics';input.value='';render();input.focus()};
      matches.append(p,reset);
    }
    matches.scrollTop=0;
  }
  const open=()=>{
    filter='All';
    input.value='';
    dialog.showModal();
    input.focus();
    input.select();
    render();
  };
  document.querySelectorAll('[data-library]').forEach(b=>b.onclick=open);
  dialog.querySelector('.dismiss').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{
    const a=e.target.closest('a');
    if(!a){
      if(e.target===dialog)dialog.close();
      return;
    }
    e.preventDefault();
    const el=document.getElementById(a.hash.slice(1));
    dialog.close();
    if(openTopic(el))return;
    const explanation=el.closest('.explainer');
    if(explanation)explanation.open=true;
    const phase=el.closest('.phase, .chapter');
    if(phase)window.selectPhase(phase);
    if(el.matches('details'))el.open=true;
    const more=el.querySelector(':scope > .techMore');
    if(more)more.open=true;
    if(location.hash!==a.hash)history.pushState(null,'',a.hash);
    const focus=el.matches('details')?el.querySelector('summary'):el;
    if(!focus.matches('a,summary'))focus.tabIndex=-1;
    focus.focus({preventScroll:true});
    el.scrollIntoView({block:'start'});
  });
  input.oninput=render;
  input.onkeydown=e=>{
    if(e.key==='Escape'&&!e.isComposing){e.preventDefault();dialog.close();return}
    if(e.key==='Enter'&&!e.isComposing){e.preventDefault();matches.querySelector('a')?.click()}
    if(e.key==='ArrowDown'){e.preventDefault();matches.querySelector('a')?.focus()}
  };
  matches.onkeydown=e=>{
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault();
      const next=e.key==='ArrowDown'?e.target.nextElementSibling:e.target.previousElementSibling||input;
      next?.focus();
    }
  };
  document.addEventListener('keydown',e=>{
    if(e.key==='/'&&!dialog.open&&!sheet.open&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();open()}
  });
  const bar=reader.querySelector('.progress');
  const hero=document.querySelector('.hero');
  function update(){
    reader.hidden=window.scrollY<hero.querySelector('header').offsetHeight;
    bar.style.transform='scaleX('+window.scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')';
  }
  window.addEventListener('scroll',update,{passive:true});
  window.addEventListener('resize',update);
  update();
})();
