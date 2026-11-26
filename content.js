(() => {
  'use strict';
  
  const MASCOT_SVG = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <g stroke="#0a0913" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
    <path d="M22 70c-9 0-15-6-15-14 0-7 5-12 12-13 1-10 9-17 19-17 6 0 11 3 14 7 3-3 7-5 12-5 10 0 18 8 18 18 7 1 12 6 12 13 0 8-6 14-15 14z" fill="#ffffff"/>
    <circle cx="38" cy="52" r="4" fill="#0a0913"/>
    <circle cx="62" cy="52" r="4" fill="#0a0913"/>
    <path d="M42 62q8 8 16 0" fill="none"/>
    <ellipse cx="30" cy="60" rx="5" ry="3" fill="#ff4fa3" stroke="none"/>
    <ellipse cx="70" cy="60" rx="5" ry="3" fill="#ff4fa3" stroke="none"/>
    <g transform="rotate(35 78 74)">
      <rect x="72" y="58" width="9" height="30" rx="2" fill="#ffc23d"/>
      <path d="M72 58l4.5-9 4.5 9z" fill="#ff5d6c"/>
    </g>
  </g>
</svg>`;

  
  const PHRASES = [
    '¡Dibuja con ganas!',
    'Eso parece un perro... ¿o una papa?',
    'Nadie dibuja mal, solo con estilo.',
    '¡Te toca! ✏️',
    'Las mejores obras salen mal.',
    '¡Qué telefonazo!',
    '¡Saca el Picasso que llevas dentro!',
    'Tu imaginación es el límite.',
    '¡Obra maestra en camino!',
    'Dibujar es fácil... hasta que lo intentas.',
    '¡Confía en el proceso!',
    'No borres tus errores, llámalos arte.',
    '¡Que comience el desastre!',
    'El lápiz es más poderoso que la goma.',
    '¡Dibuja como si nadie estuviera mirando!',
    'Esto va directo al museo.',
    '¡No hay presión, solo 15 personas juzgándote!',
    'Cada línea cuenta... incluso la equivocada.',
    '¡Haz magia con ese mouse!',
    'El arte no se explica, se interpreta.',
    'Mi última neurona haciendo horas extras.',
    'Un gato pagando el arriendo.',
    'Shrek trabajando en el McDonald\'s.',
    'Un pato que se cree millonario.',
    'Mi PC intentando abrir Google Chrome.',
    'Un perro declarando sus impuestos.',
    'Un pingüino vendiendo completos en el desierto.',
    'Un esqueleto haciendo ejercicio.',
    'Un tiburón con miedo al agua.',
    'Un pollo buscando trabajo.',
    'Un gato robando el WiFi del vecino.',
    'Un dinosaurio llegando tarde al colegio.',
    'Un mono comprando una casa en la Luna.',
    'Una papa con crisis existencial.',
    'Un caballo jugando Minecraft.',
    'Un bebé que paga la pensión alimenticia.',
    'Un mosquito haciendo una transferencia bancaria.',
    'Una vaca descubriendo el capitalismo.',
    'Un extraterrestre buscando señal de internet.',
    'Un tomate que no quiere terminar en ensalada.',
    'Un chileno sobreviviendo con mil pesos.',
    'Un completo con más ingredientes que sentido común.',
    'Un perro tomando once con marraqueta.',
    'Un huaso jugando Free Fire.',
    'Un chileno esperando la micro bajo la lluvia.',
    'Un terremoto que se tomó un terremoto.',
    'Un gato vendiendo sopaipillas.',
    'Un vendedor de mote con huesillo en Marte.',
    'Un pudú musculoso levantando pesas.',
    'Un chileno diciendo "ya, pero mañana".',
    'Un completo italiano del tamaño de una casa.',
    'Un flaite viajando en un cohete espacial.',
    'Un pudú peleando contra un dinosaurio.',
    'Un chileno intentando ahorrar plata.',
    'Un zorro culpeo robándose una empanada.',
    'Un carabinero persiguiendo a una gallina.',
    'Un chileno celebrando porque mañana es feriado.',
    'Un vendedor de completos siendo millonario.',
    'Un pudú conquistando el mundo.',
    'Un chileno diciendo "está terrible helado".',
    '¿Qué hace una abeja en el gimnasio? ¡Zum-ba!',
    'Un pez usando bicicleta.',
    'Un plátano resbalándose con su propia cáscara.',
    'Un vampiro con anemia.',
    'Un fantasma con miedo a la oscuridad.',
    'Un ladrón robándole a otro ladrón.',
    'Un reloj que siempre llega tarde.',
    'Una escalera que tiene miedo a las alturas.',
    'Un caracol compitiendo en Fórmula 1.',
    'Un lápiz que perdió la punta.',
    'Un vampiro trabajando de guardia nocturno.',
    'Un pulpo intentando ponerse guantes.',
    'Un pingüino tomando sol en la playa.',
    'Una silla que está cansada de trabajar.',
    'Un calcetín que busca a su pareja.',
    'Un robot que se enamora de una tostadora.',
    'Un huevo haciendo yoga.',
    'Una zanahoria que quiere ser futbolista.',
    'Un dinosaurio intentando hacer una videollamada.',
    'Una tostadora que quiere ser influencer.',
    'Mi futuro después de gastar todo el sueldo.',
    'Un esqueleto que no tiene cuerpo para el trabajo.',
    'La última neurona abandonando mi cerebro.',
    'Un zombie buscando trabajo en recursos humanos.',
    'Un ataúd con WiFi gratuito.',
    'La muerte perdiendo una partida de ajedrez.',
    'Un fantasma pagando sus deudas.',
    'Un vampiro descubriendo el ajo por primera vez.',
    'Un funeral donde todos están jugando Roblox.',
    'Un esqueleto con miedo de romperse un hueso.',
    'Mi motivación cuando suena la alarma.',
    'Un zombie haciendo dieta.',
    'Un cementerio con problemas de estacionamiento.',
    'La muerte pidiendo vacaciones.',
    'Un fantasma que no puede atravesar una puerta automática.',
    'Un vampiro que se olvidó de ponerse protector solar.',
    'Un esqueleto bailando reguetón.',
    'Un demonio haciendo terapia.',
    'Un monstruo que le tiene miedo a los niños.',
    'Mi estabilidad emocional en una montaña rusa.',
    '¡Tú puedes lograr cualquier cosa!',
    'Nunca te rindas por un mal dibujo.',
    'Cada error es una nueva oportunidad.',
    '¡Hoy puede ser tu gran día!',
    'Cree en ti, incluso si dibujas una papa.',
    'Los grandes artistas también empezaron dibujando palitos.',
    '¡Tu creatividad no tiene límites!',
    'Lo importante es intentarlo.',
    '¡Sigue adelante, campeón!',
    'No necesitas ser perfecto para ser increíble.',
    'Cada trazo te acerca a tu objetivo.',
    '¡El éxito comienza con un garabato!',
    'No tengas miedo de equivocarte.',
    '¡Hazlo con pasión!',
    'Los sueños también se dibujan.',
    '¡Tu imaginación puede cambiar el mundo!',
    'Nunca es tarde para aprender algo nuevo.',
    '¡Que nadie apague tu creatividad!',
    'El único dibujo imposible es el que no intentas.',
    '¡Eres capaz de más de lo que imaginas!',
    'Cuando dices "una partida más" y son las 5 AM.',
    'Yo intentando explicar por qué llegué tarde.',
    'Cuando el profesor dice que es trabajo en grupo.',
    'Cuando escuchas que abren una bolsa de papas.',
    'Yo fingiendo entender las matemáticas.',
    'Cuando te saludan y no sabes quién es.',
    'Cuando mandas un mensaje y te arrepientes.',
    'Yo buscando algo que tengo en la mano.',
    'Cuando se cae el jabón en la ducha.',
    'Cuando tu mamá dice que tiene que hablar contigo.',
    'Cuando el WiFi deja de funcionar.',
    'Cuando te dicen que queda comida en el refrigerador.',
    'Cuando despiertas y recuerdas que es lunes.',
    'Yo intentando dormir después de tomar café.',
    'Cuando el profe dice que la prueba es fácil.',
    'Cuando te piden apagar el computador.',
    'Cuando ves tu nota después de estudiar cinco minutos.',
    'Cuando dices que estás llegando, pero sigues en casa.',
    'Cuando abres la cámara frontal por accidente.',
    'Cuando escuchas tu propia voz en una grabación.',
    'Un creeper trabajando como guardia de seguridad.',
    'Steve de Minecraft intentando pagar impuestos.',
    'Un aldeano descubriendo las tarjetas de crédito.',
    'Un zombie jugando Plants vs. Zombies.',
    'Un gamer intentando ligar en la vida real.',
    'Un control de PlayStation pidiendo vacaciones.',
    'Una computadora que necesita terapia.',
    'Un teclado que se quedó sin espacio.',
    'Un mouse que perdió el control.',
    'Un hacker que olvidó su contraseña.',
    'Un NPC descubriendo que vive en un videojuego.',
    'Un creeper que quiere abrazar a alguien.',
    'Un Enderman robándose la cama.',
    'Un gamer sobreviviendo sin internet.',
    'Un dragón jugando Minecraft en su celular.',
    'Un aldeano vendiendo diamantes falsos.',
    'Un joystick que está harto de los rage quits.',
    'Un personaje de GTA pagando una multa.',
    'Un gamer ganando una partida con los ojos cerrados.',
    'Un robot jugando Gartic Phone.',
    'Un perro trabajando como abogado.',
    'Un gato siendo presidente de Chile.',
    'Una jirafa intentando jugar escondidas.',
    'Un elefante montando una bicicleta.',
    'Un hámster levantando pesas.',
    'Un cocodrilo lavándose los dientes.',
    'Un loro contando secretos familiares.',
    'Un oso polar vendiendo helados.',
    'Una gallina conduciendo un camión.',
    'Un conejo practicando boxeo.',
    'Un mapache robando en un supermercado.',
    'Un gato tomando café a las tres de la mañana.',
    'Un perro intentando aprender japonés.',
    'Un pato haciendo parkour.',
    'Una tortuga ganando una carrera de autos.',
    'Un mono abriendo su propia peluquería.',
    'Un pingüino que quiere ser astronauta.',
    'Un león con miedo de los ratones.',
    'Un tiburón trabajando como salvavidas.',
    'Una oveja contando humanos para dormir.',
    'Un extraterrestre secuestrando una vaca por error.',
    'Un mago que solo sabe hacer desaparecer calcetines.',
    'Un dragón que escupe agua en vez de fuego.',
    'Un unicornio con problemas de autoestima.',
    'Un hada que trabaja en una tienda de conveniencia.',
    'Un ogro que vende productos para el cuidado de la piel.',
    'Un extraterrestre aprendiendo a bailar cueca.',
    'Un mago que convierte todo en queso.',
    'Un robot enamorado de una aspiradora.',
    'Un superhéroe cuyo poder es quedarse dormido.',
    'Un villano que roba todos los cargadores.',
    'Un duende que cobra por conceder deseos.',
    'Un hombre invisible que perdió sus lentes.',
    'Un ángel y un demonio jugando piedra, papel o tijera.',
    'Un castillo construido con completos.',
    'Una nave espacial con problemas de bencina.',
    'Un dinosaurio que viaja al futuro para comprar pan.',
    'Un rey que perdió su corona en el baño.',
    'Un superhéroe que combate el crimen con una escoba.',
    'Un dragón que trabaja de repartidor.',
    'Si llegaste hasta aquí, necesitas dormir.',
    'Este dibujo vale más que mil palabras.',
    'El verdadero arte es el caos.',
    '¡Que alguien le dé un premio a este artista!',
    'No sé qué es, pero me gusta.',
    'Esto debería estar en el Louvre.',
    'Mi perro dibuja mejor que yo.',
    '¡La creatividad está descontrolada!',
    'El verdadero tesoro son los dibujos horribles.',
    'No preguntes, solo dibuja.',
    '¡Haz historia con ese garabato!',
    'Todo tiene sentido si lo miras al revés.',
    'El arte moderno acaba de encontrar a su rey.',
    '¡Dibuja rápido, piensa después!',
    'Una obra tan buena que nadie la entiende.',
    'El presupuesto no alcanzó para más detalles.',
    '¡Esto es cine!',
    'La inteligencia se fue, pero el lápiz se quedó.',
    '¡Que viva el dibujo feo!',
    'Recuerda: siempre podrías dibujarlo peor.'
  ];

  const S = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  const SOCIALS = [
    {
      id: 'twitch', name: 'Twitch', color: '#a970ff', corner: 'bl', live: true,
      icon: `<svg ${S}><path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6l-4 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><circle cx="8.5" cy="11" r=".7" fill="currentColor"/><circle cx="12" cy="11" r=".7" fill="currentColor"/><circle cx="15.5" cy="11" r=".7" fill="currentColor"/></svg>`
    },
    {
      id: 'youtube', name: 'YouTube', color: '#ff4b4b', corner: 'bl', live: true,
      icon: `<svg ${S}><circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z" fill="currentColor"/></svg>`
    },
    {
      id: 'tiktok', name: 'TikTok', color: '#25f4ee', corner: 'bl', live: false,
      icon: `<svg ${S}><path d="M9 18V5l10-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>`
    },
    {
      id: 'instagram', name: 'Instagram', color: '#ff6fb5', corner: 'bl', live: false,
      icon: `<svg ${S}><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/></svg>`
    },
    {
      id: 'x', name: 'X', color: '#e8e8f4', corner: 'bl', live: false,
      icon: `<svg ${S}><circle cx="12" cy="12" r="3.2"/><path d="M15.2 12v1.6a2.6 2.6 0 0 0 5.2 0V12a8.4 8.4 0 1 0-3.3 6.7"/></svg>`
    },
    {
      id: 'discord', name: 'Discord', color: '#8c9bff', corner: 'bl', live: false,
      icon: `<svg ${S}><rect x="3" y="8" width="18" height="10" rx="5"/><path d="M8 11v4M6 13h4"/><circle cx="15.5" cy="12.5" r=".9" fill="currentColor"/><circle cx="17.5" cy="14.5" r=".9" fill="currentColor"/></svg>`
    }
  ];

  const HOMES = {
    twitch: (u) => 'https://www.twitch.tv/' + u,
    youtube: (u) => 'https://www.youtube.com/@' + u,
    tiktok: (u) => 'https://www.tiktok.com/@' + u,
    instagram: (u) => 'https://www.instagram.com/' + u,
    x: (u) => 'https://x.com/' + u
  };

  const CORNERS = ['tl', 'tr', 'br', 'bl'];
  const ARROWS = { tl: '↖', tr: '↗', br: '↘', bl: '↙' };
  const FAB_ICON = `<svg ${S}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/></svg>`;
  const UP_ICON = `<svg ${S}><path d="M12 16V5M7 10l5-5 5 5"/><path d="M5 19h14"/></svg>`;

  const KEY = 'gp_tiraphone_social_v2';
  const state = {
    on: { twitch: true, youtube: true, tiktok: true },
    corner: {}, url: {}, name: {}, icon: {}, pos: {}, dock: null, mascot: null
  };
  let loaded = false;
  let editing = false;

  let root = null;
  let freeLayer = null;
  let dockEl = null;
  let panelEl = null;
  let hintEl = null;
  let mascotEl = null;
  let repaintRows = () => {};
  const badges = new Map();
  const rowIcons = {};

  function hasExtStorage() {
    try { return typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local; } catch (e) { return false; }
  }

  function loadState(cb) {
    const apply = (d) => {
      if (d && typeof d === 'object') {
        ['on', 'corner', 'url', 'name', 'icon', 'pos'].forEach((k) => {
          if (d[k] && typeof d[k] === 'object') state[k] = d[k];
        });
        if (d.dock && typeof d.dock.x === 'number' && typeof d.dock.y === 'number') state.dock = d.dock;
        if (d.mascot && typeof d.mascot.x === 'number' && typeof d.mascot.y === 'number') state.mascot = d.mascot;
      }
      loaded = true;
      cb();
    };
    try {
      if (hasExtStorage()) chrome.storage.local.get(KEY, (r) => apply(r && r[KEY]));
      else apply(JSON.parse(localStorage.getItem(KEY) || 'null'));
    } catch (e) { apply(null); }
  }

  function saveState() {
    const data = {
      on: state.on, corner: state.corner, url: state.url, name: state.name,
      icon: state.icon, pos: state.pos, dock: state.dock, mascot: state.mascot
    };
    try {
      if (hasExtStorage()) chrome.storage.local.set({ [KEY]: data });
      else localStorage.setItem(KEY, JSON.stringify(data));
    } catch (e) {}
  }

  function safeUrl(raw) {
    let v = (raw || '').trim();
    if (!v) return '';
    if (!/^[a-z][a-z0-9+.-]*:/i.test(v)) v = 'https://' + v;
    try {
      const u = new URL(v);
      return (u.protocol === 'https:' || u.protocol === 'http:') ? u.href : '';
    } catch (e) { return ''; }
  }

  const cornerOf = (s) => state.corner[s.id] || s.corner;

  function posOf(s) {
    const p = state.pos[s.id];
    return p && typeof p.x === 'number' && typeof p.y === 'number' ? p : null;
  }

  function cleanName(raw) {
    return (raw || '').trim().replace(/^@+/, '').slice(0, 30);
  }

  function shownName(s) {
    const n = cleanName(state.name[s.id]);
    if (!n) return '';
    return s.id === 'discord' ? n : '@' + n;
  }

  function urlFor(s) {
    const explicit = safeUrl(state.url[s.id]);
    if (explicit) return explicit;
    const n = cleanName(state.name[s.id]).replace(/\s+/g, '');
    return n && HOMES[s.id] ? safeUrl(HOMES[s.id](encodeURIComponent(n))) : '';
  }

  function h(tag, cls, html) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (html != null) el.innerHTML = html;
    return el;
  }

  function onAct(el, fn) {
    el.addEventListener('click', fn);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); fn(e); }
    });
  }

  function spark(e, color) {
    const x = e.clientX || window.innerWidth / 2;
    const y = e.clientY || window.innerHeight / 2;
    for (let i = 0; i < 10; i++) {
      const p = h('i', 'gp-spark');
      const a = (Math.PI * 2 * i) / 10 + Math.random() * 0.5;
      const d = 26 + Math.random() * 32;
      p.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px;--c:${color}`;
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 700);
    }
  }

  function makeDraggable(handle, target, opts) {
    handle.addEventListener('pointerdown', (e) => {
      if (!opts.canDrag() || e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      opts.start();
      const r = target.getBoundingClientRect();
      const dx = e.clientX - r.left;
      const dy = e.clientY - r.top;
      try { handle.setPointerCapture(e.pointerId); } catch (err) {}
      target.classList.add('gp-dragging');
      let last = { left: r.left, top: r.top };

      const move = (ev) => {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const left = Math.min(Math.max(ev.clientX - dx, 4), Math.max(4, vw - target.offsetWidth - 4));
        const top = Math.min(Math.max(ev.clientY - dy, 4), Math.max(4, vh - target.offsetHeight - 4));
        target.style.left = left + 'px';
        target.style.top = top + 'px';
        last = { left, top };
      };
      const up = () => {
        try { handle.releasePointerCapture(e.pointerId); } catch (err) {}
        target.classList.remove('gp-dragging');
        handle.removeEventListener('pointermove', move);
        handle.removeEventListener('pointerup', up);
        handle.removeEventListener('pointercancel', up);
        opts.end(last.left, last.top);
      };
      handle.addEventListener('pointermove', move);
      handle.addEventListener('pointerup', up);
      handle.addEventListener('pointercancel', up);
    });
  }

  function extUrl(p) {
    try { return chrome.runtime.getURL(p); } catch (e) { return ''; }
  }

  function showImg(box, s, src, onFail) {
    const img = new Image();
    img.alt = s.name;
    img.onload = () => { box.innerHTML = ''; box.appendChild(img); box.classList.add('has-img'); };
    if (onFail) img.onerror = onFail;
    img.src = src;
  }

  function applyIcon(box, s) {
    if (!box) return;
    box.classList.remove('has-img');
    box.innerHTML = s.icon;
    const custom = state.icon[s.id];
    if (typeof custom === 'string' && custom.indexOf('data:image/') === 0) {
      showImg(box, s, custom, null);
      return;
    }
    const base = extUrl('icons/' + s.id);
    if (!base) return;
    const exts = ['png', 'svg'];
    const tryNext = (i) => {
      if (i >= exts.length) return;
      showImg(box, s, base + '.' + exts[i], () => tryNext(i + 1));
    };
    tryNext(0);
  }

  function refreshIcons(s) {
    const b = badges.get(s.id);
    if (b) applyIcon(b.querySelector('.gp-ico'), s);
    applyIcon(rowIcons[s.id], s);
  }

  function fileToIcon(file, cb) {
    if (!file || !/^image\//.test(file.type) || file.size > 6 * 1024 * 1024) { cb(null); return; }
    const fr = new FileReader();
    fr.onerror = () => cb(null);
    fr.onload = () => {
      const img = new Image();
      img.onerror = () => cb(null);
      img.onload = () => {
        const iw = img.naturalWidth || 128;
        const ih = img.naturalHeight || 128;
        const c = document.createElement('canvas');
        c.width = 128; c.height = 128;
        const g = c.getContext('2d');
        const k = Math.min(128 / iw, 128 / ih);
        const w = iw * k;
        const hh = ih * k;
        g.drawImage(img, (128 - w) / 2, (128 - hh) / 2, w, hh);
        try { cb(c.toDataURL('image/png')); } catch (e) { cb(null); }
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  }

  function makeBadge(s, i) {
    const b = h('div', 'gp-soc',
      `<span class="gp-shine"></span><span class="gp-ico"></span><span class="gp-label"></span>${s.live ? '<i class="gp-live"></i>' : ''}`);
    b.style.setProperty('--c', s.color);
    b.style.setProperty('--d', (i * 0.45).toFixed(2) + 's');
    b.setAttribute('role', 'link');
    b.setAttribute('tabindex', '0');
    applyIcon(b.querySelector('.gp-ico'), s);
    refreshBadge(b, s);
    setTimeout(() => b.classList.add('gp-settled'), 800);

    onAct(b, (e) => {
      if (editing) return;
      spark(e, s.color);
      const url = urlFor(s);
      if (url) window.open(url, '_blank', 'noopener,noreferrer');
      else openPanel(s.id);
    });

    makeDraggable(b, b, {
      canDrag: () => editing,
      start: () => {
        if (b.dataset.place === 'free') return;
        const r = b.getBoundingClientRect();
        freeLayer.appendChild(b);
        b.classList.add('gp-free');
        b.dataset.place = 'free';
        b.style.left = r.left + 'px';
        b.style.top = r.top + 'px';
      },
      end: (left, top) => {
        state.pos[s.id] = { x: left / window.innerWidth, y: top / window.innerHeight };
        saveState();
        repaintRows();
      }
    });
    return b;
  }

  function refreshBadge(b, s) {
    const nm = shownName(s);
    b.querySelector('.gp-label').textContent = nm || s.name;
    b.classList.toggle('gp-named', !!nm);
    b.title = (nm || s.name) + (urlFor(s) ? '' : ' · toca para configurar');
  }

  function applyPos(b, s) {
    const p = posOf(s);
    if (!p) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const left = Math.min(Math.max(p.x * vw, 6), Math.max(6, vw - (b.offsetWidth || 60) - 6));
    const top = Math.min(Math.max(p.y * vh, 6), Math.max(6, vh - (b.offsetHeight || 54) - 6));
    b.style.left = left + 'px';
    b.style.top = top + 'px';
  }

  function syncBadges() {
    if (!root) return;
    SOCIALS.forEach((s, i) => {
      const want = !!state.on[s.id];
      const place = posOf(s) ? 'free' : cornerOf(s);
      const el = badges.get(s.id);
      if (want) {
        if (el && el.isConnected && el.dataset.place === place) {
          if (place === 'free' && !el.classList.contains('gp-dragging')) applyPos(el, s);
          return;
        }
        if (el) el.remove();
        const b = makeBadge(s, i);
        b.dataset.place = place;
        if (place === 'free') {
          b.classList.add('gp-free');
          freeLayer.appendChild(b);
          applyPos(b, s);
        } else {
          root.querySelector('.gp-' + place).appendChild(b);
        }
        badges.set(s.id, b);
      } else if (el) {
        badges.delete(s.id);
        el.classList.add('gp-out');
        setTimeout(() => el.remove(), 320);
      }
    });
  }

  function updateDockSide() {
    if (!dockEl) return;
    const r = dockEl.getBoundingClientRect();
    dockEl.classList.toggle('gp-up', r.top + r.height / 2 > window.innerHeight / 2);
    dockEl.classList.toggle('gp-left', r.left + r.width / 2 < window.innerWidth / 2);
  }

  function applyDock() {
    if (!dockEl) return;
    if (state.dock) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const w = dockEl.offsetWidth || 120;
      const hh = dockEl.offsetHeight || 54;
      dockEl.style.left = Math.min(Math.max(state.dock.x * vw, 4), Math.max(4, vw - w - 4)) + 'px';
      dockEl.style.top = Math.min(Math.max(state.dock.y * vh, 4), Math.max(4, vh - hh - 4)) + 'px';
      dockEl.style.right = 'auto';
      dockEl.style.bottom = 'auto';
    } else {
      ['left', 'top', 'right', 'bottom'].forEach((k) => { dockEl.style[k] = ''; });
    }
    updateDockSide();
  }

  function openPanel(focusId) {
    if (!panelEl) return;
    updateDockSide();
    panelEl.classList.add('gp-open');
    if (focusId) {
      const inp = panelEl.querySelector(`[data-name="${focusId}"]`);
      if (inp) {
        inp.classList.remove('gp-need');
        void inp.offsetWidth;
        inp.classList.add('gp-need');
        setTimeout(() => inp.focus(), 150);
      }
    }
  }

  function setEditing(v) {
    editing = v;
    if (root) root.classList.toggle('gp-editing', v);
    if (dockEl) dockEl.classList.toggle('gp-editing', v);
    if (mascotEl) mascotEl.classList.toggle('gp-editing', v);
    if (hintEl) hintEl.classList.toggle('gp-on', v);
    if (v && panelEl) panelEl.classList.remove('gp-open');
  }

  function buildHint() {
    if (document.getElementById('gp-edithint')) return;
    hintEl = h('div', null,
      '<span>Modo mover: arrastra los botones y a Nubi donde quieras</span><span class="gp-done" role="button" tabindex="0">Listo</span>');
    hintEl.id = 'gp-edithint';
    document.body.appendChild(hintEl);
    onAct(hintEl.querySelector('.gp-done'), () => setEditing(false));
    document.addEventListener('keydown', (e) => { if (editing && e.key === 'Escape') setEditing(false); });
  }

  function buildDock() {
    dockEl = h('div', null);
    dockEl.id = 'gp-dock';

    panelEl = h('div', null);
    panelEl.id = 'gp-panel';
    panelEl.appendChild(h('div', 'gp-ph', 'Redes'));
    panelEl.appendChild(h('div', 'gp-psub', 'Activa las que quieras, escribe tu nombre, sube tu icono y muévelas a tu gusto.'));

    const tools = h('div', 'gp-tools');
    const moveBtn = h('div', 'gp-mini', 'Mover botones');
    const resetBtn = h('div', 'gp-mini', 'Restablecer lugares');
    moveBtn.setAttribute('tabindex', '0');
    resetBtn.setAttribute('tabindex', '0');
    tools.append(moveBtn, resetBtn);
    panelEl.appendChild(tools);

    const rows = new Map();

    SOCIALS.forEach((s) => {
      const row = h('div', 'gp-row',
        `<div class="gp-rtop">
           <span class="gp-rico"></span>
           <span class="gp-rname">${s.name}</span>
           <span class="gp-rdel" tabindex="0" title="Quitar mi icono">×</span>
           <span class="gp-rup" tabindex="0" title="Subir mi icono de ${s.name}">${UP_ICON}</span>
           <span class="gp-rcorner" tabindex="0" title="Cambiar de esquina"></span>
           <span class="gp-sw" role="switch" tabindex="0"><i></i></span>
         </div>
         <input class="gp-rurl" data-name="${s.id}" type="text" spellcheck="false" autocomplete="off" maxlength="30" placeholder="Tu nombre (ej. @tuusuario)">
         <input class="gp-rurl" data-url="${s.id}" type="text" spellcheck="false" autocomplete="off" placeholder="Enlace (opcional${HOMES[s.id] ? ', se arma solo' : ''})">
         <input type="file" accept="image/*" style="display:none">`);
      row.style.setProperty('--c', s.color);
      rowIcons[s.id] = row.querySelector('.gp-rico');
      applyIcon(rowIcons[s.id], s);

      const sw = row.querySelector('.gp-sw');
      const cor = row.querySelector('.gp-rcorner');
      const up = row.querySelector('.gp-rup');
      const del = row.querySelector('.gp-rdel');
      const fileInp = row.querySelector('input[type="file"]');
      const nameInp = row.querySelector('[data-name]');
      const inp = row.querySelector('[data-url]');
      nameInp.value = state.name[s.id] || '';
      inp.value = state.url[s.id] || '';
      row.classList.toggle('has-custom', !!state.icon[s.id]);

      const paint = () => {
        const on = !!state.on[s.id];
        sw.classList.toggle('on', on);
        row.classList.toggle('on', on);
        sw.setAttribute('aria-checked', String(on));
        const free = !!posOf(s);
        cor.textContent = free ? '✥' : ARROWS[cornerOf(s)];
        cor.title = free ? 'Está en un lugar propio. Toca para volver a una esquina' : 'Cambiar de esquina';
      };
      rows.set(s.id, paint);

      onAct(sw, () => { state.on[s.id] = !state.on[s.id]; paint(); syncBadges(); saveState(); });
      onAct(cor, () => {
        if (posOf(s)) {
          delete state.pos[s.id];
        } else {
          state.corner[s.id] = CORNERS[(CORNERS.indexOf(cornerOf(s)) + 1) % CORNERS.length];
        }
        paint(); syncBadges(); saveState();
      });

      onAct(up, () => fileInp.click());
      fileInp.addEventListener('change', () => {
        fileToIcon(fileInp.files && fileInp.files[0], (data) => {
          if (data) {
            state.icon[s.id] = data;
            row.classList.add('has-custom');
            refreshIcons(s);
            saveState();
          }
          fileInp.value = '';
        });
      });
      onAct(del, () => {
        delete state.icon[s.id];
        row.classList.remove('has-custom');
        refreshIcons(s);
        saveState();
      });

      const onType = () => {
        state.name[s.id] = nameInp.value;
        state.url[s.id] = inp.value;
        const b = badges.get(s.id);
        if (b) refreshBadge(b, s);
        saveState();
      };
      nameInp.addEventListener('input', onType);
      inp.addEventListener('input', onType);
      [nameInp, inp].forEach((el) => {
        ['keydown', 'keyup', 'keypress'].forEach((ev) => el.addEventListener(ev, (e) => e.stopPropagation()));
      });

      paint();
      panelEl.appendChild(row);
    });

    repaintRows = () => rows.forEach((fn) => fn());

    onAct(moveBtn, () => setEditing(true));
    onAct(resetBtn, () => {
      state.pos = {};
      state.dock = null;
      state.mascot = null;
      applyDock();
      applyMascot();
      repaintRows();
      syncBadges();
      saveState();
    });

    const foot = h('div', 'gp-foot');
    const all = h('div', 'gp-mini', 'Activar todas');
    const none = h('div', 'gp-mini', 'Apagar todas');
    all.setAttribute('tabindex', '0');
    none.setAttribute('tabindex', '0');
    onAct(all, () => { SOCIALS.forEach((s) => { state.on[s.id] = true; }); repaintRows(); syncBadges(); saveState(); });
    onAct(none, () => { SOCIALS.forEach((s) => { state.on[s.id] = false; }); repaintRows(); syncBadges(); saveState(); });
    foot.append(all, none);
    panelEl.appendChild(foot);

    const fab = h('div', null, `${FAB_ICON}<span>REDES</span>`);
    fab.id = 'gp-fab';
    fab.setAttribute('tabindex', '0');
    fab.setAttribute('aria-label', 'Redes');
    onAct(fab, () => {
      if (editing) return;
      updateDockSide();
      panelEl.classList.toggle('gp-open');
    });

    makeDraggable(fab, dockEl, {
      canDrag: () => editing,
      start: () => {
        const r = dockEl.getBoundingClientRect();
        dockEl.style.left = r.left + 'px';
        dockEl.style.top = r.top + 'px';
        dockEl.style.right = 'auto';
        dockEl.style.bottom = 'auto';
      },
      end: (left, top) => {
        state.dock = { x: left / window.innerWidth, y: top / window.innerHeight };
        updateDockSide();
        saveState();
      }
    });

    dockEl.append(panelEl, fab);
    document.body.appendChild(dockEl);
    applyDock();

    document.addEventListener('click', (e) => {
      if (editing || !panelEl.classList.contains('gp-open')) return;
      if (!dockEl.contains(e.target) && !(e.target.closest && e.target.closest('.gp-soc'))) {
        panelEl.classList.remove('gp-open');
      }
    });

    window.addEventListener('resize', () => {
      applyDock();
      applyMascot();
      badges.forEach((b, id) => {
        const s = SOCIALS.find((x) => x.id === id);
        if (s && b.dataset.place === 'free') applyPos(b, s);
      });
    });
  }

  function ensureSocial() {
    if (!loaded || document.getElementById('gp-corners')) return;
    badges.clear();
    root = h('div', null);
    root.id = 'gp-corners';
    CORNERS.forEach((c) => root.appendChild(h('div', 'gp-corner gp-' + c)));
    freeLayer = h('div', 'gp-freelayer');
    root.appendChild(freeLayer);
    root.classList.toggle('gp-editing', editing);
    document.body.appendChild(root);
    if (!document.getElementById('gp-dock')) buildDock();
    buildHint();
    syncBadges();
  }

  function parseColor(str) {
    const m = str && str.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat);
    if (p.length < 3 || p.some((n, i) => i < 3 && isNaN(n))) return null;
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 && !isNaN(p[3]) ? p[3] : 1 };
  }

  function lum(c) {
    const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  }

  function bgLum(el) {
    let n = el;
    while (n && n.nodeType === 1) {
      const cs = getComputedStyle(n);
      const bi = cs.backgroundImage;
      if (bi && bi !== 'none') {
        const cols = (bi.match(/rgba?\([^)]*\)/g) || []).map(parseColor).filter((c) => c && c.a > 0.4);
        if (cols.length) return cols.reduce((sum, c) => sum + lum(c), 0) / cols.length;
      }
      const c = parseColor(cs.backgroundColor);
      if (c && c.a > 0.5) return lum(c);
      n = n.parentElement;
    }
    return 0;
  }

  const SKIP = '#gp-corners, #gp-dock, #gp-mascot, #gp-bubble, #gp-edithint, script, style, noscript';

  function fixContrast() {
    if (!document.body) return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(t) {
        if (!t.nodeValue || !t.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const p = t.parentElement;
        return p && !p.closest(SKIP) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const seen = new Set();
    let node;
    let count = 0;
    while ((node = walker.nextNode()) && count < 1500) {
      const el = node.parentElement;
      if (!el || seen.has(el)) continue;
      seen.add(el);
      count++;
      if (bgLum(el) > 0.25) {
        if (el.dataset.gpDk !== '1') {
          el.style.setProperty('color', '#1b1433', 'important');
          el.dataset.gpDk = '1';
        }
      } else if (el.dataset.gpDk === '1') {
        el.style.removeProperty('color');
        delete el.dataset.gpDk;
      }
    }
  }

  function markIconButtons() {
    document.querySelectorAll('button, [role="button"]').forEach((el) => {
      if (el.closest(SKIP)) return;
      if (el.style.background || el.style.backgroundColor) return;
      el.classList.toggle('gp-iconbtn', !el.textContent.trim());
    });
  }

  let fixTimer = null;
  function scheduleFix() {
    if (fixTimer) return;
    fixTimer = setTimeout(() => {
      fixTimer = null;
      try { fixContrast(); } catch (e) { }
      try { markIconButtons(); } catch (e) { }
    }, 300);
  }

  function makeLogo() {
    return h('span', 'gp-new-logo', MASCOT_SVG + '<span class="gp-word">Tira<small>Phone</small></span>');
  }

  function looksLikeLogo(img) {
    const s = (img.getAttribute('src') || '') + ' ' + (img.alt || '');
    if (/avatar|emoji|flag|icon|profile|user|crown/i.test(s)) return false;
    return /logo|gartic/i.test(s);
  }

  function swapLogos() {
    const imgs = Array.from(document.querySelectorAll('img, svg[class*="logo" i]'));
    let swapped = false;
    imgs.forEach((el) => {
      if (el.closest('.gp-new-logo') || el.closest('#gp-corners') || el.closest('#gp-dock') || el.dataset.gpDone) return;
      if (el.tagName.toLowerCase() === 'img' && !looksLikeLogo(el)) return;
      el.dataset.gpDone = '1';
      el.style.display = 'none';
      el.parentNode.insertBefore(makeLogo(), el);
      swapped = true;
    });
    if (swapped || document.querySelector('.gp-new-logo')) return;

    const vw = window.innerWidth;
    for (const el of imgs) {
      if (el.tagName.toLowerCase() !== 'img' || el.dataset.gpDone || el.closest('#gp-corners') || el.closest('#gp-dock')) continue;
      const r = el.getBoundingClientRect();
      const ratio = r.width / (r.height || 1);
      const centered = Math.abs(r.left + r.width / 2 - vw / 2) < vw * 0.2;
      if (r.top >= 0 && r.top < 260 && r.width > 100 && r.width < 340 && r.height > 50 && r.height < 240 && ratio > 0.7 && ratio < 2.8 && centered) {
        el.dataset.gpDone = '1';
        el.style.display = 'none';
        el.parentNode.insertBefore(makeLogo(), el);
        break;
      }
    }
  }

  function applyMascot() {
    if (!mascotEl) return;
    if (state.mascot) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const w = mascotEl.offsetWidth || 92;
      const hh = mascotEl.offsetHeight || 92;
      mascotEl.style.left = Math.min(Math.max(state.mascot.x * vw, 4), Math.max(4, vw - w - 4)) + 'px';
      mascotEl.style.top = Math.min(Math.max(state.mascot.y * vh, 4), Math.max(4, vh - hh - 4)) + 'px';
      mascotEl.style.right = 'auto';
      mascotEl.style.bottom = 'auto';
    } else {
      ['left', 'top', 'right', 'bottom'].forEach((k) => { mascotEl.style[k] = ''; });
    }
  }

  function addMascot() {
    if (!document.body || document.getElementById('gp-mascot')) return;
    const m = h('div', null, MASCOT_SVG);
    m.id = 'gp-mascot';
    mascotEl = m;
    const b = h('div', null);
    b.id = 'gp-bubble';
    let t;

    m.addEventListener('click', () => {
      if (editing) return;
      b.textContent = PHRASES[Math.floor(Math.random() * PHRASES.length)];
      const r = m.getBoundingClientRect();
      const bw = b.offsetWidth;
      const bh = b.offsetHeight;
      b.style.left = Math.min(Math.max(r.left + r.width / 2 - bw / 2, 8), Math.max(8, window.innerWidth - bw - 8)) + 'px';
      let top = r.top - bh - 12;
      if (top < 8) top = r.bottom + 12;
      b.style.top = top + 'px';
      b.classList.add('show');
      clearTimeout(t);
      t = setTimeout(() => b.classList.remove('show'), 2600);
    });

    makeDraggable(m, m, {
      canDrag: () => editing,
      start: () => {
        const r = m.getBoundingClientRect();
        m.style.left = r.left + 'px';
        m.style.top = r.top + 'px';
        m.style.right = 'auto';
        m.style.bottom = 'auto';
        b.classList.remove('show');
      },
      end: (left, top) => {
        state.mascot = { x: left / window.innerWidth, y: top / window.innerHeight };
        saveState();
      }
    });

    document.body.append(b, m);
    m.classList.toggle('gp-editing', editing);
    applyMascot();
  }

  function retitle() {
    if (document.title && !document.title.startsWith('TiraPhone')) document.title = 'TiraPhone ✏️';
    if (!document.head) return;
    const href = 'data:image/svg+xml,' + encodeURIComponent(MASCOT_SVG);
    let link = document.querySelector('link[rel~="icon"]');
    if (!link) { link = document.createElement('link'); link.rel = 'icon'; document.head.appendChild(link); }
    if (link.href !== href) link.href = href;
  }

  function run() {
    if (!document.body) return;
    swapLogos();
    addMascot();
    ensureSocial();
    retitle();
    scheduleFix();
  }

  let pending = false;
  const obs = new MutationObserver(() => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; run(); });
  });

  function start() {
    loadState(() => {
      run();
      obs.observe(document.documentElement, { childList: true, subtree: true });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
