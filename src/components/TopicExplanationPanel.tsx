import { BookOpenCheck, ChevronDown } from 'lucide-react';
import { TopicExplanation } from '../types/catechism';

interface TopicExplanationPanelProps {
  topicTitle: string;
  explanation: TopicExplanation;
  isExpanded: boolean;
  onToggle: () => void;
}

export function TopicExplanationPanel({
  topicTitle,
  explanation,
  isExpanded,
  onToggle,
}: TopicExplanationPanelProps) {
  const panelId = `wyjasnienie-${explanation.topicId}`;
  const buttonId = `${panelId}-btn`;

  return (
    <div className="space-y-3">
      <button
        id={buttonId}
        type="button"
        aria-expanded={isExpanded}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex min-h-[44px] w-full items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white px-4 py-2.5 text-left text-sm font-semibold text-stone-900 transition-colors hover:border-blue-300 hover:bg-blue-50/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        <span className="flex items-center gap-2 min-w-0">
          <BookOpenCheck className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
          <span className="truncate">
            Wyjaśnienie
            <span className="sr-only"> — {topicTitle}</span>
          </span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-stone-500 transition-transform duration-200 ${
            isExpanded ? 'rotate-180 text-blue-700' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {isExpanded && (
        <div
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          className="rounded-2xl border border-stone-200 bg-stone-50/80 p-4 sm:p-5 space-y-5 text-sm sm:text-[15px] leading-relaxed text-stone-700 break-words"
        >
          {(explanation.intro || (explanation.introParagraphs && explanation.introParagraphs.length > 0)) && (
            <div className="space-y-2 border-b border-stone-200/70 pb-4">
              <h3 className="text-sm font-semibold text-stone-900">Wprowadzenie</h3>
              {explanation.intro && <p>{explanation.intro}</p>}
              {explanation.introParagraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          )}

          {explanation.sections && explanation.sections.length > 0 && (
            <div className="space-y-4">
              {explanation.sections.map((section) => (
                <section key={section.title} className="space-y-2">
                  <h3 className="text-sm font-semibold text-stone-900">{section.title}</h3>

                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}

                  {section.quotes && section.quotes.length > 0 && (
                    <ul className="space-y-2.5 pt-0.5">
                      {section.quotes.map((item) => (
                        <li
                          key={item.phrase}
                          className="rounded-xl border border-stone-200/80 bg-white p-3"
                        >
                          <p className="font-serif font-medium text-stone-900">
                            „{item.phrase}”
                          </p>
                          <p className="mt-1 text-stone-600">{item.explanation}</p>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.points && section.points.length > 0 && (
                    <ul className="space-y-2.5 pt-0.5">
                      {section.points.map((item) => (
                        <li
                          key={item.phrase}
                          className="rounded-xl border border-stone-200/80 bg-white p-3"
                        >
                          <p className="font-semibold text-stone-900">{item.phrase}</p>
                          <p className="mt-1 text-stone-600">{item.explanation}</p>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.list && section.list.length > 0 && (
                    <ul className="list-disc space-y-1.5 pl-5 text-stone-700">
                      {section.list.map((entry) => (
                        <li key={entry}>{entry}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          )}

          {explanation.items && explanation.items.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-stone-900">
                Objaśnienie poszczególnych punktów
              </h3>
              {explanation.items.map((item) => (
                <section
                  key={item.number ? `${item.number}-${item.title}` : item.title}
                  className="rounded-2xl border border-stone-200/80 bg-white p-4 space-y-2"
                >
                  <h4 className="flex items-baseline gap-2 font-serif text-base font-semibold text-stone-900">
                    {item.number && (
                      <span className="shrink-0 font-sans text-sm font-semibold tabular-nums text-blue-700">
                        {item.number}
                      </span>
                    )}
                    <span>{item.title}</span>
                  </h4>
                  {item.example ? (
                    <>
                      <p>
                        <span className="font-semibold text-stone-900">Znaczenie: </span>
                        {item.meaning}
                      </p>
                      <p className="text-stone-600">
                        <span className="font-semibold text-stone-800">Przykład z życia: </span>
                        {item.example}
                      </p>
                    </>
                  ) : (
                    <p className="whitespace-pre-line">{item.meaning}</p>
                  )}
                </section>
              ))}
            </div>
          )}

          {explanation.closing && (
            <div className="border-t border-stone-200/70 pt-3.5 text-stone-600">
              <p>{explanation.closing}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
