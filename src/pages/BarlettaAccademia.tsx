import { DettaglioView } from './CorsoDettaglio';
import { barlettaDetail, barlettaImg } from '../data/barletta';

const BarlettaAccademia = () => (
  <DettaglioView
    category="Accademia Ayurveda · Barletta"
    title="Accademia Ayurveda Barletta"
    img={barlettaImg}
    detail={barlettaDetail}
    backTo="/accademia"
    backLabel="Torna all'Accademia Ayurveda"
  />
);

export default BarlettaAccademia;
