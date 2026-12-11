/* Ambiente por app (maqueta/index.html, script «ambiente» e «interacción»).
   - Mouse: pasar sobre una app cambia el ambiente; salir de la cuadrícula vuelve a la base.
   - Táctil: el primer toque elige la app (ambiente + «Toca de nuevo para abrir →»), el segundo la abre;
     tocar fuera vuelve a la base.
   - Teclado: el foco cambia el ambiente igual que el hover; Enter abre.
   - Movimiento reducido: lo resuelve el CSS; aquí solo se omite la transición del título. */

const root = document.documentElement;
const grid = document.getElementById('grid');
const caption = document.getElementById('caption');
const sub = document.getElementById('sub');

if (grid && caption && sub) {
  const layers = [...document.querySelectorAll<HTMLElement>('.amb')];
  const cards = [...grid.querySelectorAll<HTMLElement>('.app')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const base = { titulo: caption.innerHTML, subtitulo: sub.textContent ?? '' };

  let current = 'base';
  let capTimer: number | undefined;

  const setAmb = (key: string) => {
    if (key === current) return;
    current = key;
    layers.forEach((l) => l.classList.toggle('on', l.dataset.amb === key));
    root.dataset.amb = key; // --accent-now sale de aquí (lanzador.css)
    const card = cards.find((c) => c.dataset.app === key);
    const copy = card ? { titulo: card.dataset.titulo ?? '', subtitulo: card.dataset.subtitulo ?? '' } : base;
    const write = () => {
      caption.innerHTML = copy.titulo; // HTML escapado en build (src/data/apps.ts)
      sub.textContent = copy.subtitulo;
      caption.classList.remove('swap');
    };
    clearTimeout(capTimer);
    if (reduce.matches) write();
    else {
      caption.classList.add('swap');
      capTimer = window.setTimeout(write, 140);
    }
  };

  let lastPointer = 'mouse';
  let selected: HTMLElement | null = null;
  addEventListener('pointerdown', (e) => { lastPointer = e.pointerType; }, true);
  const select = (c: HTMLElement | null) => {
    cards.forEach((x) => x.classList.toggle('is-selected', x === c));
    selected = c;
  };
  // Un clic de teclado trae pointerType '' (no es táctil); si el navegador no lo informa, se usa el último pointerdown.
  const isTouch = (e: MouseEvent) => {
    const t = 'pointerType' in e ? (e as PointerEvent).pointerType : lastPointer;
    return t === 'touch' || t === 'pen';
  };

  cards.forEach((c) => {
    const key = c.dataset.app!;
    c.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') setAmb(key); });
    c.addEventListener('focus', () => setAmb(key));
    c.addEventListener('click', (e) => {
      const touch = isTouch(e);
      if (c.classList.contains('is-off')) {
        setAmb(key);
        if (touch) select(c);
        return;
      }
      if (touch && selected !== c) {
        e.preventDefault();
        select(c);
        setAmb(key);
      }
      // si no, el enlace navega solo
    });
  });

  grid.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse' && !grid.contains(document.activeElement)) setAmb('base');
  });
  grid.addEventListener('focusout', (e) => {
    if (!grid.contains(e.relatedTarget as Node | null)) setAmb('base');
  });
  document.addEventListener('click', (e) => {
    if ((e.target as Element).closest('.app')) return;
    select(null);
    if (lastPointer !== 'mouse') setAmb('base');
  });

  // Al volver con «atrás» (bfcache) la página no debe quedar con una app elegida.
  addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    select(null);
    setAmb('base');
  });
}

/* Lengüeta «Clientes» (src/components/Clientes.astro): divulgación que abre/cierra con clic, Enter o Espacio.
   Esc la cierra y devuelve el foco a la lengüeta; un clic fuera o sacar el foco del bloque también la cierra. */
const cli = document.getElementById('clientes');
const tabCli = document.getElementById('tab-clientes');
const menuCli = document.getElementById('menu-clientes');

if (cli && tabCli && menuCli) {
  const isOpen = () => tabCli.getAttribute('aria-expanded') === 'true';
  const setOpen = (open: boolean) => {
    tabCli.setAttribute('aria-expanded', String(open));
    menuCli.classList.toggle('open', open);
    menuCli.inert = !open;
  };

  tabCli.addEventListener('click', () => setOpen(!isOpen()));
  cli.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !isOpen()) return;
    setOpen(false);
    tabCli.focus();
  });
  cli.addEventListener('focusout', (e) => {
    if (isOpen() && e.relatedTarget && !cli.contains(e.relatedTarget as Node)) setOpen(false);
  });
  document.addEventListener('click', (e) => {
    if (isOpen() && !cli.contains(e.target as Node)) setOpen(false);
  });
  addEventListener('pageshow', (e) => { if (e.persisted) setOpen(false); });
}
