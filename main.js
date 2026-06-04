// main.js — Punto de entrada. Construye toda la UI dinámicamente con JavaScript puro.
import { injectGlobalStyles } from './styles.js';
import { el, append, div } from './dom.js';
import {
  buildArchDiagram,
  buildClassDiagram,
  buildSequenceDiagram,
  buildStateDiagram,
  buildPatternsDiagram,
  buildComponentDiagram,
} from './diagrams.js';

// ── Definición de tabs ─────────────────────
const TABS = [
  {
    id: 'arch',
    label: '1. Arquitectura',
    title: 'DIAGRAMA DE ARQUITECTURA',
    sub:   'Stack Full-Stack — Frontend · Backend · Base de Datos',
    build: buildArchDiagram,
  },
  {
    id: 'class',
    label: '2. Clases',
    title: 'DIAGRAMA DE CLASES',
    sub:   'Entidades principales, Servicios y DTOs — Backend',
    build: buildClassDiagram,
  },
  {
    id: 'seq',
    label: '3. Secuencia',
    title: 'DIAGRAMA DE SECUENCIA',
    sub:   'Flujo de Combate — Jugador ataca a Enemigo',
    build: buildSequenceDiagram,
  },
  {
    id: 'state',
    label: '4. Estados',
    title: 'MÁQUINA DE ESTADOS',
    sub:   'Estados del Juego — Ciclo de Turno del Jugador',
    build: buildStateDiagram,
  },
  {
    id: 'patterns',
    label: '5. Patrones',
    title: 'PATRONES DE DISEÑO',
    sub:   '28+ Patrones Identificados — Backend y Frontend',
    build: buildPatternsDiagram,
  },
  {
    id: 'component',
    label: '6. Componentes',
    title: 'DIAGRAMA DE COMPONENTES',
    sub:   'Módulos del Sistema — Dependencias y Capas',
    build: buildComponentDiagram,
  },
];

// ── Construcción del NAV ───────────────────
function buildNav(onTabClick) {
  const nav = el('nav', { cls: 'ac-nav' });
  append(nav, el('span', { cls: 'ac-nav-brand', text: '♛ ASHEN CROWN' }));

  const tabs = div('ac-tabs');
  TABS.forEach(tab => {
    const btn = el('button', {
      cls:  'ac-tab',
      text: tab.label,
      attrs: { 'data-tab': tab.id },
      on: { click: () => onTabClick(tab.id) },
    });
    append(tabs, btn);
  });

  append(nav, tabs);
  return nav;
}

// ── Construcción de una sección ────────────
function buildSection(tab) {
  const section = div('ac-section');
  section.id = `sec-${tab.id}`;

  // Header: título + subtítulo + línea dorada
  const header = div('ac-header',
    el('h2', { cls: 'ac-title', text: tab.title }),
    el('p',  { cls: 'ac-sub',   text: tab.sub   }),
    div('ac-line'),
  );
  append(section, header);

  // Contenido del diagrama (lazy: se construye la primera vez)
  let built = false;
  section.dataset.built = 'false';

  function ensureBuilt() {
    if (!built) {
      append(section, tab.build());
      built = true;
    }
  }

  section._ensureBuilt = ensureBuilt;
  return section;
}

// ── Lógica de activación de tabs ──────────
function activateTab(id, sections, navBtns) {
  // Actualizar botones
  navBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === id);
  });

  // Mostrar sección activa y construir si es primera vez
  sections.forEach(sec => {
    const isActive = sec.id === `sec-${id}`;
    sec.classList.toggle('active', isActive);
    if (isActive) sec._ensureBuilt();
  });
}

// ── Bootstrap ─────────────────────────────
function init() {
  injectGlobalStyles();

  const app = document.getElementById('app');

  // 1. Construir secciones
  const sections = TABS.map(buildSection);

  // 2. Construir nav (necesita referencia a secciones y botones)
  let navBtns = [];
  const nav = buildNav((id) => activateTab(id, sections, navBtns));

  // 3. Recoger los botones del nav ya creados
  navBtns = Array.from(nav.querySelectorAll('.ac-tab'));

  // 4. Montar todo en el DOM
  append(app, nav, ...sections);

  // 5. Activar primer tab
  activateTab(TABS[0].id, sections, navBtns);
}

init();
