import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import ChiSiamo from './pages/ChiSiamo';
import CorsiViaggi from './pages/CorsiViaggi';
import CorsoDettaglio from './pages/CorsoDettaglio';
import AccademiaAyurveda from './pages/AccademiaAyurveda';
import CorsoAyurvedaTradizionale from './pages/CorsoAyurvedaTradizionale';
import HathaYoga from './pages/HathaYoga';
import CorsiIntensivi from './pages/CorsiIntensivi';
import ConsulenzaAyurvedica from './pages/ConsulenzaAyurvedica';
import QiGong from './pages/QiGong';
import Milano from './pages/Milano';
import BarlettaAccademia from './pages/BarlettaAccademia';
import ReggioEmilia from './pages/locations/ReggioEmilia';
import OperatoreOnline from './pages/OperatoreOnline';
import FormazioneSwastya from './pages/FormazioneSwastya';
import VisiteTerapie from './pages/VisiteTerapie';
import ConsultiSadbhawna from './pages/ConsultiSadbhawna';
import TrattamentiAyurveda from './pages/TrattamentiAyurveda';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';
import PrakritiTest from './pages/PrakritiTest';
import PrivacyPolicy from './pages/PrivacyPolicy';
import WhatsAppButton from './components/WhatsAppButton';
import './App.css';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chi-siamo" element={<ChiSiamo />} />
          <Route path="/corsi-viaggi" element={<CorsiViaggi />} />
          <Route path="/corsi-viaggi/corsi-qi-gong" element={<QiGong />} />
          <Route path="/corsi-viaggi/:slug" element={<CorsoDettaglio />} />
          <Route path="/corso-ayurveda-tradizionale" element={<CorsoAyurvedaTradizionale />} />
          <Route path="/hatha-yoga-nidra" element={<HathaYoga />} />
          <Route path="/corsi-intensivi-milano" element={<CorsiIntensivi />} />
          <Route path="/consulenza-ayurvedica" element={<ConsulenzaAyurvedica />} />
          <Route path="/accademia" element={<AccademiaAyurveda />} />
          <Route path="/milano" element={<Milano />} />
          <Route path="/reggio-emilia" element={<ReggioEmilia />} />
          <Route path="/barletta" element={<BarlettaAccademia />} />
          <Route path="/operatore-online" element={<OperatoreOnline />} />
          <Route path="/formazione-swastya" element={<FormazioneSwastya />} />
          <Route path="/visite-terapie" element={<VisiteTerapie />} />
          <Route path="/consulti-sadbhawna" element={<ConsultiSadbhawna />} />
          <Route path="/trattamenti-ayurveda" element={<TrattamentiAyurveda />} />
          <Route path="/prakriti-test" element={<PrakritiTest />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/perche-ayurveda-e-importante-nella-nostra-vita" element={<BlogPost />} />
          <Route path="/open-day-ayurveda-milano-22-novembre-2026" element={<BlogPost />} />
          <Route path="/open-day-ayurveda-milano" element={<BlogPost />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        </Routes>
        <WhatsAppButton />
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
