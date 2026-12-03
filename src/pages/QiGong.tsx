import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, Calendar, Phone, MessageCircle } from 'lucide-react';
import imgMichelangelo from '../assets/image-27-01-22-18-28-e1645054300407.jpg';
import './BlogPost.css';
import './CorsoAyurvedaTradizionale.css';
import './HathaYoga.css';

const giorni = ['Lunedì', 'Venerdì'];

const QiGong = () => {
  useEffect(() => {
    document.title = 'Corsi di Qi-Gong con Michelangelo Vicenti | ARYA VEDA';
  }, []);

  return (
    <article className="blog-post-page animate-fade-in-up">
      <div className="post-breadcrumbs-bar">
        <div className="container">
          <Link to="/corsi-viaggi" className="back-to-blog-link">
            <ChevronLeft size={16} /> Torna a Corsi & Viaggi
          </Link>
        </div>
      </div>

      <header className="post-header">
        <div className="container post-header-container">
          <span className="post-category-tag">Corsi</span>
          <h1 className="post-main-title">Corsi di Qi-Gong 2026/2027</h1>
          <p className="cat-subtitle">Disciplina e salute in perfetta sintonia: pratica zen marziale per l’energia vitale</p>
        </div>
      </header>

      <div className="container post-content-container">
        <div className="post-body">
          <section className="post-section">
            <div className="hy-teacher">
              <img src={imgMichelangelo} alt="Michelangelo Vicenti, docente di Qi-Gong" className="hy-teacher-img" />
              <div>
                <h2>Michelangelo Vicenti</h2>
                <p>
                  <strong>Docente nazionale di massaggio ayurvedico • Operatore Tecnico del Benessere in Ayurveda • Esperto di arti marziali cinesi</strong>
                </p>
              </div>
            </div>

            <p>
              Con un’esperienza decennale nelle discipline bionaturali e corporee, Michelangelo Vicenti è docente nazionale di massaggio ayurvedico e trattamenti della tradizione ayurvedica indiana.
            </p>
            <p>
              All’interno della scuola insegna, affianca e divulga i principi dell’Ayurveda attraverso percorsi formativi rivolti sia agli allievi di terapia del massaggio ayurvedico sia agli operatori del settore delle medicine complementari, unendo rigore tecnico e attenzione alla pratica sul campo.
            </p>
            <p>
              È Operatore Tecnico di Ayurveda Tradizionale riconosciuto CSEN (Ente di promozione sportiva del CONI) per meriti ed esperienza. Accanto al percorso ayurvedico coltiva da anni la passione per le arti marziali cinesi ed è docente accreditato di Qigong, integrando ascolto corporeo, centratura ed equilibrio energetico nel proprio metodo didattico.
            </p>
          </section>

          <section className="post-section">
            <h2>Il Qigong: l’antica arte taoista per coltivare l’energia vitale</h2>
            <p>
              Il Qigong (o Chi Kung) è una delle discipline più antiche e affascinanti della tradizione cinese. Il suo nome racchiude l’intera filosofia della pratica: <strong>Qi</strong> significa soffio vitale, energia, respiro che anima ogni cosa, mentre <strong>Gong</strong> indica il lavoro costante, la dedizione, l’abilità coltivata nel tempo. Praticare Qigong significa quindi imparare a riconoscere, nutrire e far circolare armoniosamente la propria energia vitale attraverso l’unione di movimento lento, respiro consapevole e presenza mentale.
            </p>
            <p>
              Le origini del Qigong affondano nella Cina arcaica, oltre tremila anni fa, intrecciandosi con lo sciamanesimo, la filosofia taoista e i principi della Medicina Tradizionale Cinese. Per i maestri taoisti, l’essere umano non è separato dalla natura, ma ne è un microcosmo: così come l’acqua dei fiumi deve scorrere libera per non ristagnare, anche il Qi nel corpo ha bisogno di fluidità per mantenere salute, lucidità ed equilibrio emotivo. Nel corso dei secoli questa disciplina si è sviluppata e arricchita integrando tre diverse anime: quella taoista, orientata alla longevità, alla trasformazione interiore e all’armonia con i cicli naturali e i Cinque Elementi; quella medica, nata per prevenire gli squilibri, sciogliere i blocchi nei meridiani energetici e sostenere la vitalità degli organi interni; e quella marziale, utilizzata per radicare il corpo, sviluppare forza elastica e concentrare l’intenzione. Dalle antichissime sequenze del Daoyin, documentate già su rotoli di seta del II secolo a.C., passando per il Gioco dei Cinque Animali ideato dal medico Hua Tuo fino agli Otto Pezzi di Broccato (Baduanjin), queste forme continuano ancora oggi a essere praticate in tutto il mondo per la loro eleganza e completezza.
            </p>
            <p>
              Nel Qigong non si ricerca lo sforzo muscolare né la competizione: il movimento nasce dal centro del corpo, è morbido, circolare e guidato dal respiro. Questa qualità del gesto produce benefici profondi e progressivi su più livelli. Sul piano fisico e posturale scioglie le rigidità articolari, migliora l’equilibrio, la coordinazione e la percezione dello spazio, distendendo le tensioni profonde di collo, spalle e schiena. Sul piano respiratorio ed energetico amplia la capacità polmonare, favorisce il rilassamento del diaframma e contrasta la stanchezza cronica, stimolando secondo la Medicina Tradizionale Cinese la libera circolazione di Qi e sangue lungo i meridiani e restituendo un senso di energia pulita e stabile. Allo stesso tempo calma il sistema nervoso, riduce lo stress e l’ansia, migliora la qualità del sonno e aiuta a ritrovare centratura e chiarezza mentale.
            </p>
            <p>
              Uno degli aspetti più preziosi del Qigong è la sua straordinaria accessibilità, che lo rende una pratica davvero adatta a tutti. A differenza di molte attività fisiche che richiedono prestazioni atletiche, forza o particolare flessibilità di partenza, il Qigong si adatta alla persona e non viceversa. Può essere praticato a ogni età, dai giovani che cercano concentrazione e gestione dello stress fino agli adulti e agli anziani che desiderano mantenere mobilità, stabilità e benessere articolare. Inoltre si adatta a ogni condizione fisica, poiché le sequenze possono essere eseguite in piedi, in forma ridotta o persino da seduti, modulando l’ampiezza dei movimenti senza mai forzare. Non è richiesta alcuna esperienza precedente né la conoscenza della filosofia orientale: basta concedersi uno spazio di ascolto, lasciando che il respiro e il gesto ritrovino gradualmente il loro ritmo naturale.
            </p>
          </section>

          <section className="post-section">
            <h2>Giorni dei corsi</h2>
            <div className="cat-calendari">
              {giorni.map((g) => (
                <div className="cat-cal-card" key={g}>
                  <h3>{g}</h3>
                  <ol>
                    <li>
                      <Calendar size={14} /> Ogni {g.toLowerCase()}
                    </li>
                  </ol>
                </div>
              ))}
            </div>
            <div className="dosha-highlight-card">
              <h3>Contatta Michelangelo per orari e iscrizioni.</h3>
            </div>
          </section>

          <section className="post-section">
            <div className="event-info-box">
              <div className="event-contact-block" style={{ marginTop: 0 }}>
                <h4>Per informazioni – Michelangelo</h4>
                <div className="event-contact-links">
                  <a href="tel:+393928191230" className="event-contact-pill">
                    <Phone size={16} /> 3928191230
                  </a>
                  <a href="https://wa.me/393928191230" target="_blank" rel="noopener noreferrer" className="event-contact-pill whatsapp-pill">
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

export default QiGong;
