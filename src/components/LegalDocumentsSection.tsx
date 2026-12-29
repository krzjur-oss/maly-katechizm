import { useState } from 'react';
import { BookMarked, ChevronDown, FileText, Package, Scale } from 'lucide-react';
import {
  LEGAL_DOC_META,
  LICENSE_SECTIONS,
  LegalDocSection,
  MATERIAL_SOURCES,
  TERMS_SECTIONS,
  THIRD_PARTY_LIBRARIES,
} from '../data/legalDocuments';

type LegalPanelId = 'licencja' | 'regulamin' | 'zrodla' | 'biblioteki';

export function LegalSectionsContent({ sections }: { sections: LegalDocSection[] }) {
  return (
    <div className="space-y-4 text-sm leading-relaxed text-stone-700">
      <div className="rounded-xl bg-stone-50 px-3.5 py-2.5 text-xs text-stone-600 space-y-0.5">
        <p>
          <strong>Wersja dokumentu:</strong> {LEGAL_DOC_META.version} ·{' '}
          <strong>Data obowiązywania:</strong> {LEGAL_DOC_META.effectiveDate}
        </p>
        <p>
          <strong>Autor:</strong> {LEGAL_DOC_META.author} · <strong>Kontakt:</strong>{' '}
          <a
            href={`mailto:${LEGAL_DOC_META.email}`}
            className="font-medium text-blue-700 hover:underline"
          >
            {LEGAL_DOC_META.email}
          </a>
        </p>
      </div>

      {sections.map((section) => (
        <div key={section.heading} className="space-y-1.5">
          <h3 className="font-semibold text-stone-900">{section.heading}</h3>
          <ol className="space-y-1.5 pl-5 list-decimal">
            {section.items.map((item, idx) => (
              <li key={item} className="space-y-1">
                <span>{item}</span>
                {section.bulletsAfterIndex?.[idx] && (
                  <ul className="mt-1 space-y-1 pl-5 list-disc text-stone-600">
                    {section.bulletsAfterIndex[idx].map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
          {section.closingParagraph && (
            <p className="pt-1 text-stone-600">{section.closingParagraph}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export function LegalDocumentsSection() {
  const [openPanels, setOpenPanels] = useState<Record<LegalPanelId, boolean>>({
    licencja: false,
    regulamin: false,
    zrodla: false,
    biblioteki: false,
  });

  const togglePanel = (id: LegalPanelId) => {
    setOpenPanels((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const panels: Array<{
    id: LegalPanelId;
    title: string;
    subtitle: string;
    icon: typeof Scale;
  }> = [
    {
      id: 'licencja',
      title: 'Licencja (LICENSE.md)',
      subtitle: 'Zasady korzystania z programu, grafiki AI i prawa autorskie',
      icon: Scale,
    },
    {
      id: 'regulamin',
      title: 'Regulamin aplikacji (REGULAMIN.md)',
      subtitle: 'Niekomercyjny charakter projektu, dane lokalne i odpowiedzialność',
      icon: FileText,
    },
    {
      id: 'zrodla',
      title: 'Źródła materiałów i grafiki AI',
      subtitle: 'Informacja o grafikach Google AI Studio, modlitwach i wyjaśnieniach',
      icon: BookMarked,
    },
    {
      id: 'biblioteki',
      title: 'Biblioteki i licencje zewnętrzne (THIRD_PARTY_NOTICES.md)',
      subtitle: 'Zainstalowane pakiety npm, fonty lokalne i ich licencje',
      icon: Package,
    },
  ];

  return (
    <section
      aria-label="Dokumenty prawne i źródła"
      className="rounded-3xl border border-stone-200 bg-white p-5 sm:p-6 space-y-4"
    >
      <div className="flex items-center gap-3 border-b border-stone-100 pb-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-stone-100 text-stone-700">
          <Scale className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold text-stone-900">
            Dokumenty prawne i źródła
          </h2>
          <p className="text-xs text-stone-500">
            Licencja, regulamin oraz wykaz materiałów i bibliotek zewnętrznych (dostępne offline)
          </p>
        </div>
      </div>

      <div className="divide-y divide-stone-100">
        {panels.map((panel) => {
          const Icon = panel.icon;
          const isOpen = openPanels[panel.id];
          const buttonId = `legal-toggle-${panel.id}`;
          const regionId = `legal-panel-${panel.id}`;

          return (
            <div key={panel.id}>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={regionId}
                onClick={() => togglePanel(panel.id)}
                className="flex min-h-[52px] w-full items-center justify-between gap-3 py-3 text-left transition-colors hover:bg-stone-50/80 rounded-lg px-1.5 -mx-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <span className="flex items-start gap-3">
                  <Icon
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-sm font-semibold text-stone-900">
                      {panel.title}
                    </span>
                    <span className="block text-xs text-stone-500">{panel.subtitle}</span>
                  </span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-stone-500 transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div
                  id={regionId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="pb-5 pt-2"
                >
                  {panel.id === 'licencja' && (
                    <LegalSectionsContent sections={LICENSE_SECTIONS} />
                  )}

                  {panel.id === 'regulamin' && (
                    <LegalSectionsContent sections={TERMS_SECTIONS} />
                  )}

                  {panel.id === 'zrodla' && (
                    <div className="space-y-3 text-sm leading-relaxed text-stone-700">
                      {MATERIAL_SOURCES.map((entry) => (
                        <div
                          key={entry.title}
                          className="rounded-xl border border-stone-200 bg-stone-50/70 p-3.5 space-y-1"
                        >
                          <p className="font-semibold text-stone-900">{entry.title}</p>
                          <p className="text-xs text-stone-600">
                            <strong>Źródło:</strong> {entry.origin}
                          </p>
                          <p className="text-xs text-stone-600">{entry.status}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {panel.id === 'biblioteki' && (
                    <div className="space-y-3">
                      <p className="text-xs leading-relaxed text-stone-600">
                        Pełny wykaz (w tym adresy repozytoriów i wymagane oznaczenia) znajduje się
                        w pliku <code>THIRD_PARTY_NOTICES.md</code> w repozytorium projektu.
                      </p>
                      <div className="overflow-x-auto rounded-xl border border-stone-200">
                        <table className="w-full min-w-[460px] text-left text-xs">
                          <thead className="bg-stone-50 text-stone-700">
                            <tr>
                              <th scope="col" className="px-3 py-2 font-semibold">
                                Pakiet
                              </th>
                              <th scope="col" className="px-3 py-2 font-semibold">
                                Wersja
                              </th>
                              <th scope="col" className="px-3 py-2 font-semibold">
                                Autor / podmiot
                              </th>
                              <th scope="col" className="px-3 py-2 font-semibold">
                                Licencja
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-stone-100 text-stone-700">
                            {THIRD_PARTY_LIBRARIES.map((lib) => (
                              <tr key={lib.name}>
                                <td className="px-3 py-2 font-mono text-[11px] text-stone-900">
                                  {lib.name}
                                </td>
                                <td className="px-3 py-2 tabular-nums whitespace-nowrap">
                                  {lib.version}
                                </td>
                                <td className="px-3 py-2">{lib.author}</td>
                                <td className="px-3 py-2 font-semibold whitespace-nowrap">
                                  {lib.license}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
