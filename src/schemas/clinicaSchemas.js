import { faqItems } from '../data/faqData.js';
// SCHEMAS ESPECÍFICOS PARA CADA PÁGINA DA FONO INOVA
// Geo-coordenadas fixas: Av. Minas Gerais, Jundiaí, Anápolis/GO
const COORDS = {
    lat: -16.3334582,
    lon: -48.9488405
};

const ENDERECO_COMPLETO = {
    "@type": "PostalAddress",
    "streetAddress": "Av. Minas Gerais, 405 - Jundiaí",
    "addressLocality": "Anápolis",
    "addressRegion": "GO",
    "postalCode": "75110-770",
    "addressCountry": "BR"
};

const SITE_URL = "https://www.clinicafonoinova.com.br";
const LOCAL_ID = `${SITE_URL}/#local`;
const WEBSITE_ID = `${SITE_URL}/#website`;

// Área atendida: a cidade onde fica a clínica
const AREA_SERVED = [
    { "@type": "City", "name": "Anápolis", "containedInPlace": { "@type": "State", "name": "Goiás" } }
];

const CONTATO = {
    telephone: "+55-62-99201-3573",
    email: "contato@clinicafonoinova.com.br",
    url: "https://www.clinicafonoinova.com.br"
};

// ==========================================
// SCHEMA BASE (REUTILIZÁVEL)
// ==========================================
export const schemaBaseLocalBusiness = {
    "@context": "https://schema.org",
    // MedicalClinic é subtipo de MedicalBusiness: mais específico para o Google e para as IAs.
    "@type": "MedicalClinic",
    "@id": LOCAL_ID,
    "name": "Clínica Fono Inova",
    // Nunca incluir "Clínica Inova": é outra empresa.
    "alternateName": ["Fono Inova", "Clínica Fono Inova Anápolis"],
    "description": "Clínica multidisciplinar infantil em Anápolis-GO, no bairro Jundiaí: fonoaudiologia, psicologia, terapia ocupacional, fisioterapia, psicopedagogia, psicomotricidade, musicoterapia, avaliação neuropsicológica, teste da linguinha e neuropediatria (particular). Atende particular e convênios Base Aérea de Anápolis (BAAN), GEAP e IPASGO.",
    "isAcceptingNewPatients": true,
    "currenciesAccepted": "BRL",
    "paymentAccepted": "Particular, convênio Base Aérea de Anápolis (BAAN), convênio GEAP, convênio IPASGO",
    "hasMap": "https://www.google.com/maps?cid=4885146379272428062",
    "knowsAbout": [
        "Atraso na fala infantil",
        "Fala tardia",
        "Transtorno do espectro autista (TEA)",
        "TDAH",
        "Teste da linguinha (freio lingual)",
        "Gagueira infantil",
        "Dislexia",
        "Dificuldades de aprendizagem",
        "Seletividade alimentar",
        "Integração sensorial",
        "Desenvolvimento motor infantil",
        "Disfagia",
        "Apraxia de fala"
    ],
    "url": CONTATO.url,
    "telephone": CONTATO.telephone,
    "email": CONTATO.email,
    "priceRange": "$$",
    "foundingDate": "2025",
    "areaServed": AREA_SERVED,
    "image": "https://www.clinicafonoinova.com.br/images/og-image.jpg",
    "logo": {
        "@type": "ImageObject",
        "url": "https://www.clinicafonoinova.com.br/logo-unica.png",
        "width": 440,
        "height": 270
    },
    "sameAs": [
        "https://www.instagram.com/clinicafonoinova",
        "https://www.facebook.com/profile.php?id=61575031024483",
        "https://www.tiktok.com/@clinica.fono.inova",
        "https://www.google.com/maps?cid=4885146379272428062"
    ],
    "address": ENDERECO_COMPLETO,
    "geo": {
        "@type": "GeoCoordinates",
        "latitude": COORDS.lat,
        "longitude": COORDS.lon
    },
    "openingHoursSpecification": [
        {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            "opens": "08:00",
            "closes": "19:00"
        }
    ],
    "medicalSpecialty": [
        "SpeechLanguagePathology",
        "PhysicalTherapy",
        "Psychology",
        "OccupationalTherapy",
        "Neurologic"
    ]
};

export const schemaFAQPsicologia = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Onde fica o atendimento psicológico infantil em Anápolis?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "O atendimento psicológico infantil da Fono Inova fica no bairro Jundiaí, na Av. Minas Gerais, em Anápolis/GO. Atendemos crianças com TDAH, ansiedade e autismo."
            }
        },
        {
            "@type": "Question",
            "name": "Como saber se meu filho tem TDAH em Anápolis?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "O diagnóstico de TDAH deve ser feito por um psicólogo especializado através de avaliação completa. Na Fono Inova no Jundiaí, realizamos entrevistas, testes específicos e observação comportamental."
            }
        }
    ]
};


export const schemaFAQPsicopedagogia = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Onde fazer avaliação psicopedagógica em Anápolis?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "A avaliação psicopedagógica é realizada na Clínica Fono Inova, localizada no bairro Jundiaí, na Av. Minas Gerais em Anápolis/GO. Atendemos crianças com dificuldades de aprendizagem, dislexia e TDAH."
            }
        },
        {
            "@type": "Question",
            "name": "Como saber se meu filho precisa de psicopedagogo em Anápolis?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Se seu filho tem dificuldades persistentes na alfabetização, troca letras (b/d, p/q), escreve espelhado ou tem notas baixas apesar de estudar, é hora de buscar ajuda psicopedagógica no Jundiaí."
            }
        },
        {
            "@type": "Question",
            "name": "Psicopedagogia em Anápolis atende dislexia?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Sim! A Fono Inova no bairro Jundiaí oferece atendimento especializado para dislexia, discalculia e disgrafia, com métodos fônicos e multissensoriais."
            }
        }
    ]
};

// ==========================================
// SCHEMAS ESPECÍFICOS POR PÁGINA
// ==========================================

// Um Service por especialidade, cada um com página própria no site
const SERVICOS = [
    { name: "Fonoaudiologia Infantil", url: "/fonoaudiologia-anapolis" },
    { name: "Teste da Linguinha", url: "/teste-da-linguinha-anapolis" },
    { name: "Psicologia Infantil", url: "/psicologia-infantil-anapolis" },
    { name: "Terapia Ocupacional", url: "/terapia-ocupacional-anapolis" },
    { name: "Fisioterapia Pediátrica", url: "/fisioterapia-infantil-anapolis" },
    { name: "Psicopedagogia", url: "/psicopedagogia" },
    { name: "Avaliação Neuropsicológica", url: "/avaliacao-neuropsicologica-anapolis" },
    { name: "Neuropediatria", url: "/neuropediatra-anapolis" },
    { name: "Psicomotricidade", url: "/psicomotricidade-anapolis" },
    { name: "Musicoterapia", url: "/musicoterapia" }
];

// WebSite referenciado por isPartOf nas landing pages
export const schemaWebsite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    "url": SITE_URL,
    "name": "Clínica Fono Inova",
    "inLanguage": "pt-BR",
    "publisher": { "@id": LOCAL_ID }
};

// 1. HOME PAGE (MedicalBusiness completo com tudo)
export const schemaHome = {
    ...schemaBaseLocalBusiness,
    "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Serviços Terapêuticos Infantis em Anápolis",
        "itemListElement": SERVICOS.map((sv) => ({
            "@type": "Offer",
            "itemOffered": {
                "@type": "Service",
                "@id": `${SITE_URL}${sv.url}#service`,
                "name": sv.name,
                "serviceType": sv.name,
                "url": `${SITE_URL}${sv.url}`,
                "provider": { "@id": LOCAL_ID },
                "areaServed": AREA_SERVED
            }
        }))
    },
    "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5.0",
        "reviewCount": "48",
        "bestRating": "5"
    }
};

// 2. FONOAUDIOLOGIA (FonoPage.tsx)
export const schemaFonoaudiologia = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Fonoaudiologia Infantil em Anápolis | Fono Inova",
    "description": "Tratamento especializado em atraso de fala, distúrbios de linguagem e comunicação infantil no bairro Jundiaí, Anápolis.",
    "url": "https://www.clinicafonoinova.com.br/fonoaudiologia",
    "about": {
        "@type": "MedicalProcedure",
        "name": "Fonoaudiologia Infantil",
        "procedureType": "Terapia de Linguagem",
        "bodyLocation": "Fala, linguagem e deglutição",
        "indication": ["Atraso de fala", "Distúrbios articulatórios", "Autismo", "Síndrome de Down"]
    },
    "provider": {
        "@type": "MedicalClinic", "@id": LOCAL_ID,
        "name": "Clínica Fono Inova",
        "address": ENDERECO_COMPLETO
    },
    "image": "https://www.clinicafonoinova.com.br/images/clinica/ia/fonoaudiologia-sessao-espelho.webp"
};

// 3. FISIOTERAPIA (FisioPage.tsx)
export const schemaFisioterapia = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Fisioterapia Infantil em Anápolis | Fono Inova",
    "description": "Fisioterapia pediátrica para desenvolvimento motor, torticólis, atraso motor e reabilitação infantil no Jundiaí.",
    "url": "https://www.clinicafonoinova.com.br/fisioterapia",
    "about": {
        "@type": "MedicalTherapy",
        "name": "Fisioterapia Pediátrica",
        "relevantSpecialty": "PhysicalTherapy",
        "procedureType": "Reabilitação motora infantil"
    },
    "provider": {
        "@type": "MedicalClinic", "@id": LOCAL_ID,
        "name": "Clínica Fono Inova",
        "address": ENDERECO_COMPLETO
    }
};

// 4. FREIO LINGUAL (FreioLingual.tsx) - PALAVRA-CHAVE OURO
export const schemaFreioLingual = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Teste da Linguinha Anápolis | Freio Lingual - Fono Inova",
    "description": "Avaliação e tratamento do freio lingual (língua presa) em bebês e crianças no bairro Jundiaí, Anápolis. Melhora na amamentação e fala.",
    "url": "https://www.clinicafonoinova.com.br/freio-lingual",
    "about": {
        "@type": "MedicalProcedure",
        "name": "Avaliação do Freio Lingual",
        "alternateName": "Teste da Linguinha",
        "procedureType": "Diagnóstico e intervenção",
        "bodyLocation": "Freio lingual (língua)",
        "indication": ["Dificuldade na amamentação", "Língua presa", "Anquiloglossia", "Problemas de fala"]
    },
    "provider": {
        "@type": "MedicalClinic", "@id": LOCAL_ID,
        "name": "Clínica Fono Inova",
        "address": ENDERECO_COMPLETO
    },
    "image": "https://www.clinicafonoinova.com.br/images/clinica/ia/teste-linguinha.webp"
};

// 5. PSICOLOGIA (PsicoPage.tsx)
export const schemaPsicologia = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Psicologia Infantil em Anápolis | Fono Inova",
    "description": "Acompanhamento psicológico infantil para desenvolvimento emocional, comportamental e social em Anápolis.",
    "url": "https://www.clinicafonoinova.com.br/psicologia",
    "about": {
        "@type": "MedicalTherapy",
        "name": "Psicologia Infantil",
        "relevantSpecialty": "Psychology"
    },
    "provider": {
        "@type": "MedicalClinic", "@id": LOCAL_ID,
        "name": "Clínica Fono Inova",
        "address": ENDERECO_COMPLETO
    }
};

// 6. NEUROPSICOLOGIA (NeuroPsicologia.tsx)
export const schemaNeuropsicologia = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Avaliação Neuropsicológica Infantil Anápolis | Fono Inova",
    "description": "Avaliação neuropsicológica completa para diagnóstico de TEA, TDAH, dislexia e transtornos do neurodesenvolvimento em Anápolis.",
    "url": "https://www.clinicafonoinova.com.br/avaliacao-neuropsicologica",
    "about": {
        "@type": "MedicalProcedure",
        "name": "Avaliação Neuropsicológica Infantil",
        "procedureType": "Diagnóstico cognitivo",
        "indication": ["TEA", "TDAH", "Dislexia", "Dificuldades de aprendizagem"]
    },
    "provider": {
        "@type": "MedicalClinic", "@id": LOCAL_ID,
        "name": "Clínica Fono Inova",
        "address": ENDERECO_COMPLETO
    }
};

// 7. TEA (TeaPage.tsx)
export const schemaTea = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Tratamento para Autismo (TEA) em Anápolis | Fono Inova",
    "description": "Atendimento multidisciplinar para crianças com Transtorno do Espectro Autista (TEA) no bairro Jundiaí, Anápolis.",
    "url": "https://www.clinicafonoinova.com.br/tea",
    "about": {
        "@type": "MedicalCondition",
        "name": "Transtorno do Espectro Autista",
        "alternateName": "TEA",
        "possibleTreatment": ["Fonoaudiologia", "Terapia Ocupacional", "Psicologia"]
    },
    "provider": {
        "@type": "MedicalClinic", "@id": LOCAL_ID,
        "name": "Clínica Fono Inova",
        "address": ENDERECO_COMPLETO
    }
};

// 8. TERAPIA OCUPACIONAL (TerapiaOcupacionalPage.tsx)
export const schemaTerapiaOcupacional = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Terapia Ocupacional Infantil em Anápolis | Fono Inova",
    "description": "Terapia ocupacional para desenvolvimento de habilidades motoras, sensoriais e autonomia infantil no Jundiaí.",
    "url": "https://www.clinicafonoinova.com.br/terapia-ocupacional",
    "about": {
        "@type": "MedicalTherapy",
        "name": "Terapia Ocupacional Infantil",
        "relevantSpecialty": "OccupationalTherapy"
    },
    "provider": {
        "@type": "MedicalClinic", "@id": LOCAL_ID,
        "name": "Clínica Fono Inova",
        "address": ENDERECO_COMPLETO
    }
};

// 9. PSICOPEDAGOGIA (PsicopedagogiaPage.tsx)
export const schemaPsicopedagogia = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Psicopedagogia em Anápolis | Dificuldades de Aprendizagem",
    "description": "Psicopedagogia especializada em dificuldades de aprendizagem, dislexia, TDAH e desenvolvimento escolar em Anápolis.",
    "url": "https://www.clinicafonoinova.com.br/psicopedagogia",
    "about": {
        "@type": "MedicalTherapy",
        "name": "Psicopedagogia Clínica",
        "relevantSpecialty": "SpeechLanguagePathology" // Schema não tem psicopedagogia específica, usamos mais próximo
    },
    "provider": {
        "@type": "MedicalClinic", "@id": LOCAL_ID,
        "name": "Clínica Fono Inova",
        "address": ENDERECO_COMPLETO
    }
};

// 10. FALA TARDIA (FalaTardiaPage.tsx) - Página de nicho específico
export const schemaFalaTardia = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Fala Tardia em Crianças | Tratamento Anápolis - Fono Inova",
    "description": "Tratamento especializado para crianças com atraso na fala e linguagem. Fonoaudiologia infantil no bairro Jundiaí, Anápolis.",
    "url": "https://www.clinicafonoinova.com.br/fala-tardia",
    "about": {
        "@type": "MedicalCondition",
        "name": "Atraso no Desenvolvimento da Linguagem",
        "alternateName": ["Fala tardia", "Atraso de fala"],
        "possibleTreatment": "Fonoaudiologia"
    },
    "provider": {
        "@type": "MedicalClinic", "@id": LOCAL_ID,
        "name": "Clínica Fono Inova",
        "address": ENDERECO_COMPLETO
    }
};

// 11. DIFICULDADE ESCOLAR (DificuldadeEscolarPage.tsx)
export const schemaDificuldadeEscolar = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Dificuldade Escolar em Anápolis | Tratamento - Fono Inova",
    "description": "Avaliação e tratamento de dificuldades escolares, dislexia, disgrafia e TDAH em crianças do Jundiaí, Anápolis.",
    "url": "https://www.clinicafonoinova.com.br/avaliacao-neuropsicologica-dificuldade-escolar",
    "about": {
        "@type": "MedicalCondition",
        "name": "Dificuldades de Aprendizagem Escolar",
        "possibleTreatment": ["Psicopedagogia", "Psicologia", "Fonoaudiologia"]
    },
    "provider": {
        "@type": "MedicalClinic", "@id": LOCAL_ID,
        "name": "Clínica Fono Inova",
        "address": ENDERECO_COMPLETO
    }
};

// 12. ADULTO VOZ (AdultoVozPage.tsx)
export const schemaAdultoVoz = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Fonoaudiologia para Adultos em Anápolis | Disfagia e Apraxia - Fono Inova",
    "description": "Reabilitação da deglutição (disfagia) e da fala (apraxia) para adultos, inclusive após AVC, no bairro Jundiaí, Anápolis.",
    "url": "https://www.clinicafonoinova.com.br/fonoaudiologia-adulto",
    "about": {
        "@type": "MedicalTherapy",
        "name": "Fonoaudiologia para Adultos",
        "procedureType": "Reabilitação de deglutição e fala"
    },
    "provider": {
        "@type": "MedicalClinic", "@id": LOCAL_ID,
        "name": "Clínica Fono Inova",
        "address": ENDERECO_COMPLETO
    }
};

// 13. CLÍNICA MULTIDISCIPLINAR (ClinicaMultidisciplinar.tsx)
export const schemaMultidisciplinar = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Clínica Multidisciplinar Infantil em Anápolis | Fono Inova",
    "description": "Clínica multidisciplinar com fonoaudiologia, psicologia, fisioterapia e terapia ocupacional integradas no Jundiaí.",
    "url": "https://www.clinicafonoinova.com.br/abordagem-multidisciplinar",
    "about": {
        "@type": "MedicalClinic",
        "name": "Clínica Multidisciplinar Infantil",
        "availableService": ["Fonoaudiologia", "Psicologia", "Fisioterapia", "Terapia Ocupacional"]
    },
    "provider": {
        "@type": "MedicalClinic", "@id": LOCAL_ID,
        "name": "Clínica Fono Inova",
        "address": ENDERECO_COMPLETO
    }
};

// 14. FAQ (Faq.tsx) - Schema especial de perguntas
export const schemaFAQ = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map((item) => ({
        "@type": "Question",
        "name": item.pergunta,
        "acceptedAnswer": { "@type": "Answer", "text": item.resposta }
    }))
};

export const schemaFAQTO = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Onde fazer terapia ocupacional infantil em Anápolis?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "A terapia ocupacional infantil é oferecida na Clínica Fono Inova, localizada no bairro Jundiaí, em Anápolis/GO. Atendemos crianças com integração sensorial, autonomia e coordenação motora."
            }
        },
        {
            "@type": "Question",
            "name": "Qual o valor da sessão de terapia ocupacional no Jundiaí?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Na Fono Inova no bairro Jundiaí, oferecemos valores acessíveis. Atendemos pelos convênios da Base Aérea de Anápolis (BAAN), GEAP e IPASGO, e no particular, com recibo para reembolso. Entre em contato pelo WhatsApp para valores atualizados."
            }
        }
    ]
};

export const schemaFAQTea = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Onde fazer avaliação de autismo (TEA) em Anápolis?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "A avaliação para TEA é realizada na Clínica Fono Inova, no bairro Jundiaí, em Anápolis/GO. Temos equipe multidisciplinar com psicólogos, fonoaudiólogos e terapeutas ocupacionais especializados em autismo infantil."
            }
        },
        {
            "@type": "Question",
            "name": "Qual o melhor lugar para avaliar meu filho com suspeita de autismo no Jundiaí?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "No bairro Jundiaí, a Fono Inova oferece avaliação multidisciplinar completa para TEA, com profissionais experientes em diagnóstico precoce do autismo. Atendemos crianças de Anápolis e região."
            }
        }
    ]
};

export const schemaFAQFalaTardia = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Com que idade devo procurar fonoaudiologia em Anápolis?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Se seu filho tem 2 anos e fala menos de 50 palavras, ou 3 anos e não forma frases, é hora de buscar ajuda na Fono Inova no bairro Jundiaí."
            }
        },
        {
            "@type": "Question",
            "name": "Onde fica a clínica de fonoaudiologia no Jundiaí?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "A Fono Inova fica na Av. Minas Gerais, no bairro Jundiaí em Anápolis/GO, com fácil acesso."
            }
        }
    ]
};

// 15. ARTIGOS/BLOG (Articles.tsx e Article.jsx) - Article schema
export const schemaArticle = (titulo, descricao, imagem, url, dataPublicacao, authorName = "Clínica Fono Inova", authorRole = "", authorCredentials = "", dataModificacao = null) => ({
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": titulo,
    "description": descricao,
    "image": imagem,
    "url": url,
    "datePublished": dataPublicacao,
    "dateModified": dataModificacao || dataPublicacao,
    "author": /equipe|cl[ií]nica/i.test(authorName)
        ? { "@type": "Organization", "name": authorName }
        : {
            "@type": "Person",
            "name": authorName,
            "jobTitle": authorRole,
            "description": authorCredentials || undefined
        },
    "publisher": {
        "@type": "MedicalClinic", "@id": LOCAL_ID,
        "name": "Clínica Fono Inova",
        "logo": {
            "@type": "ImageObject",
            "url": "https://www.clinicafonoinova.com.br/logo-unica.png"
        }
    }
});

// Schema FAQ para artigos
export const schemaFAQArticle = (faqs) => ({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
        }
    }))
});

export const schemaFAQFisio = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Onde fazer fisioterapia infantil em Anápolis?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "A fisioterapia infantil é realizada na Clínica Fono Inova, no bairro Jundiaí, em Anápolis/GO. Atendemos bebês e crianças com atraso motor, torcicolo e paralisia cerebral."
            }
        }
    ]
};

export const schemaFAQMultidisciplinar = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Onde fica a clínica multidisciplinar infantil em Anápolis?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "A Clínica Fono Inova fica no bairro Jundiaí, na Av. Minas Gerais, em Anápolis/GO. Oferecemos atendimento multidisciplinar com fonoaudiologia, psicologia, fisioterapia e terapia ocupacional integradas no mesmo local."
            }
        },
        {
            "@type": "Question",
            "name": "Qual a vantagem de uma clínica multidisciplinar no Jundiaí?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Na Fono Inova no bairro Jundiaí, você tem acesso a todos os especialistas no mesmo lugar, com equipe integrada e comunicação constante entre profissionais. Isso evita deslocamentos múltiplos e garante tratamento coordenado para seu filho."
            }
        }
    ]
};

export const schemaFAQAdulto = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Onde fazer fonoaudiologia para adultos em Anápolis?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "A fonoaudiologia para adultos é realizada na Clínica Fono Inova, localizada no bairro Jundiaí, na Av. Minas Gerais em Anápolis/GO. Atendemos disfagia (dificuldade para engolir) e apraxia de fala, inclusive após AVC. Não fazemos terapia de voz."
            }
        },
        {
            "@type": "Question",
            "name": "Quanto custa a avaliação fonoaudiológica para adultos no Jundiaí?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Na Fono Inova no bairro Jundiaí, a avaliação fonoaudiológica para adultos tem valor acessível. Atendemos pelos convênios da Base Aérea de Anápolis (BAAN) e GEAP, e no particular, com recibo para reembolso. Entre em contato pelo WhatsApp para valores atualizados de avaliação e sessões."
            }
        }
    ]
};

// FAQ ESPECÍFICO PARA DIFICULDADE ESCOLAR - ESSENCIAL PARA SEO LOCAL
export const schemaFAQDificuldadeEscolar = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Onde fazer avaliação neuropsicológica para dificuldade escolar em Anápolis?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "A avaliação neuropsicológica infantil é realizada na Clínica Fono Inova, localizada no bairro Jundiaí, na Av. Minas Gerais em Anápolis/GO. Identificamos dislexia, TDAH, discalculia e outras dificuldades de aprendizagem através de testes padronizados."
            }
        },
        {
            "@type": "Question",
            "name": "Como saber se meu filho precisa de psicólogo ou psicopedagogo no Jundiaí?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Se seu filho estuda muito mas tira notas baixas, troca letras (b/d, p/q), demora muito para fazer lição de casa ou tem desânimo com a escola, é hora de buscar ajuda. Na Fono Inova no bairro Jundiaí fazemos a avaliação completa para identificar se a causa é TDAH, dislexia ou outra dificuldade específica."
            }
        },
        {
            "@type": "Question",
            "name": "Qual o valor da avaliação neuropsicológica em Anápolis?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Na Clínica Fono Inova no bairro Jundiaí, a avaliação neuropsicológica infantil tem preço acessível. O investimento inclui processo completo: entrevista inicial, testes específicos, relatório técnico detalhado e devolutiva com orientações. Entre em contato pelo WhatsApp para valores atualizados."
            }
        },
        {
            "@type": "Question",
            "name": "A dislexia tem cura com tratamento?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "A dislexia não tem 'cura', pois é um jeito diferente do cérebro processar a linguagem escrita, mas com reabilitação neuropsicológica especializada (fonoaudiologia e psicopedagogia), a criança desenvolve estratégias eficientes para ler e escrever normalmente. Na Fono Inova trabalhamos métodos fônicos e multissensoriais adaptados."
            }
        }
    ]
};


export const schemaFAQFreioLingual = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Onde fazer o teste da linguinha em Anápolis?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "O teste da linguinha (avaliação do freio lingual) é realizado na Clínica Fono Inova, localizada no bairro Jundiaí, na Av. Minas Gerais em Anápolis/GO. Atendemos bebês, crianças e adultos com suspeita de língua presa."
            }
        },
        {
            "@type": "Question",
            "name": "Quanto custa a avaliação do freio lingual no Jundiaí?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Na Fono Inova no bairro Jundiaí, o teste da linguinha custa R$ 160. É uma avaliação indolor feita por fonoaudióloga, que observa a língua e a sucção do bebê. Para agendar, chame no WhatsApp (62) 99201-3573."
            }
        },
        {
            "@type": "Question",
            "name": "Preciso de encaminhamento para frenotomia em Anápolis?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Sim, a avaliação fonoaudiológica é necessária antes da cirurgia. Na Fono Inova avaliamos e encaminhamos para cirurgiões parceiros no bairro Jundiaí ou em Anápolis, realizando também o acompanhamento pré e pós-operatório."
            }
        }
    ]
};

// 12. MUSICOTERAPIA (MusicoterapiaPage.tsx)
export const schemaMusicoterapia = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Musicoterapia Infantil em Anápolis | Clínica Fono Inova",
    "description": "Musicoterapia para TEA, atrasos de linguagem e desenvolvimento infantil em Anápolis, bairro Jundiaí.",
    "url": "https://www.clinicafonoinova.com.br/musicoterapia",
    "about": {
        "@type": "MedicalTherapy",
        "name": "Musicoterapia Clínica",
        "relevantSpecialty": "SpeechLanguagePathology"
    },
    "provider": {
        "@type": "MedicalClinic", "@id": LOCAL_ID,
        "name": "Clínica Fono Inova",
        "address": ENDERECO_COMPLETO
    }
};

export const schemaFAQMusicoterapia = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "O que é musicoterapia infantil?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Musicoterapia é uma terapia que usa elementos musicais (sons, ritmo, melodia) para estimular o desenvolvimento cognitivo, emocional e de linguagem em crianças, especialmente com TEA e atrasos de fala."
            }
        },
        {
            "@type": "Question",
            "name": "Musicoterapia ajuda crianças com autismo em Anápolis?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Sim. A Clínica Fono Inova no bairro Jundiaí em Anápolis oferece musicoterapia especializada para crianças com TEA, ajudando na comunicação, interação social e regulação emocional."
            }
        }
    ]
};

// 13. PSICOMOTRICIDADE (PsicomotricidadePage.tsx)
export const schemaPsicomotricidade = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Psicomotricidade Infantil em Anápolis | Clínica Fono Inova",
    "description": "Terapia de psicomotricidade para crianças com TEA, Síndrome de Down e atrasos motores em Anápolis, bairro Jundiaí.",
    "url": "https://www.clinicafonoinova.com.br/psicomotricidade",
    "about": {
        "@type": "MedicalTherapy",
        "name": "Psicomotricidade Infantil",
        "relevantSpecialty": "PhysicalTherapy"
    },
    "provider": {
        "@type": "MedicalClinic", "@id": LOCAL_ID,
        "name": "Clínica Fono Inova",
        "address": ENDERECO_COMPLETO
    }
};

export const schemaFAQPsicomotricidade = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "O que é psicomotricidade infantil?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Psicomotricidade infantil é uma terapia que trabalha a relação entre o movimento do corpo e o desenvolvimento cognitivo e emocional da criança, ajudando no equilíbrio, coordenação e aprendizagem."
            }
        },
        {
            "@type": "Question",
            "name": "Psicomotricidade atende Síndrome de Down em Anápolis?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Sim. A Clínica Fono Inova em Anápolis oferece terapia psicomotora especializada para crianças com Síndrome de Down, TEA e atrasos motores, com atendimento no bairro Jundiaí."
            }
        }
    ]
};

// ==========================================
// SCHEMAS PÁGINAS ANÁPOLIS (SEO LOCAL)
// ==========================================

export const schemaFonoaudiologiaAnapolis = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Fonoaudiologia Infantil em Anápolis | Clínica Fono Inova",
    "description": "Fonoaudiologia infantil especializada em fala tardia, autismo e TDAH no bairro Jundiaí, Anápolis/GO.",
    "url": "https://www.clinicafonoinova.com.br/fonoaudiologia-anapolis",
    "about": { "@type": "MedicalTherapy", "name": "Fonoaudiologia Infantil", "relevantSpecialty": "SpeechLanguagePathology" },
    "provider": { "@type": "MedicalClinic", "@id": LOCAL_ID, "name": "Clínica Fono Inova", "address": ENDERECO_COMPLETO }
};

export const schemaPsicologiaAnapolis = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Psicologia Infantil em Anápolis | Clínica Fono Inova",
    "description": "Psicologia infantil para comportamento, TDAH e aprendizagem no bairro Jundiaí, Anápolis/GO.",
    "url": "https://www.clinicafonoinova.com.br/psicologia-infantil-anapolis",
    "about": { "@type": "MedicalTherapy", "name": "Psicologia Infantil", "relevantSpecialty": "Psychology" },
    "provider": { "@type": "MedicalClinic", "@id": LOCAL_ID, "name": "Clínica Fono Inova", "address": ENDERECO_COMPLETO }
};

export const schemaTerapiaOcupacionalAnapolis = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Terapia Ocupacional em Anápolis | Clínica Fono Inova",
    "description": "Terapia ocupacional infantil para desenvolvimento motor e autonomia no bairro Jundiaí, Anápolis/GO.",
    "url": "https://www.clinicafonoinova.com.br/terapia-ocupacional-anapolis",
    "about": { "@type": "MedicalTherapy", "name": "Terapia Ocupacional Infantil", "relevantSpecialty": "OccupationalTherapy" },
    "provider": { "@type": "MedicalClinic", "@id": LOCAL_ID, "name": "Clínica Fono Inova", "address": ENDERECO_COMPLETO }
};

export const schemaPsicomotricidadeAnapolis = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Psicomotricidade Infantil em Anápolis | Clínica Fono Inova",
    "description": "Psicomotricidade para crianças com TEA, Síndrome de Down e atrasos motores no bairro Jundiaí, Anápolis/GO.",
    "url": "https://www.clinicafonoinova.com.br/psicomotricidade-anapolis",
    "about": { "@type": "MedicalTherapy", "name": "Psicomotricidade Infantil", "relevantSpecialty": "PhysicalTherapy" },
    "provider": { "@type": "MedicalClinic", "@id": LOCAL_ID, "name": "Clínica Fono Inova", "address": ENDERECO_COMPLETO }
};

export const schemaTesteLinguinhaAnapolis = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Teste da Linguinha em Anápolis GO | Bebê não mama? Avaliação de Freio Lingual",
    "description": "Teste da linguinha em Anápolis GO para bebês e crianças. Avaliação de freio lingual curto (ankyloglossia) no bairro Jundiaí. Agende pelo WhatsApp na Clínica Fono Inova.",
    "url": "https://www.clinicafonoinova.com.br/teste-da-linguinha-anapolis",
    "about": [
        {
            "@type": "MedicalProcedure",
            "name": "Teste da Linguinha",
            "alternateName": ["Avaliação do Freio Lingual", "Teste do Frênulo Lingual"],
            "procedureType": "Diagnostic",
            "bodyLocation": "Freio lingual (língua)",
            "indication": [
                "Dificuldade na amamentação",
                "Dor ao amamentar",
                "Língua presa",
                "Anquiloglossia",
                "Troca de letras na fala",
                "Bebê não mama direito"
            ]
        },
        {
            "@type": "MedicalCondition",
            "name": "Anquiloglossia",
            "alternateName": ["Freio Lingual Curto", "Língua Presa", "Ankyloglossia"],
            "possibleTreatment": ["Fonoaudiologia", "Frenectomia", "Terapia Miofuncional Orofacial"]
        }
    ],
    "provider": {
        "@type": "MedicalClinic", "@id": LOCAL_ID,
        "name": "Clínica Fono Inova",
        "address": ENDERECO_COMPLETO,
        "telephone": CONTATO.telephone,
        "url": CONTATO.url,
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "5.0",
            "reviewCount": "48",
            "bestRating": "5"
        }
    },
    "image": "https://www.clinicafonoinova.com.br/images/freio-lingual/mae-bb.webp"
};

export const schemaFAQTesteLinguinha = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "O teste da linguinha é obrigatório para todo bebê?",
            "acceptedAnswer": { "@type": "Answer", "text": "Não é obrigatório por lei, mas é altamente recomendado nos primeiros dias de vida quando há dificuldade para mamar, dor ao amamentar ou suspeita de língua presa. O diagnóstico precoce evita complicações." }
        },
        {
            "@type": "Question",
            "name": "Com quantos dias de vida pode fazer o teste da linguinha?",
            "acceptedAnswer": { "@type": "Answer", "text": "O teste da linguinha pode ser feito nas primeiras 24 a 48 horas de vida. Quanto mais cedo for identificado o freio lingual curto, maiores as chances de resolver a amamentação sem grandes intervenções." }
        },
        {
            "@type": "Question",
            "name": "O teste da linguinha dói no bebê?",
            "acceptedAnswer": { "@type": "Answer", "text": "Não. A avaliação fonoaudiológica é indolor e não invasiva. O profissional observa a mobilidade da língua e a estrutura do freio sem causar desconforto ao recém-nascido, bebê ou criança." }
        },
        {
            "@type": "Question",
            "name": "Todo bebê com freio lingual precisa de cirurgia?",
            "acceptedAnswer": { "@type": "Answer", "text": "Nem sempre. Muitos casos melhoram com fonoaudiologia miofuncional. A frenectomia é indicada apenas quando o freio curto causa impacto real na amamentação, alimentação ou fala." }
        },
        {
            "@type": "Question",
            "name": "O freio lingual pode voltar depois da cirurgia?",
            "acceptedAnswer": { "@type": "Answer", "text": "Pode haver re-adesão se não houver reabilitação fonoaudiológica adequada após a frenectomia. Por isso o acompanhamento pré e pós-operatório é fundamental para o resultado definitivo." }
        },
        {
            "@type": "Question",
            "name": "Quanto custa o teste da linguinha em Anápolis?",
            "acceptedAnswer": { "@type": "Answer", "text": "O valor do Teste da Linguinha varia conforme a complexidade da avaliação. Na Clínica Fono Inova você pode agendar pelo WhatsApp e receber informações sobre valores e planos de acompanhamento." }
        },
        {
            "@type": "Question",
            "name": "Qual especialista faz o teste da linguinha?",
            "acceptedAnswer": { "@type": "Answer", "text": "O teste da linguinha é realizado por fonoaudiólogos especializados em motricidade oral, amamentação e desenvolvimento infantil. Na Fono Inova, a avaliação é feita por profissionais com experiência em bebês." }
        },
        {
            "@type": "Question",
            "name": "Onde fazer o teste da linguinha em Anápolis?",
            "acceptedAnswer": { "@type": "Answer", "text": "O teste da linguinha é realizado na Clínica Fono Inova, no bairro Jundiaí, em Anápolis/GO. Atendemos bebês e crianças com suspeita de frênulo lingual curto." }
        }
    ]
};

export const schemaFisioterapiaAnapolis = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Fisioterapia Infantil em Anápolis | Clínica Fono Inova",
    "description": "Fisioterapia pediátrica para atraso motor, torcicolo e paralisia cerebral no bairro Jundiaí, Anápolis/GO.",
    "url": "https://www.clinicafonoinova.com.br/fisioterapia-infantil-anapolis",
    "about": { "@type": "MedicalTherapy", "name": "Fisioterapia Pediátrica", "relevantSpecialty": "PhysicalTherapy" },
    "provider": { "@type": "MedicalClinic", "@id": LOCAL_ID, "name": "Clínica Fono Inova", "address": ENDERECO_COMPLETO }
};

export const schemaAvaliacaoNeuropsicologicaAnapolis = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Avaliação Neuropsicológica em Anápolis | Clínica Fono Inova",
    "description": "Avaliação neuropsicológica para TDAH, dislexia e dificuldades de aprendizagem no bairro Jundiaí, Anápolis/GO.",
    "url": "https://www.clinicafonoinova.com.br/avaliacao-neuropsicologica-anapolis",
    "about": { "@type": "MedicalTest", "name": "Avaliação Neuropsicológica", "usedToDiagnose": ["TDAH", "Dislexia", "Transtornos de Aprendizagem"] },
    "provider": { "@type": "MedicalClinic", "@id": LOCAL_ID, "name": "Clínica Fono Inova", "address": ENDERECO_COMPLETO }
};

export const schemaNeuropediatriaAnapolis = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Neuropediatra em Anápolis | Clínica Fono Inova",
    "description": "Consulta com neuropediatra (neurologista infantil) em Anápolis para atraso no desenvolvimento, suspeita de autismo, TDAH e convulsões, no bairro Jundiaí. Atendimento particular.",
    "url": "https://www.clinicafonoinova.com.br/neuropediatra-anapolis",
    "inLanguage": "pt-BR",
    "dateModified": "2026-12-08",
    "lastReviewed": "2026-12-08",
    "isPartOf": { "@id": WEBSITE_ID },
    "specialty": ["Neurologic", "Pediatric"],
    "about": {
        "@type": "MedicalSpecialty",
        "name": "Neuropediatria",
        "alternateName": ["Neurologia infantil", "Neurologia pediátrica"]
    },
    "mainEntity": {
        "@type": "Service",
        "name": "Consulta com neuropediatra",
        "alternateName": ["Neurologista infantil em Anápolis", "Neurologista pediátrico em Anápolis"],
        "serviceType": "Neuropediatria",
        "provider": { "@type": "MedicalClinic", "@id": LOCAL_ID, "name": "Clínica Fono Inova", "address": ENDERECO_COMPLETO },
        "areaServed": AREA_SERVED
    }
};

export const schemaFAQAvaliacaoNeuropsicologicaAnapolis = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "O que é avaliação neuropsicológica infantil?",
            "acceptedAnswer": { "@type": "Answer", "text": "A avaliação neuropsicológica identifica dificuldades cognitivas, de atenção e aprendizagem em crianças, através de testes padronizados. Ajuda no diagnóstico de TDAH, dislexia e outros transtornos do neurodesenvolvimento." }
        },
        {
            "@type": "Question",
            "name": "Onde fazer avaliação neuropsicológica em Anápolis?",
            "acceptedAnswer": { "@type": "Answer", "text": "A avaliação neuropsicológica é realizada na Clínica Fono Inova, no bairro Jundiaí em Anápolis/GO. Nossa equipe avalia TDAH, dislexia, autismo e dificuldades escolares." }
        }
    ]
};

export const schemaFAQNeuropediatria = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "O que faz um neuropediatra?",
            "acceptedAnswer": { "@type": "Answer", "text": "O neuropediatra é um médico especialista no desenvolvimento neurológico da criança. Avalia atrasos no desenvolvimento, autismo, TDAH, convulsões, dificuldades de aprendizagem e outros problemas neurológicos infantis." }
        },
        {
            "@type": "Question",
            "name": "Com que idade posso levar meu filho ao neuropediatra?",
            "acceptedAnswer": { "@type": "Answer", "text": "Dependendo da suspeita, a avaliação pode ser feita desde os primeiros meses de vida. Sinais de alerta como atraso para sentar, andar ou falar, ou comportamentos atípicos devem ser avaliados o quanto antes." }
        },
        {
            "@type": "Question",
            "name": "Preciso de encaminhamento para consultar o neuropediatra?",
            "acceptedAnswer": { "@type": "Answer", "text": "Não é necessário encaminhamento. Você pode agendar diretamente a consulta na Clínica Fono Inova em Anápolis. A consulta com neuropediatra é particular, com recibo para reembolso." }
        },
        {
            "@type": "Question",
            "name": "Onde encontrar neuropediatra em Anápolis?",
            "acceptedAnswer": { "@type": "Answer", "text": "A Clínica Fono Inova oferece atendimento com neuropediatra no bairro Jundiaí, em Anápolis/GO. Agende sua consulta pelo WhatsApp (62) 99201-3573." }
        }
    ]
};

// ==========================================
// SCHEMAS PARA LANDING PAGES
// ==========================================

// Schema generator para Landing Pages
export const schemaLandingPage = (data) => {
    const baseSchema = {
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "@id": `https://www.clinicafonoinova.com.br/lp/${data.slug}#webpage`,
        "name": data.title,
        "description": data.description,
        "url": `https://www.clinicafonoinova.com.br/lp/${data.slug}`,
        "datePublished": data.datePublished,
        "dateModified": data.dateModified || data.datePublished,
        "isPartOf": {
            "@id": WEBSITE_ID
        },
        "about": {
            "@type": "MedicalCondition",
            "name": data.conditionName || "Desenvolvimento Infantil"
        },
        "provider": {
            "@type": "MedicalClinic", "@id": LOCAL_ID,
            "name": "Clínica Fono Inova",
            "address": ENDERECO_COMPLETO,
            "telephone": CONTATO.telephone,
            "url": CONTATO.url
        },
        "image": data.image.startsWith('http') ? data.image : `https://www.clinicafonoinova.com.br${data.image}`,
        "author": {
            "@type": "Person",
            "name": data.author,
            "jobTitle": data.authorRole,
            "description": data.authorCredentials || undefined
        }
    };

    // Se tiver FAQ, adicionar FAQPage ao @graph
    if (data.faq && data.faq.length > 0) {
        return {
            "@context": "https://schema.org",
            "@graph": [
                baseSchema,
                {
                    "@type": "FAQPage",
                    "@id": `https://www.clinicafonoinova.com.br/lp/${data.slug}#faq`,
                    "mainEntity": data.faq.map(faq => ({
                        "@type": "Question",
                        "name": faq.question,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": faq.answer
                        }
                    }))
                }
            ]
        };
    }

    return baseSchema;
};

// Schema para breadcrumbs de landing pages
export const schemaLandingPageBreadcrumb = (data) => ({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
        {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.clinicafonoinova.com.br/"
        },
        {
            "@type": "ListItem",
            "position": 2,
            "name": data.title,
            "item": `https://www.clinicafonoinova.com.br/lp/${data.slug}`
        }
    ]
});

// Schema genérico para breadcrumbs (artigos e outras páginas)
export const schemaBreadcrumbList = (items) => ({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": item.name,
        "item": item.url
    }))
});

// ==========================================
// CONVÊNIO BASE AÉREA DE ANÁPOLIS (BAAN)
// ==========================================
export const schemaBaseAereaAnapolis = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Convênio Base Aérea de Anápolis (BAAN) | Clínica Fono Inova",
    "description": "Clínica credenciada ao convênio da Base Aérea de Anápolis (BAAN), atendendo militares e dependentes com fonoaudiologia, psicologia, terapia ocupacional e fisioterapia infantil no bairro Jundiaí, Anápolis/GO.",
    "url": "https://www.clinicafonoinova.com.br/convenio-base-aerea-anapolis",
    "about": { "@type": "MedicalTherapy", "name": "Atendimento Multidisciplinar Infantil via Convênio BAAN" },
    "provider": { "@type": "MedicalClinic", "@id": LOCAL_ID, "name": "Clínica Fono Inova", "address": ENDERECO_COMPLETO }
};

export const schemaFAQBaseAereaAnapolis = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "A Fono Inova atende o convênio da Base Aérea de Anápolis (BAAN)?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Sim, somos credenciados ao convênio da Base Aérea de Anápolis (BAAN) e atendemos militares e dependentes nas especialidades de fonoaudiologia, psicologia infantil, terapia ocupacional e fisioterapia. Consulte cobertura específica pelo WhatsApp."
            }
        },
        {
            "@type": "Question",
            "name": "Onde fica a Fono Inova em relação à Base Aérea de Anápolis?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Ficamos no bairro Jundiaí, na Av. Minas Gerais, 405, em Anápolis/GO — a poucos minutos da Base Aérea de Anápolis (BAAN)."
            }
        },
        {
            "@type": "Question",
            "name": "Preciso de encaminhamento para usar o convênio BAAN na Fono Inova?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Entre em contato pelo WhatsApp com seus dados e o convênio BAAN; nossa equipe confirma a documentação necessária antes do agendamento."
            }
        },
        {
            "@type": "Question",
            "name": "Quais especialidades são atendidas pelo convênio da Base Aérea em Anápolis?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Fonoaudiologia infantil, psicologia, terapia ocupacional e fisioterapia. A consulta com neuropediatra é somente particular. Consulte disponibilidade para a necessidade específica do seu filho pelo WhatsApp."
            }
        }
    ]
};

export const schemaGeapAnapolis = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Convênio GEAP em Anápolis | Clínica Fono Inova",
    "description": "Clínica credenciada ao convênio GEAP, atendendo com fonoaudiologia, psicologia, terapia ocupacional e fisioterapia infantil no bairro Jundiaí, Anápolis/GO.",
    "url": "https://www.clinicafonoinova.com.br/convenio-geap-anapolis",
    "about": { "@type": "MedicalTherapy", "name": "Atendimento Multidisciplinar Infantil via Convênio GEAP" },
    "provider": { "@type": "MedicalClinic", "@id": LOCAL_ID, "name": "Clínica Fono Inova", "address": ENDERECO_COMPLETO }
};

export const schemaIpasgoAnapolis = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Convênio IPASGO em Anápolis | Clínica Fono Inova",
    "description": "Clínica credenciada ao convênio IPASGO, atendendo com fonoaudiologia, psicologia, terapia ocupacional e fisioterapia infantil no bairro Jundiaí, Anápolis/GO.",
    "url": "https://www.clinicafonoinova.com.br/convenio-ipasgo-anapolis",
    "about": { "@type": "MedicalTherapy", "name": "Atendimento Multidisciplinar Infantil via Convênio IPASGO" },
    "provider": { "@type": "MedicalClinic", "@id": LOCAL_ID, "name": "Clínica Fono Inova", "address": ENDERECO_COMPLETO }
};

export const schemaFAQIpasgoAnapolis = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "A Fono Inova atende o convênio IPASGO?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Sim, somos credenciados ao convênio IPASGO e atendemos nas especialidades de fonoaudiologia, psicologia infantil, terapia ocupacional e fisioterapia. Consulte cobertura específica pelo WhatsApp."
            }
        },
        {
            "@type": "Question",
            "name": "Onde fica a Fono Inova para atendimento pelo IPASGO?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Ficamos no bairro Jundiaí, na Av. Minas Gerais, 405, em Anápolis/GO."
            }
        },
        {
            "@type": "Question",
            "name": "Preciso de encaminhamento para usar o convênio IPASGO na Fono Inova?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Entre em contato pelo WhatsApp com seus dados e o convênio IPASGO; nossa equipe confirma a documentação necessária antes do agendamento."
            }
        },
        {
            "@type": "Question",
            "name": "Quais especialidades são atendidas pelo convênio IPASGO em Anápolis?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Fonoaudiologia infantil, psicologia, terapia ocupacional e fisioterapia. A consulta com neuropediatra é somente particular. Consulte disponibilidade para a necessidade específica do seu filho pelo WhatsApp."
            }
        },
        {
            "@type": "Question",
            "name": "O IPASGO cobre terapia para criança com autismo (TEA)?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Sim, para a criança que já tem laudo de TEA. Pelo IPASGO, as terapias de autismo (fonoaudiologia, psicologia e terapia ocupacional) são feitas com o laudo em mãos. Se seu filho ainda não tem laudo, o diagnóstico é feito na consulta particular com o neuropediatra da clínica."
            }
        }
    ]
};

export const schemaFAQGeapAnapolis = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "A Fono Inova atende o convênio GEAP?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Sim, somos credenciados ao convênio GEAP e atendemos nas especialidades de fonoaudiologia, psicologia infantil, terapia ocupacional e fisioterapia. Consulte cobertura específica pelo WhatsApp."
            }
        },
        {
            "@type": "Question",
            "name": "Onde fica a Fono Inova para atendimento pelo GEAP?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Ficamos no bairro Jundiaí, na Av. Minas Gerais, 405, em Anápolis/GO."
            }
        },
        {
            "@type": "Question",
            "name": "Preciso de encaminhamento para usar o convênio GEAP na Fono Inova?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Entre em contato pelo WhatsApp com seus dados e o convênio GEAP; nossa equipe confirma a documentação necessária antes do agendamento."
            }
        },
        {
            "@type": "Question",
            "name": "Quais especialidades são atendidas pelo convênio GEAP em Anápolis?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Fonoaudiologia infantil, psicologia, terapia ocupacional e fisioterapia. A consulta com neuropediatra é somente particular. Consulte disponibilidade para a necessidade específica do seu filho pelo WhatsApp."
            }
        }
    ]
};
