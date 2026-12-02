import { lazy, Suspense } from 'react';
import ConvenioInteresse from '../components/ConvenioInteresse';
import { CONVENIOS_STATUS } from '../data/conveniosStatus';

// IPASGO ativo desde 02/12/2026: mostra a LP completa (IpasgoAnapolisLP.tsx).
// Cobertura confirmada pelo Kadu: fonoaudiologia, psicologia infantil, terapia ocupacional e fisioterapia (neuro só particular).
const IpasgoAnapolisLP = lazy(() => import('./IpasgoAnapolisLP'));

const IpasgoAnapolis = () =>
  CONVENIOS_STATUS.ipasgo === 'ativo' ? (
    <Suspense fallback={null}>
      <IpasgoAnapolisLP />
    </Suspense>
  ) : (
    <ConvenioInteresse nome="IPASGO" slug="ipasgo" path="/convenio-ipasgo-anapolis" />
  );

export default IpasgoAnapolis;
