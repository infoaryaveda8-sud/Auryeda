import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, Calendar, Phone, MessageCircle } from 'lucide-react';
import './BlogPost.css';
import './CorsoAyurvedaTradizionale.css';

const intensiveCourses: { month: string; items: string[] }[] = [
  {
    month: 'Gennaio 2027',
    items: [
      '9-10 Gennaio, Linfodrenaggio Neerabhayangam',
      '16-17 Gennaio, Aromaterapia e Ayurveda',
      '23-24 Gennaio, Tutti tipi di Vasti, cataplasmi e impacchi.',
      '30-31 Gennaio, Massaggio Pranico, Pindaweda',
    ],
  },
  {
    month: 'Febbraio 2027',
    items: [
      '6-7 Febbraio, Linfodrenaggio Neerabhayangam',
      '13-14 Febbraio, Riflessologia Plantare Ayurvedica',
      '20-21 Febbraio, Aromaterapia e Ayurveda',
      '27-28 Febbraio, Nala e Nadi e Massaggio Kalahari coi Piedi',
    ],
  },
  {
    month: 'Marzo 2027',
    items: [
      '6-7 Marzo, Corso di Abhyangam base',
      '13-14 Marzo, Linfodrenaggio Neerabhayangam',
      '20-21 Marzo, Aromaterapia e Ayurveda',
    ],
  },
  {
    month: 'Aprile 2027',
    items: [
      '3-4 Aprile, Dosha Abhyangam 1',
      '10-11 Aprile, Aromaterapia e Ayurveda',
      '17-18 Aprile, Linfodrenaggio Neerabhayangam',
      '24-25 Aprile, Cucina Ayurveda',
    ],
  },
  {
    month: 'Maggio 2027',
    items: [
      '8-9 Maggio, Massaggio Pranico Udgarshan',
      '15-16 Maggio, Tutti tipi di Vasti, cataplasmi e impacchi.',
      '22-23 Maggio, Linfodrenaggio Neerabhayangam',
      '29-30 Maggio, Dosha Abhyangham Vata-Pitta-Kapha 2',
    ],
  },
  {
    month: 'Giugno 2027',
    items: [
      '5-6 Giugno, Linfodrenaggio Neerabhayangam',
      '12-13 Giugno, Shirodara',
      '19-20 Giugno, Aromaterapia e Ayurveda',
      '26-27 Giugno, Abhyangham',
    ],
  },
  {
    month: 'Luglio 2027',
    items: [
      '3-4 Luglio, Dosha Abhyangam 1',
      '10-11 Luglio, Linfodrenaggio Neerabhayangam',
      '17-18 Luglio, Aromaterapia e Ayurveda',
      '24-25 Luglio, Massaggio Pranico Udgharshan',
    ],
  },
  {
    month: 'Agosto 2027',
    items: [
      '31 Luglio - 1 Agosto, Linfodrenaggio Neerabhayangam',
      '7-8 Agosto, Aromaterapia e Ayurveda',
      '21-22 Agosto, Massaggio Pranico Udgharshan',
      '28-29 Agosto, Dosha Abhyangam 2',
    ],
  },
  {
    month: 'Settembre 2027',
    items: [
      '4-5 Settembre, Abhyangam base',
      '11-12 Settembre, Linfodrenaggio Neerabhayangam',
      '18-19 Settembre, Aromaterapia e Ayurveda',
      '25-26 Settembre, Riflexologia',
    ],
  },
  {
    month: 'Ottobre 2027',
    items: [
      '2-3 Ottobre, Massaggio Pranico e Pindasweda',
      '9-10 Ottobre, Linfodrenaggio Neerabhayangam',
      '16-17 Ottobre, Aromaterapia e Ayurveda',
      '23-24 Ottobre, Riflexologia',
      '30-31 Ottobre, Dosha Abhyangam 1',
    ],
  },
  {
    month: 'Novembre 2027',
    items: [
      '6-7 Novembre, Aromaterapia e Ayurveda',
      '13-14 Novembre, Linfodrenaggio Neerabhayangam',
      '20-21 Novembre, Punti Marma',
      '28-29 Novembre, Dosha Abhyangam 2',
    ],
  },
  {
    month: 'Dicembre 2027',
    items: [
      '4-5 Dicembre, Aromaterapia e Ayurveda',
      '11-12 Dicembre, Linfodrenaggio Neerabhayangam',
      '18-19 Dicembre, Erboristeria Ayurvedica',
    ],
  },
];

const CorsiIntensivi = () => {
  useEffect(() => {
    document.title = 'Corsi Intensivi (Milano) 2027 | ARYA VEDA';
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
          <span className="post-category-tag">Massaggio</span>
          <h1 className="post-main-title">Corsi Intensivi (Milano)</h1>
          <p className="cat-subtitle">Calendario 2027</p>
        </div>
      </header>

      <div className="container post-content-container">
        <div className="post-body">
          <section className="post-section">
            <p>
              Un corso dinamico e altamente pratico, studiato per padroneggiare le tecniche fondamentali dell'Ayurveda in breve tempo senza rinunciare alla qualità.
            </p>
          </section>

          <section className="post-section">
            <div className="cat-calendari">
              {intensiveCourses.map((group) => (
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

export default CorsiIntensivi;
