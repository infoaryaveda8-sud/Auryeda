import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import './CorsiViaggi.css';
import { eventiData } from '../data/corsiViaggi';

const categories = ['Tutti', 'Corsi', 'Viaggi', 'Ritiri', 'Yoga'];

const CorsiViaggi = () => {
  const [activeCategory, setActiveCategory] = useState('Tutti');
  const [filteredEventi, setFilteredEventi] = useState(eventiData);

  useEffect(() => {
    if (activeCategory === 'Tutti') {
      setFilteredEventi(eventiData);
    } else {
      setFilteredEventi(eventiData.filter(e => e.category === activeCategory));
    }
  }, [activeCategory]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.cv-reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [filteredEventi]);

  return (
    <div className="corsi-viaggi-page">
      {/* Page Header (No big banner, just elegant title area) */}
      <section className="cv-header-section">
        <div className="container cv-header-content">
          <span className="cv-eyebrow cv-reveal">Formazione & Esperienze</span>
          <h1 className="cv-title cv-reveal">Corsi & Viaggi in India 2026/2027</h1>
          <p className="cv-subtitle cv-reveal">
            Scopri i nostri programmi formativi, i ritiri spirituali e i viaggi trasformativi nella terra madre dell'Ayurveda.
          </p>
          <div className="cv-divider cv-reveal" />
        </div>
      </section>

      {/* Filter Section */}
      <section className="cv-filters-section container">
        <div className="cv-filters-wrap cv-reveal">
          {categories.map((cat) => (
            <button 
              key={cat}
              className={`cv-filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid Section */}
      <section className="cv-grid-section container">
        <div className="cv-grid">
          {filteredEventi.map((evento, index) => {
            const cardStyle = { transitionDelay: `${(index % 3) * 100}ms`, textDecoration: 'none', color: 'inherit', display: 'block' };
            const content = (
              <>
              <div className="cv-card-img-wrap">
                <img src={evento.img} alt={evento.title} className="cv-card-img" />
                <div className="cv-card-badge">{evento.category}</div>
              </div>
              <div className="cv-card-body">
                <div className="cv-card-meta">
                  {evento.date && (
                    <span className="cv-meta-item">
                      <Calendar size={14} />
                      {evento.date}
                    </span>
                  )}
                  <span className="cv-meta-item">
                    <MapPin size={14} />
                    {evento.location}
                  </span>
                </div>
                <h3 className="cv-card-title">{evento.title}</h3>
                {evento.desc && <p className="cv-card-desc">{evento.desc}</p>}
                <div className="cv-card-link">
                  Scopri di più <ArrowRight size={16} className="cv-arrow-icon" />
                </div>
              </div>
              </>
            );
            return (
              <Link
                to={evento.route || `/corsi-viaggi/${evento.slug}`}
                className="cv-card cv-reveal"
                key={evento.id}
                style={cardStyle}
              >
                {content}
              </Link>
            );
          })}
        </div>
        
        {filteredEventi.length === 0 && (
          <div className="cv-empty-state">
            Nessun evento trovato in questa categoria.
          </div>
        )}
      </section>
    </div>
  );
};

export default CorsiViaggi;
