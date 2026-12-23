/* Draft-detail catalogs for undergarments, fabrics, and styles.
   Presentation tags match the wardrobe: m, f, n, or shared. */
(function (root) {
  const option = (id, label, group, presentations = 'shared', aliases = '', item = '') =>
    ({id, label, group, presentations: presentations.split(' '), aliases, item});

  const bras = [
    option('bra-tshirt', 'T-shirt', 'bras', 'f n', 'tshirt tee', 'T-shirt bra'),
    option('bra-balconette', 'Balconette', 'bras', 'f n', '', 'Balconette bra'),
    option('bra-demi', 'Demi / half-cup', 'bras', 'f n', 'demi half cup half-cup', 'Demi / half-cup bra'),
    option('bra-plunge', 'Plunge', 'bras', 'f n', '', 'Plunge-cut bra'),
    option('bra-pushup', 'Push-up', 'bras', 'f n', 'push up pushup', 'Push-up bra'),
    option('bra-bralette', 'Bralette', 'bras', 'f n', '', 'Classic bralette'),
    option('bra-fullcoverage', 'Full-coverage', 'bras', 'f n', 'full coverage', 'Full-coverage bra'),
    option('bra-wireless', 'Wireless / soft-cup', 'bras', 'f n', 'wireless soft cup', 'Wireless / soft-cup bra'),
    option('bra-underwire', 'Underwire', 'bras', 'f n', 'underwired', 'Underwire bra'),
    option('bra-unlined', 'Unlined / sheer lace', 'bras', 'f n', 'unlined sheer lace', 'Unlined / sheer lace bra'),
    option('bra-contour', 'Contour / molded-cup', 'bras', 'f n', 'contour molded cup', 'Contour / molded-cup bra'),
    option('bra-frontclosure', 'Front-closure', 'bras', 'f n', 'front closure clasp', 'Front-closure bra'),
    option('bra-racerback', 'Racerback', 'bras', 'f n', '', 'Racerback bra'),
    option('bra-convertible', 'Convertible / multiway', 'bras', 'f n', 'convertible multiway', 'Convertible / multiway bra'),
    option('bra-strapless', 'Strapless', 'bras', 'f n', '', 'Strapless bra'),
    option('bra-longline', 'Longline', 'bras', 'f n', '', 'Longline bra'),
    option('bra-bandeau', 'Bandeau', 'bras', 'f n', '', 'Bandeau bra'),
    option('bra-bustier', 'Bustier', 'bras', 'f n', '', 'Bustier'),
    option('bra-corset', 'Corset / basque', 'bras', 'f n', 'corset basque', 'Corset / basque'),
    option('bra-minimizer', 'Minimizer', 'bras', 'f n', '', 'Minimizer bra'),
    option('bra-sports', 'Sports', 'bras', 'f n', '', 'Everyday sports bra'),
    option('bra-nursing', 'Nursing / maternity', 'bras', 'f n', 'nursing maternity', 'Nursing / maternity bra'),
    option('bra-adhesive', 'Adhesive', 'bras', 'f n', '', 'Adhesive bra'),
    option('bra-backless', 'Backless', 'bras', 'f n', '', 'Backless bra'),
    option('bra-halter', 'Halter', 'bras', 'f n', '', 'Halter bra'),
    option('bra-triangle', 'Triangle', 'bras', 'f n', '', 'Triangle bra'),
    option('bra-shelf', 'Shelf / cupless', 'bras', 'f n', 'shelf cupless', 'Shelf / cupless bra'),
    option('bra-peekaboo', 'Peekaboo / cutout', 'bras', 'f n', 'peekaboo cutout', 'Peekaboo / cutout bra'),
    option('bra-bullet', 'Vintage bullet / cone', 'bras', 'f n', 'vintage bullet cone', 'Vintage bullet / cone bra'),
    option('bra-bodysuit', 'Bodysuit / teddy', 'bras', 'f n', 'bodysuit teddy', 'Bodysuit / teddy'),
    option('bra-sleep', 'Sleep / leisure', 'bras', 'f n', 'sleep leisure', 'Sleep / leisure bra'),
    option('bra-posture', 'Posture', 'bras', 'f n', '', 'Posture bra')
  ];

  const underwear = [
    option('uw-w-briefs', 'Briefs', 'womens-underwear', 'f n', '', 'Full-coverage underwear briefs'),
    option('uw-w-bikini', 'Bikini', 'womens-underwear', 'f n', '', 'Low-rise bikini panties'),
    option('uw-w-hipster', 'Hipster', 'womens-underwear', 'f n', '', 'Hipster panties'),
    option('uw-w-boyshorts', 'Boyshorts', 'womens-underwear', 'f n', '', 'Boyshort panties'),
    option('uw-w-cheeky', 'Cheeky', 'womens-underwear', 'f n', '', 'Cheeky-cut panties'),
    option('uw-w-thong', 'Thong', 'womens-underwear', 'f n', '', 'Thong underwear'),
    option('uw-w-gstring', 'G-string', 'womens-underwear', 'f n', 'g string gstring', 'G-string underwear'),
    option('uw-w-highwaisted', 'High-waisted', 'womens-underwear', 'f n', 'high waisted', 'High-waisted underwear briefs'),
    option('uw-w-french', 'French cut / high-leg', 'womens-underwear', 'f n', 'french cut high leg', 'French-cut underwear briefs'),
    option('uw-w-seamless', 'Seamless', 'womens-underwear', 'f n', '', 'Seamless underwear briefs'),
    option('uw-w-brazilian', 'Brazilian', 'womens-underwear', 'f n', '', 'Brazilian-cut panties'),
    option('uw-w-tanga', 'Tanga', 'womens-underwear', 'f n', '', 'Tanga panties'),
    option('uw-w-tap', 'Tap pants', 'womens-underwear', 'f n', '', 'Tap pants underwear'),
    option('uw-w-control', 'Control briefs', 'womens-underwear', 'f n', '', 'High-waisted control briefs'),
    option('uw-m-briefs', 'Briefs', 'mens-underwear', 'm n', '', 'Classic fly-front briefs'),
    option('uw-m-boxers', 'Boxers', 'mens-underwear', 'm n', '', 'Button-fly woven boxers'),
    option('uw-m-boxerbriefs', 'Boxer briefs', 'mens-underwear', 'm n', '', 'Mid-thigh boxer briefs'),
    option('uw-m-trunks', 'Trunks', 'mens-underwear', 'm n', '', 'Square-cut underwear trunks'),
    option('uw-m-jockstrap', 'Jockstrap', 'mens-underwear', 'm n', '', 'Athletic jockstrap'),
    option('uw-m-bikini', 'Bikini briefs', 'mens-underwear', 'm n', '', 'Bikini briefs'),
    option('uw-m-thong', 'Thong', 'mens-underwear', 'm n', '', 'Men\'s thong underwear'),
    option('uw-m-compression', 'Compression shorts', 'mens-underwear', 'm n', '', 'Compression undershorts'),
    option('uw-m-longjohns', 'Long johns / thermals', 'mens-underwear', 'm n', 'long johns thermals', 'Full-length thermal long johns')
  ];

  const baseLayers = [
    option('base-w-camisole', 'Camisole', 'womens-base', 'f n', '', 'Shelf-bra layering camisole'),
    option('base-w-chemise', 'Chemise', 'womens-base', 'f n', '', 'Chemise underlayer'),
    option('base-w-slip', 'Slip', 'womens-base', 'f n', '', 'Full slip underdress'),
    option('base-w-halfslip', 'Half-slip', 'womens-base', 'f n', 'half slip', 'Half slip underskirt'),
    option('base-w-tank', 'Tank undershirt', 'womens-base', 'f n', '', 'Women\'s tank undershirt'),
    option('base-w-thermal', 'Thermal base layer', 'womens-base', 'f n', '', 'Women\'s thermal base layer'),
    option('base-m-crew', 'Crew-neck undershirt', 'mens-base', 'm n', 'crew neck', 'Crew-neck undershirt'),
    option('base-m-vneck', 'V-neck undershirt', 'mens-base', 'm n', 'v neck vneck', 'V-neck undershirt'),
    option('base-m-ashirt', 'Ribbed tank / A-shirt', 'mens-base', 'm n', 'ribbed tank a-shirt a shirt', 'Ribbed tank A-shirt'),
    option('base-m-sleeveless', 'Sleeveless undershirt', 'mens-base', 'm n', '', 'Sleeveless ribbed undershirt'),
    option('base-m-compression', 'Compression undershirt', 'mens-base', 'm n', '', 'Compression undershirt'),
    option('base-m-thermal', 'Thermal undershirt', 'mens-base', 'm n', '', 'Long-sleeved thermal undershirt')
  ];

  const fabrics = [
    option('fab-cotton', 'Cotton', 'natural'),
    option('fab-silk', 'Silk', 'natural'),
    option('fab-linen', 'Linen', 'natural'),
    option('fab-wool', 'Wool', 'natural'),
    option('fab-cashmere', 'Cashmere', 'natural'),
    option('fab-leather', 'Leather', 'natural'),
    option('fab-suede', 'Suede', 'natural'),
    option('fab-shearling', 'Shearling', 'natural'),
    option('fab-satin', 'Satin', 'luxe'),
    option('fab-lace', 'Lace', 'luxe'),
    option('fab-velvet', 'Velvet', 'luxe'),
    option('fab-chiffon', 'Chiffon', 'luxe'),
    option('fab-organza', 'Organza', 'luxe'),
    option('fab-tulle', 'Tulle', 'luxe'),
    option('fab-brocade', 'Brocade', 'luxe'),
    option('fab-denim', 'Denim', 'everyday'),
    option('fab-corduroy', 'Corduroy', 'everyday'),
    option('fab-jersey', 'Jersey', 'everyday'),
    option('fab-flannel', 'Flannel', 'everyday'),
    option('fab-tweed', 'Tweed', 'everyday'),
    option('fab-chambray', 'Chambray', 'everyday'),
    option('fab-canvas', 'Canvas', 'everyday'),
    option('fab-twill', 'Twill', 'everyday'),
    option('fab-poplin', 'Poplin', 'everyday'),
    option('fab-ribbed', 'Ribbed knit', 'everyday', 'shared', 'ribbed knit'),
    option('fab-mesh', 'Mesh', 'performance'),
    option('fab-nylon', 'Nylon', 'performance'),
    option('fab-spandex', 'Spandex', 'performance'),
    option('fab-fleece', 'Fleece', 'performance'),
    option('fab-microfiber', 'Microfiber', 'performance'),
    option('fab-modal', 'Modal', 'performance'),
    option('fab-rayon', 'Rayon / viscose', 'performance', 'shared', 'rayon viscose'),
    option('fab-polyester', 'Polyester', 'performance'),
    option('fab-neoprene', 'Neoprene', 'performance')
  ];

  const styles = [
    option('sty-tailored', 'Tailored', 'fit'),
    option('sty-fitted', 'Fitted', 'fit'),
    option('sty-slim', 'Slim', 'fit'),
    option('sty-relaxed', 'Relaxed', 'fit'),
    option('sty-oversized', 'Oversized', 'fit'),
    option('sty-boxy', 'Boxy', 'fit'),
    option('sty-structured', 'Structured', 'fit'),
    option('sty-draped', 'Draped', 'fit'),
    option('sty-aline', 'A-line', 'shape', 'f n', 'a line aline'),
    option('sty-wrap', 'Wrap', 'shape', 'f n'),
    option('sty-bodycon', 'Bodycon', 'shape', 'f n'),
    option('sty-pleated', 'Pleated', 'shape'),
    option('sty-cropped', 'Cropped', 'shape'),
    option('sty-highwaisted', 'High-waisted', 'shape', 'shared', 'high waisted'),
    option('sty-lowrise', 'Low-rise', 'shape', 'shared', 'low rise'),
    option('sty-belted', 'Belted', 'shape'),
    option('sty-layered', 'Layered', 'shape'),
    option('sty-asym', 'Asymmetrical', 'shape'),
    option('sty-straight', 'Straight-cut', 'shape', 'm n', 'straight cut'),
    option('sty-minimalist', 'Minimalist', 'aesthetic'),
    option('sty-classic', 'Classic', 'aesthetic'),
    option('sty-vintage', 'Vintage', 'aesthetic'),
    option('sty-streetwear', 'Streetwear', 'aesthetic'),
    option('sty-athletic', 'Athletic', 'aesthetic'),
    option('sty-workwear', 'Workwear / utilitarian', 'aesthetic', 'shared', 'workwear utilitarian'),
    option('sty-formal', 'Formal', 'aesthetic'),
    option('sty-business', 'Business casual', 'aesthetic'),
    option('sty-bohemian', 'Bohemian', 'aesthetic'),
    option('sty-gothic', 'Gothic', 'aesthetic')
  ];

  const groups = {
    bras: 'Bra types',
    'womens-underwear': "Women's underwear",
    'mens-underwear': "Men's underwear",
    'womens-base': "Women's undershirts / base layers",
    'mens-base': "Men's undershirts / base layers",
    natural: 'Natural',
    luxe: 'Dress fabrics',
    everyday: 'Everyday',
    performance: 'Stretch and performance',
    fit: 'Fit',
    shape: 'Silhouette',
    aesthetic: 'Aesthetic'
  };

  const kinds = {
    bra: bras,
    underwear,
    baseLayer: baseLayers,
    fabric: fabrics,
    style: styles
  };

  const pickSlots = [
    ['bra', 'Bra'],
    ['underwear', 'Underwear'],
    ['baseLayer', 'Base layer'],
    ['fabric', 'Fabric'],
    ['style', 'Style']
  ];

  function matches(item, presentation) {
    return presentation === 'any' || item.presentations.includes('shared') || item.presentations.includes(presentation);
  }
  function options(kind, presentation = 'any') {
    return (kinds[kind] || []).filter(item => matches(item, presentation));
  }
  function find(id) {
    for (const list of Object.values(kinds)) {
      const item = list.find(entry => entry.id === id);
      if (item) return item;
    }
    return null;
  }
  function search(list, query) {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return list;
    return list.filter(item => (item.label + ' ' + item.aliases + ' ' + item.group).toLowerCase().includes(q));
  }

  const api = {bras, underwear, baseLayers, fabrics, styles, groups, kinds, pickSlots, options, find, search, matches};
  root.DetailData = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
