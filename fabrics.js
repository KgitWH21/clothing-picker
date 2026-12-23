/* Per-slot fabric choices for wardrobe items. */
(function (root) {
  const fabric = (id, label, aliases = '') => ({id, label, aliases});
  const fabrics = [
    fabric('cotton', 'Cotton'),
    fabric('silk', 'Silk'),
    fabric('satin', 'Satin'),
    fabric('lace', 'Lace'),
    fabric('linen', 'Linen'),
    fabric('wool', 'Wool'),
    fabric('cashmere', 'Cashmere'),
    fabric('denim', 'Denim'),
    fabric('corduroy', 'Corduroy'),
    fabric('leather', 'Leather'),
    fabric('suede', 'Suede'),
    fabric('velvet', 'Velvet'),
    fabric('jersey', 'Jersey'),
    fabric('mesh', 'Mesh'),
    fabric('nylon', 'Nylon'),
    fabric('spandex', 'Spandex'),
    fabric('flannel', 'Flannel'),
    fabric('tweed', 'Tweed'),
    fabric('chiffon', 'Chiffon'),
    fabric('microfiber', 'Microfiber'),
    fabric('fleece', 'Fleece'),
    fabric('organza', 'Organza'),
    fabric('tulle', 'Tulle'),
    fabric('chambray', 'Chambray'),
    fabric('canvas', 'Canvas'),
    fabric('twill', 'Twill'),
    fabric('poplin', 'Poplin'),
    fabric('ribbed-knit', 'Ribbed knit', 'ribbed'),
    fabric('modal', 'Modal'),
    fabric('rayon', 'Rayon / viscose', 'rayon viscose'),
    fabric('polyester', 'Polyester'),
    fabric('shearling', 'Shearling'),
    fabric('brocade', 'Brocade'),
    fabric('neoprene', 'Neoprene')
  ];
  const aliases = {
    'fab-cotton':'cotton','fab-silk':'silk','fab-satin':'satin','fab-lace':'lace','fab-linen':'linen',
    'fab-wool':'wool','fab-cashmere':'cashmere','fab-denim':'denim','fab-corduroy':'corduroy',
    'fab-leather':'leather','fab-suede':'suede','fab-velvet':'velvet','fab-jersey':'jersey',
    'fab-mesh':'mesh','fab-nylon':'nylon','fab-spandex':'spandex','fab-flannel':'flannel',
    'fab-tweed':'tweed','fab-chiffon':'chiffon','fab-microfiber':'microfiber','fab-fleece':'fleece',
    'fab-organza':'organza','fab-tulle':'tulle','fab-chambray':'chambray','fab-canvas':'canvas',
    'fab-twill':'twill','fab-poplin':'poplin','fab-ribbed':'ribbed-knit','fab-modal':'modal',
    'fab-rayon':'rayon','fab-polyester':'polyester','fab-shearling':'shearling','fab-brocade':'brocade',
    'fab-neoprene':'neoprene'
  };
  function find(id) {
    if (!id) return null;
    const key = aliases[id] || id;
    return fabrics.find(item => item.id === key) || null;
  }
  const api = {fabrics, find, aliases};
  root.FabricData = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
