import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, Calendar, Phone, MessageCircle } from 'lucide-react';
import './BlogPost.css';
import './CorsoAyurvedaTradizionale.css';

const consultDates: { month: string; items: string[] }[] = [
  {
    month: 'Dicembre 2026',
    items: [
      '10 Dicembre',
      '17 Dicembre',
      '21 Dicembre',
    ],
  },
  {
    month: 'Febbraio 2027',
    items: [
      '4 Febbraio, Deha Yoga Vi',
      '11 Febbraio',
      '18 Febbraio',
      '25 Febbraio',
    ],
  },
  {
    month: 'Marzo 2027',
    items: [
      '4 Marzo',
      '11 Marzo',
      '18 Marzo',
      '25 Marzo',
    ],
  },
  {
    month: 'Aprile 2027',
    items: [
      '1 Aprile',
      '8 Aprile',
      '15 Aprile',
      '22 Aprile',
      '29 Aprile',
    ],
  },
  {
    month: 'Maggio 2027',
    items: [
      '6 Maggio',
      '13 Maggio',
      '20 Maggio',
      '27 Maggio',
    ],
  },
  {
    month: 'Giugno 2027',
    items: [
      '3 Giugno',
      '10 Giugno',
      '17 Giugno',
      '24 Giugno',
    ],
  },
  {
    month: 'Luglio 2027',
    items: [
      '1 Luglio',
      '8 Luglio',
      '15 Luglio',
      '19 Luglio',
    ],
  },
  {
    month: 'Settembre 2027',
    items: [
      '9 Settembre',
      '16 Settembre',
      '23 Settembre',
      '30 Settembre',
    ],
  },
  {
    month: 'Ottobre 2027',
    items: [
      '7 Ottobre',
      '14 Ottobre',
      '21 Ottobre',
      '28 Ottobre',
    ],
  },
  {
    month: 'Novembre 2027',
    items: [
      '4 Novembre',
      '11 Novembre',
      '18 Novembre',
      '25 Novembre',
    ],
  },
  {
    month: 'Dicembre 2027',
    items: [
      '2 Dicembre',
      '9 Dicembre',
      '16 Dicembre',
    ],
  },
];

const ConsulenzaAyurvedica = () => {
  useEffect(() => {
    document.title = 'Consulenza Ayurvedica – Calendario | ARYA VEDA';
  }, []);

  return (
    <article className="blog-post-page animate-fade-in-up">
      <div className="post-breadcrumbs-bar">
        <div className="container">
          <Link to="/" className="back-to-blog-link">
            <ChevronLeft size={16} /> Torna alla Home
          </Link>
        </div>
      </div>

      <header className="post-header">
        <div className="container post-header-container">
          <span className="post-category-tag">Salute & Benessere</span>
          <h1 className="post-main-title">Consulenza Ayurvedica</h1>
          <p className="cat-subtitle">Calendario Dicembre 2026 – Dicembre 2027</p>
        </div>
      </header>

      <div className="container post-content-container">
        <div className="post-body">
          <section className="post-section">
            <p>
              Trattamenti benessere con operatori certificati e consulti personalizzati dal Dr. Bhardwaj, Vaidya della tradizione Ayurveda indiana.
            </p>
          </section>

          <section className="post-section">
            <div className="cat-calendari">
              {consultDates.map((group) => (
                <div className="cat-cal-card" key={group.month}>
                  <h3>{group.month}</h3>
                  <ol>
                    {group.items.map((item) => (
                      <li key={item} style={{ alignItems: 'flex-start' }}>
                        <Calendar size={14} style={{ flexShrink: 0, marginTop: 4 }} /> {item}
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </section>

          <section className="post-section">
            <div className="event-info-box">
              <div className="event-contact-block" style={{ marginTop: 0 }}>
                <h4>Per informazioni</h4>
                <div className="event-contact-links">
                  <a href="tel:+393405865469" className="event-contact-pill">
                    <Phone size={16} /> 3405865469
                  </a>
                  <a href="https://wa.me/393405865469" target="_blank" rel="noopener noreferrer" className="event-contact-pill whatsapp-pill">
                    <MessageCircle size={16} /> WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
};

export default ConsulenzaAyurvedica;
