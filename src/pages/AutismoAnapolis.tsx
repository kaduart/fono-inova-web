import { AlertTriangle, Brain, CheckCircle2, Heart, MessageCircle } from 'lucide-react';
import AlertSigns from '../components/premium/AlertSigns';
import GoogleReviews from '../components/premium/GoogleReviews';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import Layout from '../components/Layout/index.jsx';
import TypewriterText from '../components/TypewriterText';
import SEO from '../components/SEO.jsx';
import ButtonWhatsApp from '../components/ui/ButtonWhatsapp.jsx';
import { trackButtonClick } from '../hooks/useAnalytics';
import { schemaBaseLocalBusiness } from '../schemas/clinicaSchemas.js';
import FAQSection from '../components/FAQSection';
import { faqAutismo } from '../data/faqPaginas';
import ClinicGallery from '../components/ClinicGallery';
import PageFooterInfo from '../components/premium/PageFooterInfo';
import DifferentialSection from '../components/premium/DifferentialSection';
import FixedWhatsAppBar from '../components/FixedWhatsAppBar.jsx';
import ProofBar from '../components/premium/ProofBar';
import QuickAnswer from '../components/premium/QuickAnswer';

const WHATSAPP_MSG = "Oi! Tenho dúvidas sobre autismo e quero entender melhor o desenvolvimento do meu filho. Pode me ajudar?";

const sinaisAlerta = [
  "Não mantém contato visual ou sorri pouco",
  "Não responde ao próprio nome aos 12 meses",
  "Não aponta para objetos para mostrar interesse",
  "Não brinca de faz-de-conta",
  "Movimentos repetitivos (balançar, girar, bater palmas)",
  "Perda de habilidades que já tinha",
];

const steps = [
  { number: "1", title: "Você chama no WhatsApp", desc: "Conta o que está observando no desenvolvimento do seu filho — sem julgamento", icon: MessageCircle },
  { number: "2", title: "Orientação inicial", desc: "Nossa equipe explica os próximos passos e como a avaliação funciona", icon: Brain },
  { number: "3", title: "Avaliação multidisciplinar", desc: "Fono, TO e psicologia avaliam juntas para um diagnóstico mais completo", icon: CheckCircle2 },
];

const relacionados = [
  { href: '/comportamento-infantil-anapolis', label: 'Comportamento Infantil em Anápolis' },
  { href: '/terapia-ocupacional-anapolis', label: 'Terapia Ocupacional em Anápolis' },
  { href: '/fonoaudiologia-anapolis', label: 'Fonoaudiologia Infantil em Anápolis' },
];

export default function AutismoAnapolis() {
  useEffect(() => {
    const link = document.querySelector("link[rel*='icon']") || document.createElement('link');
    link.setAttribute('type', 'image/png');
    link.setAttribute('rel', 'shortcut icon');
    link.setAttribute('href', '/images/icone-colorido.png');
    document.head.appendChild(link);
  }, []);

  return (
    <Layout>
      <SEO
        title="Suporte para Autismo (TEA) em Anápolis | Clínica Fono Inova"
        description="Suspeita de autismo em Anápolis? Equipe multidisciplinar especializada em TEA: fonoaudiologia, terapia ocupacional e psicologia. Bairro Jundiaí. Agende: (62) 99201-3573."
        keywords="autismo anapolis, tea anapolis, suspeita autismo anapolis, avaliação autismo anapolis, criança autista anapolis, suporte tea anapolis"
        url="https://www.clinicafonoinova.com.br/autismo-anapolis"
        image="/images/og-image.jpg"
        type="website"
        schema={[schemaBaseLocalBusiness]}
      />

      <Breadcrumb items={[
        { label: 'Avaliação TEA', href: '/artigos/suspeita-autismo-avaliacao-completa' },
        { label: 'Autismo em Anápolis' },
      ]} />

      {/* ========== HERO ========== */}
      <section className="relative min-h-[90vh] pt-24 pb-16 md:pt-28 overflow-hidden">
        <div className="absolute inset-0 bg-[#f6f9f8]" />

        <div className="relative container mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="grid items-start gap-10 pt-8 lg:grid-cols-2 lg:gap-14">
          <div className="space-y-6 text-center lg:text-left">

            <span className="inline-flex items-center bg-purple-50 text-purple-700 border border-purple-200 px-4 py-1.5 text-sm font-semibold rounded-full">
              Suporte para Autismo (TEA) em Anápolis
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-poppins text-slate-900 leading-tight">
              <TypewriterText text="Você Suspeita que Seu Filho Pode Ter Autismo?" />
            </h1>

            <p className="text-xl text-slate-600 leading-relaxed">
              A identificação precoce faz toda a diferença. Nossa equipe multidisciplinar
              em <strong>Anápolis</strong> oferece avaliação acolhedora, sem julgamentos,
              para entender o desenvolvimento único do seu filho. Contamos com
              <Link to="/neuropediatra-anapolis" className="text-primary font-semibold hover:underline"> neuropediatra em Anápolis</Link> para avaliação médica especializada no diagnóstico e acompanhamento.
            </p>

            <AlertSigns title="Sinais que merecem atenção" items={sinaisAlerta} className="mb-6" />

            <div className="bg-green-50 border border-green-200 p-4 rounded-xl">
              <div className="flex items-center gap-2 text-green-800 font-semibold text-sm">
                <Heart className="w-4 h-4" />
                Você não está sozinha. A maioria dos pais chega com dúvida — e isso é normal.
              </div>
            </div>

            <ButtonWhatsApp
              onClick={() => trackButtonClick('WA_Autismo_Hero')}
              message={WHATSAPP_MSG}
              className="bg-green-700 hover:bg-green-800 text-white px-8 py-4 rounded-xl font-semibold text-lg"
            >
              Quero Entender Melhor o Desenvolvimento do Meu Filho
            </ButtonWhatsApp>
          </div>
          <div className="mx-auto w-full max-w-md lg:mt-[4.5rem] lg:max-w-none">
            <img
              src="/images/hero/autismo-hero.webp"
              alt="Criança brincando com brinquedos sensoriais ao lado de uma terapeuta em atendimento para autismo em Anápolis"
              width={1200}
              height={1500}
              fetchPriority="high"
              className="w-full rounded-3xl object-cover shadow-2xl shadow-slate-900/10"
            />
          </div>
          </div>
        </div>
      </section>

      <ProofBar className="py-6" />

      <QuickAnswer
        question="Onde tratar autismo (TEA) infantil em Anápolis?"
        answer="A Clínica Fono Inova, no bairro Jundiaí, em Anápolis-GO, atende crianças com autismo (TEA) ou com suspeita, com fonoaudiologia, psicologia, terapia ocupacional e psicomotricidade no mesmo plano. No particular, não é preciso ter laudo para começar: a avaliação inicial já orienta a família. Pela GEAP e pelo IPASGO, a criança com TEA é atendida com laudo. O laudo de TEA é feito na consulta com o neuropediatra, que é particular."
        convenio="Terapias: particular, Base Aérea de Anápolis (BAAN), GEAP e IPASGO (no autismo, somente com laudo de TEA). Consulta com neuropediatra: somente particular."
      />



      {/* ========== COMO FUNCIONA ========== */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <h2 className="text-3xl font-bold font-poppins text-slate-900 mb-10 text-center">
            Como Funciona o Suporte em Anápolis
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map(step => (
              <div key={step.number} className="text-center space-y-3">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                  <step.icon className="w-6 h-6 text-purple-600" />
                </div>
                <div className="text-2xl font-bold text-purple-600">{step.number}</div>
                <h3 className="font-semibold text-slate-900">{step.title}</h3>
                <p className="text-sm text-slate-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== AUTORIDADE LOCAL ========== */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl text-center space-y-6">
          <h2 className="text-3xl font-bold font-poppins text-slate-900">
            Fono Inova — Equipe Multidisciplinar para TEA em Anápolis
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            No bairro <strong>Jundiaí</strong>, Anápolis, a Clínica Fono Inova reúne
            fonoaudióloga, terapeuta ocupacional e psicóloga que trabalham juntas no
            suporte a crianças com suspeita ou diagnóstico de TEA. Atendimento
            humanizado, individualizado e baseado em evidências — sem julgamentos.
          </p>
          <ButtonWhatsApp
            onClick={() => trackButtonClick('WA_Autismo_Sobre')}
            message={WHATSAPP_MSG}
            className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-xl font-semibold"
          >
            Agendar Avaliação em Anápolis
          </ButtonWhatsApp>
        </div>
      </section>

      {/* ========== LINKS RELACIONADOS ========== */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <h2 className="text-2xl font-bold font-poppins text-slate-900 mb-8 text-center">
            Saiba Mais Sobre o Suporte para TEA
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relacionados.map(link => (
              <Link key={link.href} to={link.href}
                className="block p-4 border border-slate-200 rounded-xl hover:border-primary hover:bg-primary/5 transition-colors text-center text-sm font-medium text-slate-700 hover:text-primary">
                {link.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="mb-8 text-center text-2xl md:text-3xl font-bold font-poppins text-slate-900">O que as famílias dizem</h2>
          <GoogleReviews count={3} offset={0} title="" />
        </div>
      </section>

      <FAQSection faqs={faqAutismo} title="Perguntas frequentes sobre autismo" subtitle="Tire suas dúvidas sobre sinais, avaliação e laudo" />

      <PageFooterInfo related={['/avaliacao-neuropsicologica-anapolis', '/terapia-ocupacional-anapolis', '/fonoaudiologia-anapolis', '/psicologia-infantil-anapolis']} whatsappMessage="Oi! Vi a página de autismo da Fono Inova e gostaria de entender como funciona o atendimento." />

      <DifferentialSection photo="piscina" whatsappMessage="Oi! Vi a página de autismo da Fono Inova e gostaria de entender como funciona o atendimento." />

      <ClinicGallery variant="carousel" />

      {/* ========== CTA FINAL ========== */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 lg:px-8 max-w-2xl text-center space-y-6">
          <h2 className="text-3xl font-bold font-poppins text-white">
            Dê o Primeiro Passo — Estamos em Anápolis
          </h2>
          <p className="text-primary-foreground/90 text-lg">
            Quanto mais cedo o suporte, maior o potencial de desenvolvimento do seu filho.
          </p>
          <ButtonWhatsApp
            onClick={() => trackButtonClick('WA_Autismo_Final')}
            message={WHATSAPP_MSG}
            className="bg-white text-primary hover:bg-white/90 px-8 py-4 rounded-xl font-semibold text-lg"
          >
            Chamar no WhatsApp Agora
          </ButtonWhatsApp>
        </div>
      </section>
      <FixedWhatsAppBar message="Oi! Vi a página de avaliação e terapias para autismo da Fono Inova e gostaria de entender como funciona o atendimento." />
    </Layout>
  );
}
