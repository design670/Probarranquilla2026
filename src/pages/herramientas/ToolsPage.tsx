import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ResourcePage, type ResourcePageContent } from '../../components/ResourcePage';
import { ArrowLabel } from '../../components/ArrowLabel';
import { investorGuidePage, prodataPage, taxGuidePage, taxSimulatorPage } from '../../data/herramientas';
import { bulletinsPage } from '../../data/boletines';

/** Pestañas de la página única de Herramientas, en el orden del menú. El id es el ancla (#…). */
export const TOOLS: { id: string; label: string; content: ResourcePageContent; /** Pestaña destacada con otro color (ProData) */ highlight?: boolean }[] = [
  { id: 'guia-del-inversionista', label: 'Guía del inversionista', content: investorGuidePage },
  { id: 'guia-tributaria', label: 'Guía tributaria', content: taxGuidePage },
  { id: 'simulador-de-impuestos', label: 'Simulador de Impuestos', content: taxSimulatorPage },
  { id: 'boletines', label: 'Boletines de tendencias de inversión', content: bulletinsPage },
  { id: 'prodata', label: 'ProData', content: prodataPage, highlight: true },
];

const indexFromHash = () => {
  const i = TOOLS.findIndex((t) => t.id === decodeURIComponent(window.location.hash.slice(1)));
  return i >= 0 ? i : 0;
};

/**
 * Herramientas en una sola página: cada pestaña cambia el hero y el listado sin
 * salir de la página. El ancla de la URL guarda la pestaña (enlaces del menú).
 */
export function ToolsPage() {
  const [active, setActive] = useState(indexFromHash);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const tool = TOOLS[active];

  // Atrás/adelante del navegador o un enlace del menú con otra ancla
  useEffect(() => {
    const onHash = () => setActive(indexFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.title = `${tool.label} | ProBarranquilla`;
  }, [tool]);

  const select = (i: number, focus = false) => {
    setActive(i);
    history.replaceState(null, '', `#${TOOLS[i].id}`);
    if (focus) refs.current[i]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const moves: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: TOOLS.length - 1 };
    if (!(e.key in moves)) return;
    e.preventDefault();
    select((moves[e.key] + TOOLS.length) % TOOLS.length, true);
  };

  const tabs = (
    <div className="container resources-tabs__list" role="tablist" aria-label="Herramientas">
      {TOOLS.map((t, i) => (
        <button
          key={t.id}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="button"
          role="tab"
          id={`tool-tab-${t.id}`}
          aria-selected={i === active}
          tabIndex={i === active ? 0 : -1}
          className={`news__chip${t.highlight ? ' resources-tabs__tab--highlight' : ''}`}
          onClick={() => select(i)}
          onKeyDown={onKeyDown}
        >
          <ArrowLabel size={12}>{t.label}</ArrowLabel>
        </button>
      ))}
    </div>
  );

  return <ResourcePage content={tool.content} tabs={tabs} />;
}
