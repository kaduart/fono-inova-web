import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  ChevronDown,
  Clock3,
  Heart,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import './PsicologiaInfantilTeste.css';

const WHATSAPP =
  'https://wa.me/5562992013573?text=Ol%C3%A1%2C%20gostaria%20de%20conversar%20sobre%20psicologia%20infantil.';

const sinais = [
  'Birras frequentes ou intensas',
  'Dificuldade para lidar com frustrações',
  'Mudanças de comportamento',
  'Desafios de atenção e concentração',
  'Dificuldade de convivência na escola',
];

const etapas = [
  {
    numero: '01',
    titulo: 'Uma conversa inicial',
    texto: 'Você conta o que tem observado e nossa equipe acolhe suas dúvidas.',
  },
  {
    numero: '02',
    titulo: 'Escuta e compreensão',
    texto: 'A psicóloga entende o contexto da criança e as necessidades da família.',
  },
  {
    numero: '03',
    titulo: 'Orientação para a família',
    texto: 'Vocês recebem clareza sobre os próximos passos e possibilidades de cuidado.',
  },
];

const duvidas = [
  {
    pergunta: 'Quando procurar uma psicóloga infantil?',
    resposta:
      'Quando mudanças de comportamento, emoções ou relações começam a preocupar a família, uma conversa com uma profissional pode ajudar a compreender o momento da criança e orientar os próximos passos.',
  },
  {
    pergunta: 'A primeira conversa é um diagnóstico?',
    resposta:
      'Não. A conversa inicial é um espaço de escuta e orientação. Qualquer avaliação acontece com cuidado, contexto e participação da família.',
  },
  {
    pergunta: 'Os pais participam do acompanhamento?',
    resposta:
      'Sim. A família faz parte do cuidado e recebe orientações compatíveis com cada situação, respeitando a criança e sua história.',
  },
  {
    pergunta: 'Como posso saber valores e horários?',
    resposta:
      'Nossa equipe informa disponibilidade, valores e como funciona o atendimento pelo WhatsApp, sem compromisso.',
  },
];

export default function PsicologiaInfantilTeste() {
  const [selecionados, setSelecionados] = useState([]);

  useEffect(() => {
    document.title = 'Psicologia Infantil em Anápolis | Fono Inova';
    return () => {
      document.title = 'Clínica Fono Inova';
    };
  }, []);

  function alternarSinal(sinal) {
    setSelecionados((atuais) =>
      atuais.includes(sinal)
        ? atuais.filter((item) => item !== sinal)
        : [...atuais, sinal]
    );
  }

  const mensagem = selecionados.length
    ? 'Ol%C3%A1%2C%20gostaria%20de%20conversar%20sobre%20psicologia%20infantil.%20Tenho%20d%C3%BAvidas%20sobre%20alguns%20comportamentos%20do%20meu%20filho.'
    : 'Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20psicologia%20infantil.';
  const whatsappSelecionado = 'https://wa.me/5562992013573?text=' + mensagem;

  return (
    <main className="psi-test">
      <header className="psi-header">
        <a className="psi-brand" href="/" aria-label="Fono Inova, página inicial">
          <img src="/images/logos/logo-clinica-fundo-branco.png" alt="Fono Inova" />
        </a>
        <nav className="psi-nav" aria-label="Navegação principal">
          <a href="#como-funciona">Como funciona</a>
          <a href="#duvidas">Dúvidas</a>
          <a className="psi-nav-cta" href={WHATSAPP} target="_blank" rel="noreferrer">
            <MessageCircle size={16} aria-hidden="true" />
            Conversar com a equipe
          </a>
        </nav>
      </header>

      <section className="psi-hero" aria-labelledby="psi-title">
        <div className="psi-hero-copy">
          <div className="psi-eyebrow"><span /> Psicologia infantil em Anápolis</div>
          <h1 id="psi-title">
            Entender o que seu filho sente <em>é um começo.</em>
          </h1>
          <p className="psi-lead">
            Um espaço de escuta para a criança e orientação para quem cuida.
            Converse com nossa equipe sobre o momento da sua família.
          </p>
          <div className="psi-hero-actions">
            <a className="psi-button psi-button-primary" href={WHATSAPP} target="_blank" rel="noreferrer">
              Falar com a equipe no WhatsApp <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="psi-text-link" href="#sinais">
              Ver sinais de atenção <ArrowDownRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="psi-trust">
            <span><ShieldCheck size={16} /> Atendimento acolhedor</span>
            <i />
            <span><MapPin size={16} /> Jundiaí, Anápolis</span>
          </div>
        </div>

        <div className="psi-hero-visual">
          <div className="psi-photo-frame">
            <img
              src="/images/clinica/real/sala-infantil-psicologia-anapolis.webp"
              alt="Espaço infantil da Clínica Fono Inova preparado para acolher crianças e famílias"
            />
            <div className="psi-photo-shade" />
            <div className="psi-photo-caption">
              <span className="psi-caption-icon"><Heart size={17} fill="currentColor" /></span>
              <span><strong>Um cuidado que começa pela escuta</strong><small>Para a criança. Para a família.</small></span>
            </div>
          </div>
          <div className="psi-floating-note">
            <span className="psi-note-star"><Star size={14} fill="currentColor" /></span>
            <span><strong>Presença e cuidado</strong><small>Em cada etapa da jornada</small></span>
          </div>
          <span className="psi-orbit psi-orbit-one" aria-hidden="true" />
          <span className="psi-orbit psi-orbit-two" aria-hidden="true" />
        </div>
      </section>

      <section className="psi-intro-strip" aria-label="Sobre o atendimento">
        <span><Sparkles size={17} /> Psicologia infantil</span>
        <p>Um olhar cuidadoso para emoções, comportamento e desenvolvimento.</p>
        <a href={WHATSAPP} target="_blank" rel="noreferrer">Tire suas dúvidas <ArrowRight size={15} /></a>
      </section>

      <section className="psi-signs section-wrap" id="sinais" aria-labelledby="psi-signs-title">
        <div className="psi-section-heading">
          <span className="psi-kicker">Um primeiro olhar</span>
          <h2 id="psi-signs-title">Alguma dessas situações faz parte da rotina?</h2>
          <p>Cada criança tem seu tempo. Marque o que chamou sua atenção e, se quiser, converse com a equipe.</p>
        </div>
        <div className="psi-signs-layout">
          <div className="psi-check-card">
            <div className="psi-check-card-head">
              <span className="psi-check-icon"><Heart size={18} /></span>
              <div><strong>Sinais que podem merecer atenção</strong><small>Esta lista é apenas um ponto de partida.</small></div>
            </div>
            <div className="psi-check-list">
              {sinais.map((sinal) => {
                const ativo = selecionados.includes(sinal);
                return (
                  <button
                    className={'psi-check-option' + (ativo ? ' is-selected' : '')}
                    type="button"
                    key={sinal}
                    aria-pressed={ativo}
                    onClick={() => alternarSinal(sinal)}
                  >
                    <span className="psi-checkbox">{ativo && <Check size={14} />}</span>
                    {sinal}
                  </button>
                );
              })}
            </div>
            <p className="psi-disclaimer">Reconhecer um sinal não significa um diagnóstico. Se algo preocupa você, vale conversar.</p>
            <a className="psi-inline-cta" href={whatsappSelecionado} target="_blank" rel="noreferrer">
              {selecionados.length ? 'Conversar sobre minhas dúvidas' : 'Conversar com a equipe'}
              <ArrowRight size={17} />
            </a>
          </div>
          <aside className="psi-signs-aside">
            <span className="psi-aside-number">“</span>
            <p>Você não precisa ter todas as respostas para dar o primeiro passo.</p>
            <span className="psi-aside-rule" />
            <small>A equipe está aqui para ouvir e orientar a família com respeito.</small>
          </aside>
        </div>
      </section>

      <section className="psi-process" id="como-funciona" aria-labelledby="psi-process-title">
        <div className="section-wrap">
          <div className="psi-section-heading psi-heading-light">
            <span className="psi-kicker">Com calma, um passo de cada vez</span>
            <h2 id="psi-process-title">Como começa o cuidado</h2>
            <p>Um processo claro, feito com acolhimento e participação da família.</p>
          </div>
          <div className="psi-steps">
            {etapas.map((etapa) => (
              <article className="psi-step" key={etapa.numero}>
                <span className="psi-step-number">{etapa.numero}</span>
                <span className="psi-step-line" />
                <h3>{etapa.titulo}</h3>
                <p>{etapa.texto}</p>
              </article>
            ))}
          </div>
          <a className="psi-button psi-button-light" href={WHATSAPP} target="_blank" rel="noreferrer">
            Quero entender melhor <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section className="psi-care section-wrap" aria-labelledby="psi-care-title">
        <div className="psi-care-copy">
          <span className="psi-kicker">Cuidado que considera a história</span>
          <h2 id="psi-care-title">A criança não é um comportamento. É uma história inteira.</h2>
          <p>
            Na Clínica Fono Inova, em Anápolis, a psicologia infantil acolhe a criança
            em seu contexto e também escuta quem cuida. O objetivo é compreender
            necessidades e construir orientações possíveis para o dia a dia.
          </p>
          <ul>
            <li><Check size={16} /> Escuta respeitosa da criança e da família</li>
            <li><Check size={16} /> Orientação clara sobre os próximos passos</li>
            <li><Check size={16} /> Atendimento integrado quando necessário</li>
          </ul>
          <a className="psi-text-link" href={WHATSAPP} target="_blank" rel="noreferrer">Conheça o atendimento <ArrowRight size={16} /></a>
        </div>
        <div className="psi-care-card">
          <div className="psi-care-art">
            <img src="/images/clinica/real/sala-espera-psicologa-anapolis.webp" alt="Ambiente tranquilo de acolhimento da clínica" loading="lazy" />
            <div className="psi-care-art-label"><Clock3 size={16} /> No tempo de cada família</div>
          </div>
          <div className="psi-care-card-foot">
            <span>Fono Inova <small>Integrar e transformar</small></span>
            <span className="psi-care-mark"><Heart size={18} /></span>
          </div>
        </div>
      </section>

      <section className="psi-faq section-wrap" id="duvidas" aria-labelledby="psi-faq-title">
        <div className="psi-faq-heading">
          <span className="psi-kicker">Pode perguntar</span>
          <h2 id="psi-faq-title">Dúvidas comuns das famílias</h2>
          <p>Se a sua pergunta não está aqui, nossa equipe pode ajudar.</p>
          <a className="psi-text-link" href={WHATSAPP} target="_blank" rel="noreferrer">Falar com a equipe <ArrowRight size={16} /></a>
        </div>
        <div className="psi-faq-list">
          {duvidas.map((duvida) => (
            <details key={duvida.pergunta}>
              <summary>{duvida.pergunta}<ChevronDown size={18} /></summary>
              <p>{duvida.resposta}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="psi-final-cta">
        <div className="psi-final-inner">
          <span className="psi-kicker">Estamos aqui para ouvir</span>
          <h2>Uma conversa pode trazer mais clareza para sua família.</h2>
          <p>Fale com a Clínica Fono Inova e entenda como funciona o atendimento em Anápolis.</p>
          <a className="psi-button psi-button-light" href={WHATSAPP} target="_blank" rel="noreferrer">
            <MessageCircle size={18} /> Conversar pelo WhatsApp <ArrowRight size={17} />
          </a>
          <small><MapPin size={14} /> Bairro Jundiaí · Anápolis, GO</small>
        </div>
      </section>

      <footer className="psi-footer">
        <a className="psi-brand" href="/" aria-label="Fono Inova, página inicial">
          <img src="/images/logos/logo-clinica-fundo-branco.png" alt="Fono Inova" />
        </a>
        <span>Clínica Fono Inova · Integrar e transformar</span>
        <a href="tel:+5562992013573">(62) 99201-3573</a>
      </footer>

      <a className="psi-mobile-cta" href={WHATSAPP} target="_blank" rel="noreferrer">
        <MessageCircle size={18} /> Conversar no WhatsApp
      </a>
    </main>
  );
}
