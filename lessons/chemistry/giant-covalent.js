/* Lesson: Giant covalent structures, diamond, graphite, graphene and fullerenes (AQA GCSE Chemistry 8462, 4.2.2.6, 4.2.3.1 to 4.2.3.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  // a graphite layer seen at an angle: a strip of hexagons, squashed vertically
  var sheet = function (x0, y0) {
    var s = 0.62, k = 0.36, out = [];
    for (var row = 0; row < 2; row++) for (var i = 0; i < 4; i++) {
      var cx = x0 + i * Math.sqrt(3) * s + row * Math.sqrt(3) * s / 2, cy = y0 + row * 1.5 * s * k, pts = [];
      for (var v = 0; v < 6; v++) { var a = (30 + 60 * v) * Math.PI / 180; pts.push([cx + s * Math.cos(a), cy + s * Math.sin(a) * k]); }
      pts.push(pts[0]);
      out.push({ t: 'poly', pts: pts, open: true, color: B, w: 1.6 });
      pts.slice(0, 6).forEach(function (p) { out.push({ t: 'dot', at: p, color: B, r: 2.6 }); });
    }
    return out;
  };
  var graphite = [].concat(sheet(0.9, 1.0), sheet(0.9, 2.65), sheet(0.9, 4.3),
    [{ t: 'seg', a: [3.2, 1.5], b: [3.2, 2.45], color: G, w: 1.6, dash: true }, { t: 'seg', a: [3.2, 3.15], b: [3.2, 4.1], color: G, w: 1.6, dash: true },
     { t: 'text', at: [6.75, 3.3], text: 'weak forces', color: G, small: true }, { t: 'text', at: [6.75, 2.95], text: 'between layers', color: G, small: true },
     { t: 'text', at: [3.4, 0.25], text: 'graphite: layers of hexagons', color: 'ink', small: true }]);
  // diamond: every carbon bonded to four others
  var c = [10.6, 2.9], nb = [[10.6, 4.5], [9.1, 2.2], [12.1, 2.2], [10.9, 1.5]];
  var diamond = [];
  nb.forEach(function (p) {
    diamond.push({ t: 'seg', a: c, b: p, color: B, w: 2 });
    [[0.5, 0.45], [-0.55, 0.3], [0.15, -0.6]].forEach(function (o) { diamond.push({ t: 'seg', a: p, b: [p[0] + o[0] * 0.9, p[1] + o[1] * 0.9], color: M, w: 1.4 }); });
  });
  nb.concat([c]).forEach(function (p) { diamond.push({ t: 'dot', at: p, color: B, r: 4.2 }); });
  diamond.push({ t: 'text', at: [10.6, 0.25], text: 'diamond: each carbon bonded to 4', color: 'ink', small: true });

  var LESSON = {
    id: 'giant-covalent',
    subject: 'chemistry',
    title: 'Giant covalent structures: diamond, graphite, graphene and fullerenes',
    spec: ['4.2.2.6', '4.2.3.1', '4.2.3.2', '4.2.3.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['A covalent bond is a shared pair of electrons, and it is <b>strong</b>',
        'Carbon has 4 outer electrons, so it can form up to 4 covalent bonds',
        'Simple molecules melt easily because only weak forces <b>between</b> molecules are overcome',
        'To conduct electricity, charged particles must be free to move'] },

      { id: 'b-h', type: 'h', text: 'Giant covalent structures' },
      { id: 'b-1', type: 'p', lines: ['Some substances have no separate molecules: <b>every</b> atom is joined to its neighbours by covalent bonds, in a huge network',
        '>examples: diamond and graphite (carbon), silicon dioxide (silica, sand)',
        'To melt them, <b>strong covalent bonds must be broken</b>, and there are very many of them',
        '>so they have <b>very high melting and boiling points</b>',
        'Compare: in simple molecules the covalent bonds are not broken on melting'] },
      { id: 'b-fig', type: 'fig', geo: { w: 560, h: 240, view: [0, 13, 0, 5.4], items: graphite.concat(diamond) },
        alt: 'Left: three graphite layers drawn at an angle, each a sheet of hexagons of carbon atoms, with dashed lines between the layers labelled weak forces between layers. Right: diamond, a carbon atom bonded to four other carbon atoms, each bonded on to more.' },

      { id: 'c-h', type: 'h', text: 'Diamond' },
      { id: 'c-1', type: 'p', lines: ['Each carbon atom forms <b>four</b> covalent bonds to other carbon atoms',
        '>very <b>hard</b>: a rigid network of strong bonds in all directions (used in cutting tools)',
        '>very high melting point: many strong covalent bonds to break',
        '>does <b>not conduct</b> electricity: all four outer electrons are in bonds, so there are no free electrons'] },

      { id: 'd-h', type: 'h', text: 'Graphite' },
      { id: 'd-1', type: 'p', lines: ['Each carbon atom forms <b>three</b> covalent bonds, making <b>layers of hexagonal rings</b>',
        '>no covalent bonds between the layers, only weak forces',
        '>>so the layers <b>slide over each other</b>: graphite is soft and slippery (pencils, lubricants)',
        'Each carbon has one outer electron not in a bond: it is <b>delocalised</b>, free to move along the layer',
        '>so graphite <b>conducts electricity and heat</b>, like a metal (electrodes)',
        'Very high melting point: the covalent bonds within the layers must still be broken'] },

      { id: 'e-h', type: 'h', text: 'Graphene and fullerenes' },
      { id: 'e-1', type: 'p', lines: ['<b>Graphene</b>: a single layer of graphite, one atom thick',
        '>very strong, and conducts electricity (delocalised electrons); useful in electronics and composites',
        '<b>Fullerenes</b>: molecules of carbon atoms with hollow shapes, based on rings of 6 (sometimes 5 or 7) carbon atoms',
        '>the first discovered was <b>Buckminsterfullerene, C₆₀</b>, a hollow sphere',
        '>uses: delivering drugs into the body (molecules carried inside), lubricants, catalysts (large surface area)',
        '<b>Carbon nanotubes</b>: cylindrical fullerenes with a very high length to diameter ratio',
        '>high tensile strength and good conductors; used in nanotechnology, electronics and to reinforce materials'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Giant covalent: very high melting points because many strong covalent bonds must be broken',
        'Diamond: 4 bonds, hard, does not conduct. Graphite: 3 bonds, layers slide, delocalised electrons so conducts'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Graphite conducts because of <b>delocalised electrons</b>, one from each carbon atom; never say ions',
        'Graphite is soft because there are <b>no covalent bonds between layers</b> (weak forces), not because its bonds are weak',
        'Compare structures: say what each atom is bonded to, then link to the property'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Explain why diamond is very hard and has a very high melting point.', scheme: 'B1 giant covalent structure / each carbon bonded to four others. B1 strong covalent bonds. B1 many bonds must be broken / a lot of energy needed; rigid network.' },
      { id: 'q2', marks: 2, tex: 'Explain why diamond does not conduct electricity.', scheme: 'B1 all four outer electrons of each carbon are used in bonding. B1 so there are no delocalised / free electrons (or ions) to carry charge.' },
      { id: 'q3', marks: 3, tex: 'Explain why graphite conducts electricity.', scheme: 'B1 each carbon atom forms only three covalent bonds. B1 so one electron per atom is delocalised. B1 delocalised electrons can move through the structure / along the layers and carry charge.' },
      { id: 'q4', marks: 2, tex: 'Explain why graphite is soft and slippery.', scheme: 'B1 layers of carbon atoms (hexagonal rings). B1 no covalent bonds / only weak forces between layers, so layers slide over each other.' },
      { id: 'q5', marks: 2, tex: 'Silicon dioxide melts at 1710 °C. Explain this in terms of structure and bonding.', scheme: 'B1 giant covalent structure. B1 many strong covalent bonds must be broken, needing a lot of energy.' },
      { id: 'q6', marks: 2, tex: 'Give two properties of graphene and one use.', scheme: 'B1 two properties: very strong; conducts electricity; one atom thick / transparent / light. B1 use: electronics / composites / touchscreens.' },
      { id: 'q7', marks: 2, tex: 'Give two uses of fullerenes or carbon nanotubes, linked to a property.', scheme: 'B1 each, any two: drug delivery (hollow cage); lubricants (spherical molecules roll); catalysts (large surface area); reinforcing materials, e.g. tennis rackets (high tensile strength); electronics (conduct electricity).' },
      { id: 'q8', marks: 6, tex: 'Compare diamond and graphite. Explain their hardness, melting points and electrical conductivity in terms of structure and bonding.', scheme: 'Levels marking. Indicative content: both are giant covalent structures of carbon atoms; both have very high melting points because many strong covalent bonds must be broken; diamond: each carbon forms four bonds, rigid, very hard; no delocalised electrons so does not conduct; graphite: each carbon forms three bonds in layers of hexagonal rings; no covalent bonds between layers, so weak forces and the layers slide, making it soft; one delocalised electron per atom, so it conducts. Level 3 (5–6): all three properties compared and explained for both substances. Level 2 (3–4): some properties linked to structure for both. Level 1 (1–2): simple statements about structure or properties.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
