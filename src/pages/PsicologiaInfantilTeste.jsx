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
import SEO from '../components/SEO.jsx';
import { schemaBaseLocalBusiness, schemaPsicologiaAnapolis } from '../schemas/clinicaSchemas.js';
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
  {
    pergunta: 'Psicólogo infantil em Anápolis pode ajudar com birras e comportamento?',
    resposta: 'A psicologia infantil pode ajudar a família a compreender mudanças de comportamento, emoções e relações. A orientação considera o contexto da criança e não substitui uma avaliação individual.',
  },
  {
    pergunta: 'A psicologia acompanha crianças com TDAH ou autismo?',
    resposta: 'A psicologia pode fazer parte do acompanhamento emocional e comportamental. As necessidades de cada criança são compreendidas em conjunto com a família e, quando indicado, com outros profissionais.',
  },
  {
    pergunta: 'Qual a diferença entre psicóloga infantil e neuropediatra?',
    resposta: 'A psicóloga atua no cuidado psicológico e no comportamento. O neuropediatra é médico e avalia aspectos do desenvolvimento e da saúde neurológica. A equipe pode orientar a família sobre o caminho adequado.',
  },
  {
    pergunta: 'A Clínica Fono Inova atende crianças e adolescentes?',
    resposta: 'A página de Psicologia Infantil da Fono Inova orienta famílias de crianças e adolescentes em Anápolis. Converse com a equipe para confirmar se o atendimento é adequado à sua necessidade.',
  },
  {
    pergunta: 'Como começar o atendimento de psicologia infantil em Anápolis?',
    resposta: 'Entre em contato com a equipe pelo WhatsApp. A conversa inicial ajuda a entender a dúvida da família, explicar como funciona o atendimento e informar horários e valores.',
  },
];

export default function PsicologiaInfantilTeste() {
  const [selecionados, setSelecionados] = useState([]);

  useEffect(() => {
    const previousTitle = document.title;
    const existingRobots = document.querySelector('meta[name="robots"]');
    const previousRobotsContent = existingRobots?.getAttribute('content');
    const robots = existingRobots || document.createElement('meta');

    document.title = 'Psicologia Infantil em Anápolis | Fono Inova';
    robots.setAttribute('name', 'robots');
    robots.setAttribute('content', 'noindex, nofollow');
    if (!existingRobots) document.head.appendChild(robots);

    return () => {
      document.title = previousTitle;
      if (existingRobots && previousRobotsContent) {
        existingRobots.setAttribute('content', previousRobotsContent);
      } else {
        robots.remove();
      }
    };
  }, []);

  const schemaFAQ = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: duvidas.map((duvida) => ({
      '@type': 'Question',
      name: duvida.pergunta,
      acceptedAnswer: { '@type': 'Answer', text: duvida.resposta },
    })),
  };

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
      <SEO
        title="Psicologia Infantil em Anápolis | Psicólogo e Psicóloga | Fono Inova"
        description="Psicologia infantil em Anápolis para comportamento, emoções e desenvolvimento. Conheça o atendimento da Clínica Fono Inova no bairro Jundiaí."
        keywords="psicologia infantil em Anápolis, psicólogo infantil, psicóloga infantil, comportamento infantil, birra, atenção e emoções"
        image="/images/clinica/real/sala-infantil-psicologia-anapolis.webp"
        url="https://www.clinicafonoinova.com.br/psicologia-infantil-anapolis"
        type="website"
        schema={[schemaBaseLocalBusiness, schemaPsicologiaAnapolis, schemaFAQ]}
      />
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

      <section className="psi-seo-local" aria-labelledby="psi-seo-local-title">
        <div className="psi-seo-inner">
          <span className="psi-kicker">Informação para a família</span>
          <h2 id="psi-seo-local-title">Psicólogo e psicóloga infantil em Anápolis, no bairro Jundiaí</h2>
          <p>
            Se você procura <strong>psicologia infantil em Anápolis</strong>, a Clínica Fono Inova
            oferece atendimento em uma equipe multidisciplinar. Psicologia, fonoaudiologia,
            terapia ocupacional e neuropediatria podem conversar entre si quando a situação
            da criança pede diferentes olhares. A família recebe orientação para entender
            possibilidades de cuidado sem reduzir a criança a um rótulo.
          </p>
          <div className="psi-seo-columns">
            <article>
              <h3>O que a psicologia infantil pode ajudar a compreender</h3>
              <p>
                Emoções, comportamento e relações mudam ao longo da infância. Uma conversa
                profissional pode ser útil quando a família percebe birras frequentes,
                dificuldade para lidar com frustrações, ansiedade, medos, timidez intensa,
                baixa autoestima, desafios de atenção ou dificuldades de convivência na escola.
              </p>
              <p>
                Mudanças importantes na vida familiar — como separação, luto ou a chegada de
                um irmão — também podem mobilizar a criança. A avaliação considera idade,
                história, rotina e contexto, em vez de interpretar um sinal isoladamente.
              </p>
            </article>
            <article>
              <h3>Como começa o atendimento de psicologia infantil</h3>
              <p>
                O primeiro passo é ouvir a família e compreender o motivo da procura. Com essas
                informações, a psicóloga explica as possibilidades de acompanhamento e combina
                os próximos passos com os responsáveis. O trabalho pode envolver atividades
                adequadas à idade e orientação à família, conforme a necessidade identificada.
              </p>
              <p>
                A psicologia não substitui avaliações médicas ou de outras áreas. Quando a
                história indicar que outro olhar pode ajudar, a equipe conversa com a família
                sobre encaminhamentos, incluindo neuropediatria ou avaliação neuropsicológica.
              </p>
            </article>
            <article>
              <h3>Para crianças com diagnóstico e para famílias em busca de orientação</h3>
              <p>
                A família pode procurar orientação mesmo sem um diagnóstico. Se a criança já
                tem diagnóstico de TEA, TDAH ou outra condição, a psicologia pode compor o
                cuidado emocional e comportamental, em diálogo com os responsáveis e com a
                equipe envolvida no acompanhamento.
              </p>
              <p>
                A conversa inicial não fecha diagnósticos nem presume uma causa. Ela ajuda a
                organizar as dúvidas da família e a entender qual pode ser o próximo passo.
              </p>
            </article>
            <article>
              <h3>Atendimento em Anápolis, no Jundiaí</h3>
              <p>
                A Clínica Fono Inova fica na Avenida Minas Gerais, 405, bairro Jundiaí,
                Anápolis — GO. O atendimento acontece de segunda a sexta, das 8h às 19h,
                com horário marcado. Pelo WhatsApp, a equipe informa valores, disponibilidade
                e como funciona a psicologia infantil.
              </p>
              <a className="psi-inline-cta" href={WHATSAPP} target="_blank" rel="noreferrer">
                Consultar horários e valores <ArrowRight size={17} />
              </a>
            </article>
          </div>
          <div className="psi-seo-note">
            <ShieldCheck size={18} />
            <p>Conteúdo informativo: sinais de comportamento não confirmam diagnóstico. A avaliação considera cada criança e sua história.</p>
          </div>
        </div>
      </section>

      <section className="psi-related section-wrap" aria-labelledby="psi-related-title">
        <div className="psi-related-head">
          <span className="psi-kicker">Cuidado integrado em Anápolis</span>
          <h2 id="psi-related-title">Outras áreas que podem fazer parte da conversa</h2>
        </div>
        <div className="psi-related-grid">
          <a href="/fonoaudiologia-anapolis"><strong>Fonoaudiologia infantil</strong><span>Fala, linguagem e comunicação</span><ArrowRight size={17} /></a>
          <a href="/terapia-ocupacional-anapolis"><strong>Terapia ocupacional</strong><span>Autonomia e participação no dia a dia</span><ArrowRight size={17} /></a>
          <a href="/neuropediatra-anapolis"><strong>Neuropediatria</strong><span>Avaliação médica do desenvolvimento</span><ArrowRight size={17} /></a>
          <a href="/avaliacao-neuropsicologica-anapolis"><strong>Avaliação neuropsicológica</strong><span>Compreensão de cognição e aprendizagem</span><ArrowRight size={17} /></a>
          <a href="/autismo-anapolis"><strong>Autismo (TEA)</strong><span>Informações e caminhos de cuidado</span><ArrowRight size={17} /></a>
          <a href="/tdah-anapolis"><strong>TDAH infantil</strong><span>Conheça a página sobre TDAH</span><ArrowRight size={17} /></a>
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
