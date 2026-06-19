import { useEffect } from 'react';

export default function NewsModal({ article, onClose }) {
  // Close on Escape key
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!article) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <article className="modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Hero image */}
        <div className="modal-img">
          <img src={article.img} alt={article.title} />
          <div className="modal-img-overlay" />
          <button className="modal-close" onClick={onClose} aria-label="Close article">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="4" y1="4" x2="16" y2="16" />
              <line x1="16" y1="4" x2="4" y2="16" />
            </svg>
          </button>
          <div className="modal-header-text">
            <span className="news-tag">{article.tag}</span>
            <h2>{article.title}</h2>
          </div>
        </div>

        {/* Meta */}
        <div className="modal-meta">
          <span className="modal-date">{article.date}</span>
          <span className="modal-dot">·</span>
          <span className="modal-author">{article.author}</span>
          <span className="modal-dot">·</span>
          <span className="modal-read">{article.readTime}</span>
        </div>

        {/* Body */}
        <div className="modal-body">
          {article.body.map((block, i) => {
            if (block.type === 'paragraph') return <p key={i}>{block.text}</p>;
            if (block.type === 'heading')   return <h3 key={i}>{block.text}</h3>;
            if (block.type === 'quote')     return (
              <blockquote key={i} className="modal-quote">{block.text}</blockquote>
            );
            return null;
          })}
        </div>
      </article>
    </div>
  );
}
