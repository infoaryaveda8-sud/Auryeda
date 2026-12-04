import { useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ChevronLeft, Phone, MessageCircle, Mail, FileText, CheckCircle2, Info } from 'lucide-react';
import { getEventoBySlug, type Dettaglio } from '../data/corsiViaggi';
import './BlogPost.css';
import './CorsoAyurvedaTradizionale.css';
import './CorsoDettaglio.css';

interface DettaglioViewProps {
  category: string;
  title: string;
  img: string;
  detail: Dettaglio;
  backTo: string;
  backLabel: string;
}

/** Paragraph strings starting with "**" are rendered bold. */
const renderParagraph = (p: string, key: number) =>
  p.startsWith('**') ? <p key={key}><strong>{p.slice(2)}</strong></p> : <p key={key}>{p}</p>;

export const DettaglioView = ({ category, title, img, detail: d, backTo, backLabel }: DettaglioViewProps) => {
  useEffect(() => {
    document.title = `${title} | ARYA VEDA`;
  }, [title]);

  return (
    <article className="blog-post-page animate-fade-in-up">
      <div className="post-breadcrumbs-bar">
        <div className="container">
          <Link to={backTo} className="back-to-blog-link">
            <ChevronLeft size={16} /> {backLabel}
          </Link>
        </div>
      </div>

      <header className="post-header">
        <div className="container post-header-container">
          <span className="post-category-tag">{category}</span>
          <h1 className="post-main-title">{d.pageTitle || title}</h1>
          <p className="cat-subtitle">{d.subtitle}</p>
        </div>
      </header>

      <div className="post-featured-image-wrapper">
        <img src={img} alt={title} className="post-featured-image" />
      </div>

      <div className="container post-content-container">
        <div className="post-body">
          <section className="post-section">
            {d.facts.length > 0 && (
            <div className="event-info-box cd-facts-box">
              <div className="cd-facts">
                {d.facts.map((f) => (
                  <div className="cd-fact" key={f.label}>
                    <strong>{f.label}</strong>
                    <p>{f.value}</p>
                  </div>
                ))}
              </div>
            </div>
            )}
            {d.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>

          {d.sections.map((s, idx) => (
            <section className="post-section" key={s.title || s.subtitle || idx}>
              {s.title && <h2>{s.title}</h2>}
              {s.subtitle && <h3 className="cd-subheading">{s.subtitle}</h3>}
              {!s.title && s.highlight && <div className="dosha-highlight-card"><p>{s.highlight}</p></div>}
              {s.paragraphs?.map(renderParagraph)}
              {s.days && (
                <ol className="cd-timeline">
                  {s.days.map((day) => (
                    <li key={day.label} className="cd-timeline-item">
                      <span className="cd-timeline-label">{day.label}</span>
                      <h3>{day.title}</h3>
                      {day.text?.split('\n').map((t, i) => <p key={i}>{t}</p>)}
                    </li>
                  ))}
                </ol>
              )}
              {s.list && (
                <ul className="benefits-checklist">
                  {s.list.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={20} className="check-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {s.title && s.highlight && <div className="dosha-highlight-card"><p>{s.highlight}</p></div>}
            </section>
          ))}

          {d.gallery && d.gallery.length > 0 && (
            <section className="post-section">
              {d.gallery.map((src, i) => (
                <img key={i} src={src} alt={`${title} ${i + 1}`} className="post-featured-image" style={{ borderRadius: '14px', marginBottom: '1rem' }} />
              ))}
            </section>
          )}

          {d.note && (
            <section className="post-section">
              <div className="cd-note">
                <Info size={20} />
                <p>{d.note}</p>
              </div>
            </section>
          )}

          <section className="post-section">
            <div className="event-info-box">
              <div className="event-contact-block" style={{ marginTop: 0 }}>
                <h4>Per informazioni e iscrizioni</h4>
                <div className="event-contact-links">
                  <a href={`tel:${d.contact.phone}`} className="event-contact-pill">
                    <Phone size={16} /> {d.contact.phoneLabel}
                  </a>
                  {d.contact.extraPhone && (
                    <a href={`tel:${d.contact.extraPhone}`} className="event-contact-pill">
                      <Phone size={16} /> {d.contact.extraPhoneLabel}
                    </a>
                  )}
                  {d.contact.whatsapp && (
                    <a href={`https://wa.me/${d.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="event-contact-pill whatsapp-pill">
                      <MessageCircle size={16} /> WhatsApp
                    </a>
                  )}
                  {d.contact.email && (
                    <a href={`mailto:${d.contact.email}`} className="event-contact-pill">
                      <Mail size={16} /> {d.contact.email}
                    </a>
                  )}
                  {d.pdf && (
                    <a href={d.pdf} target="_blank" rel="noopener noreferrer" className="event-contact-pill">
                      <FileText size={16} /> Scarica il programma (PDF)
                    </a>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
};

const CorsoDettaglio = () => {
  const { slug } = useParams();
  const evento = getEventoBySlug(slug);
  if (!evento || !evento.detail) return <Navigate to="/corsi-viaggi" replace />;
  return (
    <DettaglioView
      category={evento.category}
      title={evento.title}
      img={evento.img}
      detail={evento.detail}
      backTo="/corsi-viaggi"
      backLabel="Torna a Corsi & Viaggi"
    />
  );
};

export default CorsoDettaglio;
