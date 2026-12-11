/* Apps del lanzador. Fuente única: la cuadrícula, los ambientes y los textos del título salen de aquí.
   - `estado` es el INTERRUPTOR de cada app (genérico: Tools, Uñas Jei o la que venga).
     'disponible' = enlace normal a `url`. 'proximamente' = tarjeta apagada (borde punteado, «próximamente»):
     no navega (no es enlace, aria-disabled) pero sigue enfocable y deja previsualizar su ambiente; el hero
     usa COPY_PROXIMAMENTE. Para encender una app: cambiar a 'disponible' y volver a hacer build.
   - `urlConfirmada`: false = dominio de la maqueta aún sin confirmar como URL de producción. */

export type AmbienteId = 'base' | 'conta' | 'ejer' | 'port' | 'tools';
export type EstadoApp = 'disponible' | 'proximamente';

export interface App {
  id: Exclude<AmbienteId, 'base'>;
  nombre: string;
  descripcion: string;
  url: string;
  urlConfirmada: boolean;
  estado: EstadoApp;
  /** Título del hero mientras la app está activa; `{app}` se reemplaza por el nombre resaltado. */
  titulo: string;
  subtitulo: string;
  /** Contenido SVG (viewBox 0 0 24 24, trazo con currentColor). */
  glifo: string;
}

export const COPY_BASE = { titulo: 'Tus apps, {app}.', resalte: 'a un toque', subtitulo: 'pasa el mouse o toca una app' };
/** Hero de una app en 'proximamente': reemplaza su `titulo` y se agrega al final de su `subtitulo`. */
export const COPY_PROXIMAMENTE = { titulo: '{app} llega pronto.', sufijo: ' · próximamente' };

export const APPS: App[] = [
  {
    id: 'conta',
    nombre: 'Contabilidad',
    descripcion: 'Ingresos, gastos y presupuesto del mes.',
    url: 'https://contabilidad.iamsirius.cl',
    urlConfirmada: true,
    estado: 'disponible',
    titulo: '{app}: cuánto entra, cuánto sale.',
    subtitulo: 'ambiente · dinero y finanzas',
    glifo: '<path d="M4 19V5M4 19h16M8 15l3.5-4 3 2.5L20 7" stroke-linejoin="round"/>',
  },
  {
    id: 'ejer',
    nombre: 'Ejercicio',
    descripcion: 'Cuaderno de entrenamiento: barra, paralelas y trote.',
    url: 'https://ejercicio.iamsirius.cl',
    urlConfirmada: true,
    estado: 'disponible',
    titulo: '{app}: pesas, barra y kilómetros.',
    subtitulo: 'ambiente · pesas y trote',
    glifo: '<path d="M6.5 7v10M3.5 9.5v5M17.5 7v10M20.5 9.5v5M6.5 12h11"/>',
  },
  {
    id: 'port',
    nombre: 'Portfolio',
    descripcion: 'Proyectos y trabajos publicados.',
    url: 'https://portfolio.iamsirius.cl',
    urlConfirmada: true,
    estado: 'disponible',
    titulo: '{app}: lo que he construido.',
    subtitulo: 'ambiente · plano y mesa de trabajo',
    glifo: '<rect x="3" y="4" width="18" height="16" rx="2" stroke-linejoin="round"/><path d="M3 9h18M6.5 6.5h.01M9 6.5h.01"/>',
  },
  {
    id: 'tools',
    nombre: 'Tools',
    descripcion: 'Utilidades sueltas.',
    url: 'https://tools.iamsirius.cl', // en pausa (502): encender con estado 'disponible' cuando responda
    urlConfirmada: true,
    estado: 'proximamente',
    titulo: '{app}: utilidades a mano.',
    subtitulo: 'ambiente · taller',
    glifo: '<path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9z" stroke-linejoin="round"/><circle cx="12" cy="12" r="3"/>',
  },
];

/** Sitios hechos para clientes: van en la lengüeta «Clientes» (src/components/Clientes.astro), no en la cuadrícula.
    Mismo interruptor `estado` que las apps: 'proximamente' = fila apagada, sin enlace, enfocable y aria-disabled. */
export interface Cliente {
  id: string;
  nombre: string;
  rubro: string;
  url: string;
  urlConfirmada: boolean;
  estado: EstadoApp;
  /** Iniciales del distintivo. */
  mono: string;
  /** Color de marca (token de tokens.css). */
  color: string;
}

export const CLIENTES: Cliente[] = [
  {
    id: 'cult',
    nombre: 'Cult Collection Cut',
    rubro: 'Barbería',
    url: 'https://cultcollectioncut.cl',
    urlConfirmada: true,
    estado: 'disponible',
    mono: 'CC',
    color: 'var(--cc-cult)',
  },
  {
    id: 'jei',
    nombre: 'Uñas Jei', // nombre provisorio: falta el nombre del salón y su dominio
    rubro: 'Manicura',
    url: '',
    urlConfirmada: false,
    estado: 'proximamente',
    mono: 'UJ',
    color: 'var(--cc-jei)',
  },
];

/** Escapa texto y arma el HTML del título con el nombre resaltado en <em>. */
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
export const tituloHtml = (plantilla: string, resalte: string) =>
  esc(plantilla).replace('{app}', `<em>${esc(resalte)}</em>`);
