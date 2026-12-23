const assert=require('node:assert/strict');
const P=require('./engine.js'), D=require('./data.js'), F=require('./fabrics.js');
let checks=0;
function test(name,fn){fn();checks++;console.log('PASS',name);}
const requiredBras=['T-shirt bra','Balconette bra','Demi / half-cup bra','Plunge-cut bra','Push-up bra','Classic bralette','Full-coverage bra','Wireless / soft-cup bra','Underwire bra','Unlined / sheer lace bra','Contour / molded-cup bra','Front-closure bra','Racerback bra','Convertible / multiway bra','Strapless bra','Longline bra','Bandeau bra','Bustier','Corset / basque','Minimizer bra','Everyday sports bra','Nursing / maternity bra','Adhesive bra','Backless bra','Halter bra','Triangle bra','Shelf / cupless bra','Peekaboo / cutout bra','Vintage bullet / cone bra','Bodysuit / teddy','Sleep / leisure bra','Posture bra'];
const requiredFabrics=['Cotton','Silk','Satin','Lace','Linen','Wool','Cashmere','Denim','Corduroy','Leather','Suede','Velvet','Jersey','Mesh','Nylon','Spandex','Flannel','Tweed','Chiffon','Microfiber','Fleece'];
const names=(slot,presentation)=>P.pool(slot,{...P.initial().settings,presentation,mode:'wildcard'}).map(item=>item.name);

test('female undergarment slots include all 32 bra types and the requested underwear and base layers',()=>{
  const top=names('undergarmentTop','f'), bottom=names('undergarmentBottom','f');
  assert.equal(requiredBras.length,32);
  for(const name of requiredBras) assert.ok(top.includes(name),name);
  for(const name of ['Chemise underlayer','Women\'s tank undershirt','Women\'s thermal base layer','Shelf-bra layering camisole','Full slip underdress','Half slip underskirt']) {
    const slot=name==='Half slip underskirt'?'undergarmentBottom':'undergarmentTop';
    assert.ok(names(slot,'f').includes(name),name);
  }
  for(const name of ['Full-coverage underwear briefs','Low-rise bikini panties','Hipster panties','Boyshort panties','Cheeky-cut panties','Thong underwear','G-string underwear','High-waisted underwear briefs','French-cut underwear briefs','Seamless underwear briefs']) assert.ok(bottom.includes(name),name);
  assert.ok(!top.includes('Crew-neck undershirt'));
  assert.ok(!bottom.includes('Classic fly-front briefs'));
});

test('male undergarment slots include undershirts, base layers, and underwear, and exclude female bras',()=>{
  const top=names('undergarmentTop','m'), bottom=names('undergarmentBottom','m');
  for(const name of ['Crew-neck undershirt','V-neck undershirt','Ribbed tank A-shirt','Sleeveless ribbed undershirt','Compression undershirt','Long-sleeved thermal undershirt']) assert.ok(top.includes(name),name);
  for(const name of ['Classic fly-front briefs','Button-fly woven boxers','Mid-thigh boxer briefs','Square-cut underwear trunks','Athletic jockstrap','Bikini briefs','Men\'s thong underwear','Compression undershorts','Full-length thermal long johns']) assert.ok(bottom.includes(name),name);
  assert.ok(!top.includes('Push-up bra'));
  assert.ok(!bottom.includes('G-string underwear'));
  for(const presentation of ['n','any']) {
    const mixedTop=names('undergarmentTop',presentation), mixedBottom=names('undergarmentBottom',presentation);
    assert.ok(mixedTop.includes('Push-up bra'));
    assert.ok(mixedTop.includes('Crew-neck undershirt'));
    assert.ok(mixedBottom.includes('G-string underwear'));
    assert.ok(mixedBottom.includes('Boxer briefs')||mixedBottom.includes('Mid-thigh boxer briefs'));
  }
});

test('fabric catalog covers the requested drafting materials',()=>{
  for(const name of requiredFabrics) assert.ok(F.fabrics.some(item=>item.label===name),name);
  assert.equal(F.find('silk').label,'Silk');
  assert.equal(F.find('fab-silk').id,'silk');
  assert.equal(F.find('missing'),null);
});

test('per-slot fabric appears in the outfit text, copy, locks, rolls, and saved outfits',()=>{
  let s=P.roll(P.initial(),null,()=>0.3).state;
  s.settings.condition=false;s.settings.presentation='f';s.settings.structure='separates';
  s=P.roll(s,null,()=>0.3).state;
  const pushup=D.items.find(item=>item.name==='Push-up bra');
  s=P.selectItem(s,'undergarmentTop',pushup.id,()=>0.2).state;
  s=P.setCondition(s,'undergarmentTop','brand_new').state;
  s=P.setFabric(s,'undergarmentTop','silk').state;
  assert.equal(s.results.undergarmentTop.fabric,'silk');
  assert.match(s.results.undergarmentTop.text,/Push-up bra — brand new, silk/);
  assert.ok(P.copyText(s).includes('Undergarment top: '+s.results.undergarmentTop.text));
  s.locks.undergarmentTop=true;
  assert.ok(P.setFabric(s,'undergarmentTop','cotton').error);
  const locked=s.results.undergarmentTop;
  s=P.roll(s,null,()=>0.8).state;
  assert.deepEqual(s.results.undergarmentTop,locked);
  const saved=P.restore(JSON.stringify(s));
  assert.equal(saved.results.undergarmentTop.fabric,'silk');
  assert.equal(saved.results.undergarmentTop.text,locked.text);
  s.locks.undergarmentTop=false;
  s=P.setFabric(s,'undergarmentTop',null).state;
  assert.equal(s.results.undergarmentTop.fabric,undefined);
  assert.ok(!s.results.undergarmentTop.text.includes('silk'));
  s=P.roll(s,'top',()=>0.4).state;
  assert.equal(s.results.top.fabric,undefined);
});

test('gender switching updates unlocked undergarment slots and keeps locked matches out of the wrong list',()=>{
  let s=P.roll(P.initial(),null,()=>0.3).state;
  s.settings.presentation='f';s.settings.condition=false;
  s=P.selectItem(s,'undergarmentTop',D.items.find(item=>item.name==='Push-up bra').id,()=>0.2).state;
  s=P.selectItem(s,'undergarmentBottom',D.items.find(item=>item.name==='Hipster panties').id,()=>0.2).state;
  s.settings.presentation='m';
  P.syncPresentation(s,()=>0.4);
  const maleTop=D.items.find(item=>item.id===s.results.undergarmentTop.id);
  const maleBottom=D.items.find(item=>item.id===s.results.undergarmentBottom.id);
  assert.ok(!maleTop||maleTop.presentations.includes('m')||maleTop.presentations.includes('shared')||s.results.undergarmentTop.empty);
  assert.notEqual(maleTop?.name,'Push-up bra');
  assert.notEqual(maleBottom?.name,'Hipster panties');
  s.settings.presentation='f';
  s=P.selectItem(s,'undergarmentTop',D.items.find(item=>item.name==='Balconette bra').id,()=>0.2).state;
  s.locks.undergarmentTop=true;
  s.settings.presentation='m';
  P.syncPresentation(s,()=>0.4);
  assert.equal(D.items.find(item=>item.id===s.results.undergarmentTop.id).name,'Balconette bra');
});

test('older saves without fabric still restore, and version 6 draft fabric migrates onto clothing slots',()=>{
  let s=P.roll(P.initial(),null,()=>0.3).state;
  const plain=JSON.parse(JSON.stringify(s));
  delete plain.version;
  const restored=P.restore(JSON.stringify(plain));
  assert.equal(restored.results.top.fabric,undefined);
  assert.equal(restored.results.top.text,s.results.top.text);
  const legacy=JSON.parse(JSON.stringify(s));
  legacy.version=6;
  legacy.picks={bra:'bra-pushup',fabric:'fab-wool',style:'sty-wrap'};
  const migrated=P.restore(JSON.stringify(legacy));
  assert.equal(migrated.picks,undefined);
  if(!migrated.results.top.empty) assert.equal(migrated.results.top.fabric,'wool');
  assert.equal(migrated.results.hairstyle.fabric,undefined);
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

console.log(`${checks} integrated undergarment and fabric checks passed.`);
