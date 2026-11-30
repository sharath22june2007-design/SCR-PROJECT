import { useParams, Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext.jsx';
import { useState, useEffect } from 'react';
import { getScheme } from '../services/api.js';
import {
  pmSymMonthlyByEntryAge,
  pmSymContributionSource,
} from '../data/pmSymContributions.js';
import {
  Landmark,
  HeartPulse,
  Users,
  Wallet,
  BookOpen,
  ArrowRight,
  Info,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react';
import {
  apyContributionSource,
  apyMonthlyByAge,
  apyPensionSlabs,
} from '../data/apyContributions.js';
import { LoadingError } from '../components/LoadingError.jsx';
import {
  schemeKannada,
  schemeCategoryKannada,
  schemeLevelKannada,
} from '../data/schemeKannada.js';

export function Details() {
  const { id } = useParams(),
    { t, lang } = useLang();
  const [s, setS] = useState(null),
    [error, setError] = useState('');
  const [entryAge, setEntryAge] = useState(18);
  const [apyPension, setApyPension] = useState(1000);
  useEffect(() => {
    getScheme(id)
      .then(setS)
      .catch((e) => setError(e.message));
  }, [id]);
  if (error)
    return (
      <div className="page container">
        <LoadingError error={error} />
        <Link to="/schemes" className="text-link">
          {t.explore}
        </Link>
      </div>
    );
  if (!s)
    return (
      <div className="page container">
        <div className="loading">{t.loading}</div>
      </div>
    );
  const elig = s.eligibility;
  const kn = lang === 'kn' ? schemeKannada[s.id] : null;
  const schemeName = kn?.name || s.name;
  const schemeDescription = kn?.description || s.description;
  const schemeBenefits = kn?.benefits || s.benefits;
  const schemeContribution = kn?.contribution || s.contribution;
  const helplines = {
    'pm-sym': ['1800 267 6888'],
    pmsby: ['1800 180 1111', '1800 110 001'],
    pmjjby: ['1800 180 1111', '1800 110 001'],
    apy: ['1800 110 069', '1800 889 1030'],
    'pmjay-70': ['14555', '1800 111 565'],
    'pmjay-general': ['14555', '1800 111 565'],
  };
  return (
    <div className="page container detail-layout">
      <div className="detail-main">
        <div className="breadcrumbs">
          <Link to="/schemes">{t.browse}</Link>
          <span>/</span>
          {schemeName}
        </div>
        <div className="detail-heading">
          <span className="category-pill">
            {kn ? schemeCategoryKannada[s.category] : s.category}
          </span>
          <span className="level-label">
            <Landmark size={14} />
            {kn ? schemeLevelKannada[s.governmentLevel] : s.governmentLevel}{' '}
            {t.government}
          </span>
          <h1>{schemeName}</h1>
          {kn && <span className="translation-note">{t.translationStatus}</span>}
          <p>{schemeDescription}</p>
        </div>
        <section className="detail-section">
          <h2>
            <HeartPulse />
            {t.benefits}
          </h2>
          <ul>
            {schemeBenefits.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
        <section className="detail-section">
          <h2>
            <Users />
            {t.eligibility}
          </h2>
          <ul>
            {kn ? (
              <li>{kn.eligibility}</li>
            ) : (
              <>
                {elig.minAge != null && (
                  <li>
                    {t.minimumAge}: {elig.minAge} {t.years}
                    {elig.maxAge ? ` · ${t.maximumAge}: ${elig.maxAge} ${t.years}` : ''}
                  </li>
                )}
                {elig.occupations.length > 0 && (
                  <li>
                    {t.workerGroups}: {elig.occupations.join(', ').replaceAll('-', ' ')}
                  </li>
                )}
                {elig.incomeLimit != null && (
                  <li>
                    {t.monthlyIncomeLimit}: ₹{elig.incomeLimit.toLocaleString('en-IN')}
                  </li>
                )}
                {elig.otherConditions.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </>
            )}
          </ul>
        </section>
        <section className="detail-section">
          <h2>
            <Wallet />
            {t.contribution}
          </h2>
          <p>{schemeContribution}</p>
          {['pm-sym', 'pm-kmy', 'nps-traders'].includes(s.id) && (
            <div className="contribution-calculator">
              <h3>{t.pmSymCalculatorTitle}</h3>
              <label htmlFor="pm-sym-entry-age">{t.pmSymEntryAge}</label>
              <select
                id="pm-sym-entry-age"
                value={entryAge}
                onChange={(event) => setEntryAge(Number(event.target.value))}
              >
                {Object.keys(pmSymMonthlyByEntryAge).map((age) => (
                  <option key={age} value={age}>
                    {age} {t.years}
                  </option>
                ))}
              </select>
              <div className="contribution-breakdown" aria-live="polite">
                <div>
                  <span>{t.pmSymWorkerShare}</span>
                  <strong>₹{pmSymMonthlyByEntryAge[entryAge]}</strong>
                </div>
                <div>
                  <span>{t.pmSymGovShare}</span>
                  <strong>₹{pmSymMonthlyByEntryAge[entryAge]}</strong>
                </div>
                <div className="contribution-total">
                  <span>{t.pmSymTotal}</span>
                  <strong>₹{pmSymMonthlyByEntryAge[entryAge] * 2}</strong>
                </div>
              </div>
              <div className="contribution-benefit">
                <span>{t.pmSymPensionBenefit}</span>
                <strong>₹3,000 / {lang === 'kn' ? 'ತಿಂಗಳು' : 'month'}</strong>
              </div>
              <p className="contribution-note">{t.pmSymCalculatorNote}</p>
              <a
                className="contribution-source"
                href={pmSymContributionSource}
                target="_blank"
                rel="noreferrer"
              >
                {t.pmSymSource}
                <ExternalLink size={13} />
              </a>
            </div>
          )}
          {s.id === 'apy' && (
            <div className="contribution-calculator">
              <h3>{t.apyCalculatorTitle}</h3>
              <label htmlFor="apy-entry-age">{t.pmSymEntryAge}</label>
              <select
                id="apy-entry-age"
                value={entryAge}
                onChange={(event) => setEntryAge(Number(event.target.value))}
              >
                {Object.keys(apyMonthlyByAge).map((age) => (
                  <option key={age} value={age}>
                    {age} {t.years}
                  </option>
                ))}
              </select>
              <label htmlFor="apy-pension">{t.apyPension}</label>
              <select
                id="apy-pension"
                value={apyPension}
                onChange={(event) => setApyPension(Number(event.target.value))}
              >
                {apyPensionSlabs.map((amount) => (
                  <option key={amount} value={amount}>
                    ₹{amount.toLocaleString('en-IN')}
                  </option>
                ))}
              </select>
              <div className="contribution-breakdown" aria-live="polite">
                <div>
                  <span>{t.apyWorkerShare}</span>
                  <strong>
                    ₹{apyMonthlyByAge[entryAge][apyPensionSlabs.indexOf(apyPension)]}
                  </strong>
                </div>
                <div className="contribution-total">
                  <span>{t.apyPension}</span>
                  <strong>₹{apyPension.toLocaleString('en-IN')}</strong>
                </div>
              </div>
              <p className="contribution-note">{t.apyPensionNote}</p>
              <a
                className="contribution-source"
                href={apyContributionSource}
                target="_blank"
                rel="noreferrer"
              >
                {t.pmSymSource}
                <ExternalLink size={13} />
              </a>
            </div>
          )}
          {['pmsby', 'pmjjby'].includes(s.id) && (
            <div className="contribution-calculator">
              <h3>
                {lang === 'kn'
                  ? 'ವಾರ್ಷಿಕ ಪ್ರೀಮಿಯಂ ಮತ್ತು ವಿಮಾ ರಕ್ಷಣೆ'
                  : 'Annual premium and insurance cover'}
              </h3>
              <div className="contribution-breakdown">
                <div>
                  <span>{lang === 'kn' ? 'ವಾರ್ಷಿಕ ಪ್ರೀಮಿಯಂ' : 'Annual premium'}</span>
                  <strong>₹{s.id === 'pmsby' ? '20' : '436'}</strong>
                </div>
                <div className="contribution-total">
                  <span>{lang === 'kn' ? 'ವಿಮಾ ರಕ್ಷಣೆ' : 'Insurance cover'}</span>
                  <strong>₹2,00,000</strong>
                </div>
              </div>
              <p className="contribution-note">
                {lang === 'kn'
                  ? 'ಇವು ಪರಿಶೀಲಿಸಿದ ಅಧಿಕೃತ FAQ/ನಿಯಮಗಳಲ್ಲಿನ ಮೊತ್ತಗಳು. ಪ್ರೀಮಿಯಂ ಬದಲಾಗಿರಬಹುದು; ಸೇರುವ ಅಥವಾ ನವೀಕರಿಸುವ ಮೊದಲು ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಧಿಕೃತ ಯೋಜನಾ ಮೂಲದಲ್ಲಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ. ವಿಮಾ ಮೊತ್ತವು ಉಳಿತಾಯ ಅಥವಾ ಪಾವತಿಯ ಖಾತರಿ ಅಲ್ಲ.'
                  : 'These amounts are from the official FAQ/rules reviewed. Premiums may change; confirm with your bank or official scheme source before joining or renewing. Insurance cover is not a savings balance or guaranteed payout.'}
              </p>
            </div>
          )}
        </section>
        <section className="detail-section">
          <h2>
            <BookOpen />
            {t.documents}
          </h2>
          <ul>
            {kn ? <li>{kn.documents}</li> : s.documents.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </section>
        <section className="detail-section">
          <h2>
            <ArrowRight />
            {t.procedure}
          </h2>
          {kn ? (
            <p>{kn.steps}</p>
          ) : (
            <ol>
              {s.applicationSteps.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ol>
          )}
        </section>
        <section className="detail-section">
          <h2>
            <Info />
            {t.conditions}
          </h2>
          <p>{kn ? t.historicalInformation : s.verificationStatus}</p>
          <p className="muted">
            {t.verified}: {s.lastVerified}
          </p>
        </section>
      </div>
      <aside className="official-card">
        <div className="official-icon">
          <ShieldCheck />
        </div>
        <h3>{t.checkLatest}</h3>
        <p>{t.officialReminder}</p>
        <a
          className="btn primary full"
          href={s.officialUrl}
          target="_blank"
          rel="noreferrer"
        >
          {t.official}
          <ExternalLink size={16} />
        </a>
        <div className="source-list">
          <strong>{t.sourcesChecked}</strong>
          {s.sources.map((x) => (
            <a href={x} target="_blank" rel="noreferrer" key={x}>
              {new URL(x).hostname}
              <ExternalLink size={13} />
            </a>
          ))}
        </div>
        {helplines[s.id] && (
          <div className="source-list helpline-list">
            <strong>{t.schemeHelpline}</strong>
            {helplines[s.id].map((number, index) => (
              <a href={`tel:${number.replaceAll(' ', '')}`} key={number}>
                {number}
                {s.id === 'apy'
                  ? index === 0
                    ? lang === 'kn'
                      ? ' (ಹೊಸ ಸದಸ್ಯರು)'
                      : ' (prospective)'
                    : lang === 'kn'
                      ? ' (ಈಗಿರುವ ಸದಸ್ಯರು)'
                      : ' (existing subscribers)'
                  : ''}
              </a>
            ))}
            <p className="muted">{t.sourceNote}</p>
          </div>
        )}
      </aside>
    </div>
  );
}
