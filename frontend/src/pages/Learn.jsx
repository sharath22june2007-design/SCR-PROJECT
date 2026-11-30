import { ArrowDown, ArrowUp, Heart, ShieldAlert, Wallet } from 'lucide-react';
import { useState } from 'react';
import { useLang } from '../context/LanguageContext.jsx';

const topics = [
  {
    icon: Heart,
    title: 'awarenessLifeTitle',
    summary: 'learnLifeShort',
    id: 'learn-life',
  },
  {
    icon: ShieldAlert,
    title: 'awarenessAccidentTitle',
    summary: 'learnAccidentShort',
    id: 'learn-accident',
  },
  {
    icon: Wallet,
    title: 'awarenessPensionTitle',
    summary: 'learnPensionShort',
    id: 'learn-pension',
  },
];

const details = [
  {
    id: 'learn-life',
    title: 'awarenessLifeTitle',
    icon: Heart,
    groups: [
      { heading: 'learnLifeWhatTitle', items: 'learnLifeWhat' },
      { heading: 'learnLifeHelpTitle', items: 'learnLifeHelp' },
      { heading: 'learnLifeCheckTitle', items: 'learnLifeChecks' },
    ],
  },
  {
    id: 'learn-accident',
    title: 'awarenessAccidentTitle',
    icon: ShieldAlert,
    groups: [
      { heading: 'learnAccidentWhatTitle', items: 'learnAccidentWhat' },
      { heading: 'learnAccidentHelpTitle', items: 'learnAccidentHelp' },
      { heading: 'learnAccidentCheckTitle', items: 'learnAccidentChecks' },
    ],
  },
  {
    id: 'learn-pension',
    title: 'awarenessPensionTitle',
    icon: Wallet,
    groups: [
      { heading: 'learnPensionWhatTitle', items: 'learnPensionWhat' },
      { heading: 'learnPensionHelpTitle', items: 'learnPensionHelp' },
      { heading: 'learnPensionCheckTitle', items: 'learnPensionChecks' },
    ],
  },
];

export function Learn() {
  const { t } = useLang();
  const [openTopic, setOpenTopic] = useState(null);

  return (
    <div className="page container learn-page">
      <header className="page-intro learn-intro">
        <div className="eyebrow">{t.learnEyebrow}</div>
        <h1>{t.learnTitle}</h1>
        <p>{t.learnIntro}</p>
      </header>

      <div className="learn-grid">
        {topics.map(({ icon: Icon, title, summary, id }, index) => {
          const topic = details.find((item) => item.id === id);
          const isOpen = openTopic === id;
          return (
            <article className={`learn-card${isOpen ? ' is-open' : ''}`} key={id}>
              <div className="learn-card-top">
                <span className="awareness-icon" aria-hidden="true">
                  <Icon size={21} />
                </span>
                <span className="learn-number">0{index + 1}</span>
              </div>
              <h2>{t[title]}</h2>
              <p className="learn-explanation">{t[summary]}</p>
              <button
                className="text-link learn-link"
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-details`}
                onClick={() => setOpenTopic(isOpen ? null : id)}
              >
                {isOpen ? t.learnLess : t.learnMore}
                {isOpen ? (
                  <ArrowUp size={16} aria-hidden="true" />
                ) : (
                  <ArrowDown size={16} aria-hidden="true" />
                )}
              </button>
              {isOpen && (
                <div className="learn-inline-details" id={`${id}-details`}>
                  {topic.groups.map(({ heading, items }) => (
                    <section className="learn-detail-block" key={heading}>
                      <h3>{t[heading]}</h3>
                      {Array.isArray(t[items]) ? (
                        <ul>
                          {t[items].map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      ) : (
                        <p>{t[items]}</p>
                      )}
                    </section>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>

      <div className="notice learn-notice">{t.learnNotice}</div>
    </div>
  );
}
