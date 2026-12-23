const assert=require('node:assert/strict');
const P=require('./engine.js'), D=require('./data.js'), Details=require('./details.js');
let checks=0;
function test(name,fn){fn();checks++;console.log('PASS',name);}
const requiredBras=['T-shirt','Balconette','Demi / half-cup','Plunge','Push-up','Bralette','Full-coverage','Wireless / soft-cup','Underwire','Unlined / sheer lace','Contour / molded-cup','Front-closure','Racerback','Convertible / multiway','Strapless','Longline','Bandeau','Bustier','Corset / basque','Minimizer','Sports','Nursing / maternity','Adhesive','Backless','Halter','Triangle','Shelf / cupless','Peekaboo / cutout','Vintage bullet / cone','Bodysuit / teddy','Sleep / leisure','Posture'];
const requiredFabrics=['Cotton','Silk','Satin','Lace','Linen','Wool','Cashmere','Denim','Corduroy','Leather','Suede','Velvet','Jersey','Mesh','Nylon','Spandex','Flannel','Tweed','Chiffon','Organza','Tulle','Chambray','Canvas','Fleece','Microfiber','Modal','Rayon / viscose','Polyester','Ribbed knit','Twill','Poplin','Shearling','Brocade','Neoprene'];

test('all 32 bra types are selectable for female, neutral, and mixed presentations',()=>{
  assert.equal(Details.bras.length,32);
  assert.deepEqual(Details.bras.map(item=>item.label),requiredBras);
  for(const presentation of ['f','n','any']) assert.equal(Details.options('bra',presentation).length,32);
  assert.equal(Details.options('bra','m').length,0);
});

test('underwear, base layers, fabrics, and styles cover male and female drafting lists',()=>{
  const labels=(kind,presentation)=>Details.options(kind,presentation).map(item=>item.label);
  for(const name of ['Briefs','Bikini','Hipster','Boyshorts','Cheeky','Thong','G-string','High-waisted','French cut / high-leg','Seamless']) assert.ok(labels('underwear','f').includes(name),name);
  for(const name of ['Camisole','Chemise','Slip','Half-slip','Tank undershirt','Thermal base layer']) assert.ok(labels('baseLayer','f').includes(name),name);
  for(const name of ['Briefs','Boxers','Boxer briefs','Trunks','Jockstrap','Bikini briefs','Thong','Compression shorts','Long johns / thermals']) assert.ok(labels('underwear','m').includes(name),name);
  for(const name of ['Crew-neck undershirt','V-neck undershirt','Ribbed tank / A-shirt','Sleeveless undershirt','Compression undershirt']) assert.ok(labels('baseLayer','m').includes(name),name);
  assert.ok(!labels('underwear','m').includes('G-string'));
  assert.ok(!labels('baseLayer','m').includes('Camisole'));
  assert.ok(!labels('underwear','f').includes('Jockstrap'));
  for(const name of requiredFabrics) assert.ok(Details.fabrics.some(item=>item.label===name),name);
  for(const name of ['Tailored','Fitted','Slim','Relaxed','Oversized','Boxy','Structured','Draped','A-line','Wrap','Bodycon','Pleated','Cropped','High-waisted','Low-rise','Belted','Layered','Asymmetrical','Minimalist','Classic','Vintage','Streetwear','Athletic','Workwear / utilitarian','Formal','Business casual','Bohemian','Gothic']) assert.ok(Details.styles.some(item=>item.label===name),name);
  assert.ok(labels('style','f').includes('A-line'));
  assert.ok(!labels('style','m').includes('A-line'));
  assert.ok(labels('style','m').includes('Straight-cut'));
  assert.ok(Details.search(Details.bras,'push').some(item=>item.label==='Push-up'));
  assert.ok(Details.search(Details.fabrics,'viscose').some(item=>item.label==='Rayon / viscose'));
});

test('manual picks lock, appear in summary and copy text, survive save, and reset cleanly',()=>{
  let s=P.roll(P.initial(),null,()=>0.3).state;
  s.settings.presentation='f';
  s=P.setPick(s,'bra','bra-pushup').state;
  s=P.setPick(s,'underwear','uw-w-hipster').state;
  s=P.setPick(s,'baseLayer','base-w-camisole').state;
  s=P.setPick(s,'fabric','fab-silk').state;
  s=P.setPick(s,'style','sty-wrap').state;
  assert.equal(s.pickLocks.bra,true);
  assert.equal(D.items.find(item=>item.id===s.results.undergarmentTop.id).name,'Push-up bra');
  assert.equal(D.items.find(item=>item.id===s.results.undergarmentBottom.id).name,'Hipster panties');
  assert.match(P.summaryText(s),/Bra: Push-up/);
  const text=P.copyText(s);
  for(const line of ['Bra: Push-up','Underwear: Hipster','Base layer: Camisole','Fabric: Silk','Style: Wrap']) assert.ok(text.includes(line),line);
  const kept=JSON.parse(JSON.stringify(s.picks));
  s=P.roll(s,null,()=>0.8).state;
  assert.deepEqual(s.picks,kept);
  const saved=P.restore(JSON.stringify(s));
  assert.deepEqual(saved.picks,s.picks);
  assert.equal(saved.pickLocks.fabric,true);
  s=P.resetPicks(s);
  assert.equal(P.summaryText(s),'No details selected.');
  assert.ok(!P.copyText(s).includes('Fabric:'));
  s.settings.omitEmpty=false;
  assert.ok(P.copyText(s).includes('Fabric: None'));
});

test('randomize details respects gender, locks, and male bra omission',()=>{
  let s=P.initial();s.settings.presentation='m';
  P.randomizePicks(s,()=>0.2,false);
  assert.equal(s.picks.bra,null);
  assert.ok(Details.options('underwear','m').some(item=>item.id===s.picks.underwear));
  assert.ok(Details.options('baseLayer','m').some(item=>item.id===s.picks.baseLayer));
  s=P.setPick(s,'fabric','fab-wool').state;
  const fabric=s.picks.fabric;
  P.randomizePicks(s,()=>0.9,true);
  assert.equal(s.picks.fabric,fabric);
  s.settings.presentation='f';P.syncPresentation(s);
  assert.equal(s.picks.underwear,null);
  s.settings.presentation='f';s=P.roll(s,null,()=>0.2).state;
  s=P.setPick(s,'bra','bra-pushup').state;
  s.settings.presentation='m';P.syncPresentation(s,()=>0.4);
  assert.equal(s.picks.bra,null);
  const maleTop=D.items.find(item=>item.id===s.results.undergarmentTop.id);
  assert.ok(!maleTop||maleTop.presentations.includes('m')||maleTop.presentations.includes('shared')||s.results.undergarmentTop.empty);
  assert.notEqual(maleTop?.name,'Push-up bra');
  s.settings.presentation='f';
  P.randomizePicks(s,()=>0.1,false);
  assert.ok(Details.bras.some(item=>item.id===s.picks.bra));
});

test('garment picking applies a matching item and keeps covered-slot rules',()=>{
  let s=P.roll(P.initial(),null,()=>0.3).state;
  s.settings.structure='separates';s.settings.presentation='f';s.settings.condition=false;
  s=P.roll(s,null,()=>0.3).state;
  const top=P.pool('top',s.settings).find(item=>item.name==='Wrap top')||P.pool('top',s.settings)[0];
  let outcome=P.selectItem(s,'top',top.id,()=>0.2);
  assert.equal(outcome.error,'');assert.equal(outcome.state.results.top.id,top.id);
  s=outcome.state;s.locks.top=true;
  assert.ok(P.selectItem(s,'top',top.id).error);
  const teddy=D.items.find(item=>item.name==='Bodysuit / teddy');
  s.locks.top=false;s.settings.presentation='f';
  outcome=P.selectItem(s,'undergarmentTop',teddy.id,()=>0.2);
  assert.equal(outcome.error,'');assert.equal(outcome.state.results.undergarmentBottom.covered,true);
  assert.ok(P.copyText(outcome.state).includes('Bodysuit / teddy'));
});

test('canonical foundation names remain unique and rollable',()=>{
  for(const name of ['Push-up bra','Bandeau bra','Halter bra','Posture bra','G-string underwear','Bikini briefs','Compression undershirt','Women\'s tank undershirt']) {
    const item=D.items.find(entry=>entry.name===name);assert.ok(item,name);
  }
  const female=P.pool('undergarmentTop',{...P.initial().settings,presentation:'f',mode:'wildcard'});
  assert.ok(female.some(item=>item.name==='Push-up bra'));
  const male=P.pool('undergarmentBottom',{...P.initial().settings,presentation:'m',mode:'wildcard'});
  assert.ok(male.some(item=>item.name==='Bikini briefs'));
  assert.ok(!male.some(item=>item.name==='Push-up bra'));
});

console.log(`${checks} draft-detail checks passed.`);
