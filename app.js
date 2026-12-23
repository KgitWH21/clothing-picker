(function() {
  const P=Picker, key='character-wardrobe-v1';
  const $=id=>document.getElementById(id);
  let state=P.initial(), storage=true;
  try {state=P.restore(localStorage.getItem(key));} catch (_) {storage=false;}
  const incoming=PickerPrefill.apply(state,globalThis.location?.search||'');
  state=incoming.state;
  P.syncPicks(state);
  if(!Object.keys(state.results).length) state=P.roll(state).state;
  else state=P.fillFoundation(state);
  const rows={};
  const Details=DetailData;
  let detailTab='undergarments';
  function notify(message,error=false) {$('status').textContent=message;$('status').classList.toggle('error',error);}
  function save() {
    try {localStorage.setItem(key,JSON.stringify(state));} catch (_) {storage=false;}
    $('storageStatus').textContent=storage?'Saved in this browser. No account or connection needed.':'Browser storage unavailable. Changes last for this session.';
  }
  function render() {
    for(const [id] of P.slots) {
      const row=rows[id], result=state.results[id];
      row.result.textContent=result?.text||'Not rolled yet';row.result.classList.toggle('empty',!!result?.empty);
      row.lock.textContent=state.locks[id]?'Locked':'Lock';row.lock.setAttribute('aria-pressed',String(!!state.locks[id]));
      row.lock.disabled=!!result?.covered||!!result?.reserved||!result;
      row.reroll.disabled=!!state.locks[id]||!!result?.covered||!!result?.reserved;
      row.input.value=state.chances[id];
      if(row.conditionSelect) {
        const select=row.conditionSelect;
        select.replaceChildren();
        const option=(value,label)=>{const el=document.createElement('option');el.value=value;el.textContent=label;select.append(el);return el;};
        option('','No condition');
        const options=P.conditionOptions(result);
        for(const c of options) option(c.id,c.label);
        const legacy=id!=='weapon'&&result&&!result.empty&&!result.baseText&&/^(faded|freshly pressed|well-kept|mended|frayed|worn|polished|scuffed) /i.test(result.text);
        if(legacy) option('legacy','Saved description').disabled=true;
        select.value=legacy?'legacy':result?.condition||'';
        select.disabled=!!state.locks[id]||!options.length;
      }
      row.availability.textContent=state.settings.collection==='japanese'&&id!=='hairstyle'&&id!=='weapon'&&!P.pool(id,state.settings).length?'No Japanese choices for these filters.':'';
    }
    $('weaponControls').hidden=!state.settings.weapons;
    $('onepieceChance').disabled=state.settings.structure!=='auto';
    $('structureBadge').textContent=state.structure==='onepiece'?'ONE-PIECE OUTFIT':'SEPARATES';
    if(!$('copyFallback').hidden) $('copyText').value=P.copyText(state);
    renderDetails();
    save();
  }
  function pill(label,pressed,onClick) {
    const button=document.createElement('button');button.type='button';button.textContent=label;
    button.setAttribute('aria-pressed',String(!!pressed));button.addEventListener('click',onClick);return button;
  }
  function renderDetails() {
    const groups=$('detailGroups'), query=$('detailFilter').value||'';
    groups.replaceChildren();
    $('garmentSlotWrap').hidden=detailTab!=='garments';
    for(const [id,tab] of [['tabGarments','garments'],['tabUndergarments','undergarments'],['tabFabrics','fabrics'],['tabStyles','styles']]) $(id).setAttribute('aria-selected',String(detailTab===tab));
    if(detailTab==='garments') {
      const slot=$('garmentSlot').value||'top';
      const list=P.pool(slot,state.settings).filter(item=>!query||item.name.toLowerCase().includes(query.toLowerCase()));
      const wrap=document.createElement('div');wrap.className='detail-scroll';
      const pills=document.createElement('div');pills.className='pills';
      for(const item of list) pills.append(pill(item.name,state.results[slot]?.id===item.id,()=>{
        const outcome=P.selectItem(state,slot,item.id);state=outcome.state;render();notify(outcome.error||(item.name+' selected.'),!!outcome.error);
      }));
      wrap.append(pills);groups.append(wrap);
      if(!list.length) {const empty=document.createElement('p');empty.className='detail-empty';empty.textContent=query?'No matching garments.':'No garments for these filters.';groups.append(empty);}
    } else {
      const kinds=detailTab==='undergarments'?['bra','underwear','baseLayer']:detailTab==='fabrics'?['fabric']:['style'];
      let shown=0;
      for(const kind of kinds) {
        const options=Details.search(Details.options(kind,state.settings.presentation),query);
        const byGroup={};
        for(const option of options) (byGroup[option.group]||=[]).push(option);
        for(const [group,items] of Object.entries(byGroup)) {
          const section=document.createElement('div');section.className='detail-group';
          const heading=document.createElement('h3');heading.textContent=Details.groups[group];
          const pills=document.createElement('div');pills.className='pills';
          pills.append(pill('None',!state.picks[kind],()=>{state=P.setPick(state,kind,null).state;render();notify(Details.pickSlots.find(x=>x[0]===kind)[1]+' cleared.');}));
          for(const item of items) pills.append(pill(item.label,state.picks[kind]===item.id,()=>{
            const outcome=P.setPick(state,kind,item.id);state=outcome.state;render();notify(outcome.error||(item.label+' selected.'),!!outcome.error);
          }));
          section.append(heading,pills);groups.append(section);shown+=items.length;
        }
      }
      if(!shown) {const empty=document.createElement('p');empty.className='detail-empty';empty.textContent=query?'No matching options.':'No options for this gender.';groups.append(empty);}
    }
    $('detailSummary').textContent=P.summaryText(state);
    const locked=Details.pickSlots.filter(([key])=>state.pickLocks[key]).length;
    $('detailLockBadge').textContent=locked?locked+' locked':'';
  }
  function roll(target=null) {const outcome=P.roll(state,target);state=outcome.state;render();notify(outcome.error||(target?'Detail rerolled.':'Outfit rolled. Locked details kept.'),!!outcome.error);}
  for(const [id,label] of P.slots) {
    const row=document.createElement('div');row.className='slot';
    const title=document.createElement('div');title.className='slot-title';title.textContent=label;
    const availability=document.createElement('span');availability.className='slot-availability';title.append(availability);
    const result=document.createElement('div');result.className='result';result.id='result-'+id;
    const details=document.createElement('div');details.className='slot-details';details.append(result);
    let conditionSelect=null;
    if(id!=='hairstyle') {
      const conditionLabel=document.createElement('label');conditionLabel.className='item-condition';conditionLabel.textContent='Condition';
      conditionSelect=document.createElement('select');conditionSelect.setAttribute('aria-label',label+' condition');
      conditionSelect.addEventListener('change',()=>{
        const outcome=P.setCondition(state,id,conditionSelect.value||null);state=outcome.state;render();
        notify(outcome.error||(label+' condition updated.'),!!outcome.error);
      });
      conditionLabel.append(conditionSelect);details.append(conditionLabel);
    }
    const chance=document.createElement('label');chance.className='chance';
    const caption=document.createElement('span');caption.className='chance-label';caption.textContent=id==='hairstyle'?'Unspecified':'None';
    const input=document.createElement('input');input.type='number';input.min='0';input.max='100';input.step='1';input.setAttribute('aria-label',label+': chance of '+(id==='hairstyle'?'Unspecified':'None')+' (%)');
    input.addEventListener('change',()=>{state.chances[id]=Math.max(0,Math.min(100,Math.round(Number(input.value)||0)));render();notify('Chance updated for future rolls.');});
    chance.append(caption,input,document.createTextNode('%'));
    const actions=document.createElement('div');actions.className='actions';
    const reroll=document.createElement('button');reroll.textContent='Reroll';reroll.setAttribute('aria-label','Reroll '+label);reroll.setAttribute('aria-controls',result.id);reroll.addEventListener('click',()=>roll(id));
    const lock=document.createElement('button');lock.setAttribute('aria-label','Lock '+label);lock.addEventListener('click',()=>{state.locks[id]=!state.locks[id];render();notify(label+(state.locks[id]?' locked.':' unlocked.'));});
    actions.append(reroll,lock);row.append(title,details,chance,actions);$(id==='weapon'?'weaponSlot':'slots').append(row);rows[id]={result,input,reroll,lock,availability,conditionSelect};
  }
  for(const [id,value] of Object.entries(state.settings)) {
    const el=$(id);if(typeof value==='boolean') el.checked=value;else el.value=value;
    el.addEventListener('change',()=>{
      state.settings[id]=el.type==='checkbox'?el.checked:el.type==='number'?Math.max(0,Math.min(100,Math.round(Number(el.value)||0))):el.value;
      if(el.type==='number') el.value=state.settings[id];
      // Enabling a preserved weapon re-applies its reservation without changing it.
      if(id==='weapons') {
        if(state.settings.weapons) {
          const conflicts=(state.results.weapon?.conflictSlots||[]).filter(k=>state.locks[k]&&!state.results[k]?.empty);
          if(conflicts.length) {state.settings.weapons=false;el.checked=false;render();notify('Unlock '+conflicts.map(k=>P.slots.find(x=>x[0]===k)[1]).join(' and ')+' before enabling the saved weapon.',true);return;}
          if(!state.results.weapon) state=P.roll(state,'weapon').state;
          for(const slot of state.results.weapon?.conflictSlots||[]) if(!state.locks[slot]) state.results[slot]={text:'Included in weapon / advantage',empty:true,reserved:true};
        } else for(const [slot] of P.slots) if(state.results[slot]?.reserved) state.results[slot]={text:'None',empty:true};
      }
      if(id==='presentation') P.syncPresentation(state);
      render();
      let message='Settings updated. Roll to apply; locked results stay unchanged.';
      if(id==='structure') {
        const check=P.roll(state);
        if(check.error) {notify(check.error,true);return;}
        message+=' A one-piece None roll falls back to separates.';
      }
      notify(message);
    });
  }
  $('roll').addEventListener('click',()=>roll());
  $('unlock').addEventListener('click',()=>{state.locks={};state.pickLocks={};render();notify('All details unlocked.');});
  $('resetDetails').addEventListener('click',()=>{state=P.resetPicks(state);render();notify('Details reset.');});
  $('randomizeDetails').addEventListener('click',()=>{P.randomizePicks(state,Math.random,true);render();notify('Unlocked details randomized.');});
  for(const [id,tab] of [['tabGarments','garments'],['tabUndergarments','undergarments'],['tabFabrics','fabrics'],['tabStyles','styles']]) $(id).addEventListener('click',()=>{detailTab=tab;renderDetails();});
  $('detailFilter').addEventListener('input',()=>renderDetails());
  $('garmentSlot').addEventListener('change',()=>renderDetails());
  $('exportOutfit').addEventListener('click',()=>{
    const text=P.copyText(state);
    try {
      const blob=new Blob([text],{type:'text/plain'});
      const url=URL.createObjectURL(blob);
      const link=document.createElement('a');link.href=url;link.download='outfit.txt';
      document.body.append(link);link.click();link.remove();URL.revokeObjectURL(url);
      notify('Outfit exported as plain text.');
    } catch (_) {
      $('copyFallback').hidden=false;$('copyText').value=text;$('copyText').focus();$('copyText').select();
      notify('Export unavailable. Your outfit is selected below; use Copy or Ctrl/Cmd+C.');
    }
  });
  $('copy').addEventListener('click',async()=>{
    const text=P.copyText(state);
    try {if(!navigator.clipboard?.writeText) throw new Error('unavailable');await navigator.clipboard.writeText(text);notify('Outfit copied as plain text.');}
    catch (_) {$('copyFallback').hidden=false;$('copyText').value=text;$('copyText').focus();$('copyText').select();notify('Clipboard unavailable. Your outfit is selected below; use Copy or Ctrl/Cmd+C.');}
  });
  $('collectionCount').textContent=`${WardrobeData.items.length} base details · ${WeaponData.physical.length+WeaponData.metaphorical.length} weapons & advantages`;
  render();
  if(incoming.applied.length) notify('Linked occasion / gender applied. Roll outfit to refresh unlocked details.');
})();
