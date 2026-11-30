import { useLang } from '../context/LanguageContext.jsx';
import { Landmark, ArrowRight, Scale } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  schemeKannada,
  schemeCategoryKannada,
  schemeLevelKannada,
} from '../data/schemeKannada.js';

export function SchemeCard({ scheme, onCompare, selected = false }) {
  const { t, lang } = useLang();
  const kn = lang === 'kn' ? schemeKannada[scheme.id] : null;
  return (
    <article className="scheme-card">
      <div className="card-top">
        <span className="category-pill">
          {kn ? schemeCategoryKannada[scheme.category] : scheme.category}
        </span>
        <span className="level-label">
          <Landmark size={14} />
          {kn ? schemeLevelKannada[scheme.governmentLevel] : scheme.governmentLevel}
        </span>
      </div>
      <h3>{kn?.name || scheme.name}</h3>
      <p>{kn?.description || scheme.description}</p>
      <div className="card-actions">
        <Link className="text-link" to={`/schemes/${scheme.id}`}>
          {t.details}
          <ArrowRight size={16} />
        </Link>
        <button
          className={selected ? 'compare-toggle selected' : 'compare-toggle'}
          onClick={() => onCompare(scheme.id)}
        >
          <Scale size={15} />
          {selected ? t.compareRemove : t.compareAdd}
        </button>
      </div>
    </article>
  );
}
