import {
  AdditionalMemberTier,
  BenefitItem,
  ComparisonRow,
  FaqItem,
  OptionalShowcaseItem,
  PlanItem,
} from './types';

const WHATSAPP_NUMBER = '5599981997040';

export const buildWhatsAppUrl = (message?: string): string => {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
};

export const siteConfig = {
  brand: {
    name: 'Clube Vivere',
    concept: 'Celebrando Vidas.',
    slogan: 'Porque viver é pra sempre.',
    logoUrl: 'https://i.postimg.cc/fRg0tQP0/Captura-de-tela-2026-02-07-124247.png',
    cnpj: '52.575.549/0001-08',
  },
  contact: {
    whatsapp: WHATSAPP_NUMBER,
    whatsappFormatted: '(99) 98199-7040',
    instagramUrl: 'https://www.instagram.com/clubevivere',
    instagramHandle: '@clubevivere',
    email: 'contato@clubevivere.com.br',
  },
  links: {
    playStore:
      'https://play.google.com/store/apps/details?id=com.dreamsoftware.vivere&pcampaignid=web_share',
    appStore: 'https://apps.apple.com/br/app/clube-vivere-cliente/id6805515913',
    areaAssociado: 'https://clubevivere.clubedahora.com.br/dashboard/login',
    /**
     * Endereços opcionais de contratação direta por modalidade.
     * Enquanto permanecerem vazios, o fluxo direciona automaticamente
     * para o atendimento oficial do Clube Vivere no WhatsApp.
     */
    contratacaoDireta: {
      cuidadoEssencial: '',
      cuidadoPlus: '',
      protecaoEssencial: '',
      protecaoPlus: '',
    },
  },
  paymentMethods: ['Pix', 'Cartão de Crédito', 'Boleto Bancário'],
  maxAdditionalMembers: 4,
  additionalMemberTiers: [
    {
      id: 'sem_telemedicina',
      label: 'Sem telemedicina',
      description: 'Acesso ao Clube de Vantagens (descontos locais e nacionais)',
      monthlyPrice: 10.0,
      kind: 'membro',
    },
    {
      id: 'clinico_geral',
      label: 'Com clínico geral',
      description: 'Telemedicina 24h/7d sem limites + Clube de Vantagens',
      monthlyPrice: 14.9,
      kind: 'membro',
    },
    {
      id: 'especialidades',
      label: 'Com especialidades',
      description: 'Clínico geral 24h + 14 especialidades + Clube de Vantagens',
      monthlyPrice: 19.9,
      kind: 'membro',
    },
    {
      id: 'chtv',
      label: 'CHTV · Entretenimento',
      description:
        'Filmes, séries, canais e esportes · Até 5 perfis e 3 acessos simultâneos',
      monthlyPrice: 7.9,
      kind: 'servico',
    },
    {
      id: 'telepet',
      label: 'Telepet 24h',
      description:
        'Atendimento veterinário online 24h para os animais de toda a família',
      monthlyPrice: 7.9,
      kind: 'servico',
    },
  ] as AdditionalMemberTier[],
  plans: [
    {
      id: 'cuidado-essencial',
      category: 'saude',
      name: 'Vivere Cuidado Essencial',
      shortName: 'Cuidado Essencial',
      tagline:
        'Telemedicina com clínico geral 24h/7d sem limites e Clube de Vantagens local e nacional.',
      monthlyPrice: 19.9,
      priceLabel: '19,90',
      priceSublabel: '/mês para o titular',
      includesFuneral: false,
      features: [
        'Telemedicina com clínico geral 24h por dia, 7 dias por semana, sem limites de uso',
        'Clube de Vantagens com descontos locais e nacionais',
        'Cartão virtual disponível no aplicativo',
        'Até 4 membros adicionais conforme regras de contratação',
        'Opcionais CHTV e Telepet disponíveis por R$ 7,90/mês cada',
      ],
      recommended: false,
      ctaLabel: 'Contratar Cuidado Essencial',
      whatsappContext:
        'Olá! Gostaria de contratar o plano Vivere Cuidado Essencial (R$ 19,90/mês).',
    },
    {
      id: 'cuidado-plus',
      category: 'saude',
      name: 'Vivere Cuidado Plus',
      shortName: 'Cuidado Plus',
      tagline:
        'Clínico geral 24h sem limites, 14 especialidades médicas por agendamento e descontos locais e nacionais.',
      monthlyPrice: 24.9,
      priceLabel: '24,90',
      priceSublabel: '/mês para o titular',
      includesFuneral: false,
      features: [
        'Clínico geral 24h/7d sem limites de uso',
        '14 especialidades por agendamento (1x/mês; Nutrição e Psicologia 2x/mês)',
        'Clube de Vantagens com descontos locais e nacionais',
        'Até 4 membros adicionais conforme regras de contratação',
        'Opcionais CHTV e Telepet disponíveis por R$ 7,90/mês cada',
      ],
      recommended: true,
      ctaLabel: 'Contratar Cuidado Plus',
      whatsappContext:
        'Olá! Gostaria de contratar o plano Vivere Cuidado Plus (R$ 24,90/mês).',
    },
    {
      id: 'protecao-essencial',
      category: 'protecao',
      name: 'Vivere Proteção Funeral',
      shortName: 'Proteção Funeral',
      tagline:
        'Assistência funerária integrada à telemedicina 24h com clínico geral e Clube de Vantagens.',
      monthlyPrice: null,
      priceLabel: 'Sob consulta',
      priceSublabel: 'Valores e condições no atendimento oficial',
      includesFuneral: true,
      funeralHighlight: 'Assistência Funerária incluída',
      features: [
        'Assistência Funerária incluída conforme condições vigentes',
        'Telemedicina com clínico geral 24h/7d sem limites de uso',
        'Clube de Vantagens com descontos locais e nacionais',
        'Gestão da assinatura e cartão virtual pelo aplicativo',
        'Condições de contratação apresentadas pela equipe Vivere',
      ],
      recommended: false,
      ctaLabel: 'Consultar Proteção Funeral',
      whatsappContext:
        'Olá! Gostaria de conhecer os valores e condições do plano Vivere Proteção Funeral (com Assistência Funerária).',
    },
    {
      id: 'protecao-plus',
      category: 'protecao',
      name: 'Vivere Proteção Funeral Plus',
      shortName: 'Proteção Funeral Plus',
      tagline:
        'Nossa proteção mais completa: assistência funerária, clínico geral 24h e 14 especialidades médicas.',
      monthlyPrice: null,
      priceLabel: 'Sob consulta',
      priceSublabel: 'Valores e condições no atendimento oficial',
      includesFuneral: true,
      funeralHighlight: 'Assistência Funerária incluída',
      features: [
        'Assistência Funerária incluída conforme condições vigentes',
        'Clínico geral 24h/7d sem limites + 14 especialidades por agendamento',
        'Clube de Vantagens com descontos locais e nacionais',
        'Gestão da assinatura e cartão virtual pelo aplicativo',
        'Condições de contratação apresentadas pela equipe Vivere',
      ],
      recommended: true,
      ctaLabel: 'Consultar Proteção Funeral Plus',
      whatsappContext:
        'Olá! Gostaria de conhecer os valores e condições do plano Vivere Proteção Funeral Plus (com Assistência Funerária).',
    },
  ] as PlanItem[],
  comparisonRows: [
    {
      feature: 'Assistência Funerária',
      cuidadoEssencial: 'Não incluída',
      cuidadoPlus: 'Não incluída',
      protecaoEssencial: 'Incluída',
      protecaoPlus: 'Incluída',
    },
    {
      feature: 'Clínico Geral Online',
      cuidadoEssencial: '24h/7d · Sem limites',
      cuidadoPlus: '24h/7d · Sem limites',
      protecaoEssencial: '24h/7d · Sem limites',
      protecaoPlus: '24h/7d · Sem limites',
    },
    {
      feature: '14 Especialidades Médicas',
      cuidadoEssencial: '—',
      cuidadoPlus: 'Agendamento (1x/mês; Nutri e Psico 2x)',
      protecaoEssencial: '—',
      protecaoPlus: 'Agendamento (1x/mês; Nutri e Psico 2x)',
    },
    {
      feature: 'Clube de Vantagens',
      cuidadoEssencial: 'Locais e nacionais',
      cuidadoPlus: 'Locais e nacionais',
      protecaoEssencial: 'Locais e nacionais',
      protecaoPlus: 'Locais e nacionais',
    },
    {
      feature: 'Membros adicionais',
      cuidadoEssencial: 'Até 4 (opcional)',
      cuidadoPlus: 'Até 4 (opcional)',
      protecaoEssencial: 'Conforme regras',
      protecaoPlus: 'Conforme regras',
    },
    {
      feature: 'CHTV e Telepet 24h',
      cuidadoEssencial: 'R$ 7,90/mês cada',
      cuidadoPlus: 'R$ 7,90/mês cada',
      protecaoEssencial: 'R$ 7,90/mês cada',
      protecaoPlus: 'R$ 7,90/mês cada',
    },
  ] as ComparisonRow[],
  benefits: [
    {
      id: 'telemedicina',
      number: '01',
      title: 'Telemedicina',
      description:
        'Atendimento médico online com clínico geral 24h por dia, 7 dias por semana e sem limites de uso.',
      icon: 'telemedicina',
      targetCategory: 'saude',
    },
    {
      id: 'especialidades',
      number: '02',
      title: 'Especialidades Médicas',
      description:
        '14 especialidades por agendamento (1x/mês; Nutrição e Psicologia até 2x/mês) nos planos Plus.',
      icon: 'especialidades',
      targetCategory: 'saude',
    },
    {
      id: 'vantagens',
      number: '03',
      title: 'Clube de Vantagens',
      description:
        'Descontos locais e também nacionais em estabelecimentos parceiros.',
      icon: 'vantagens',
      targetCategory: 'saude',
    },
    {
      id: 'entretenimento',
      number: '04',
      title: 'Entretenimento · CHTV',
      description:
        'Filmes, séries, canais e esportes com até 5 perfis e 3 acessos simultâneos por R$ 7,90/mês.',
      icon: 'entretenimento',
      targetCategory: 'saude',
    },
    {
      id: 'telepet',
      number: '05',
      title: 'Telepet',
      description:
        'Atendimento veterinário online 24 horas por dia para os animais de toda a família por R$ 7,90/mês.',
      icon: 'telepet',
      targetCategory: 'saude',
    },
    {
      id: 'funeraria',
      number: '06',
      title: 'Assistência Funerária',
      description:
        'Proteção e acolhimento para sua família nos planos Vivere Proteção Funeral e Proteção Funeral Plus.',
      icon: 'funeraria',
      targetCategory: 'protecao',
    },
  ] as BenefitItem[],
  optionalsShowcase: [
    {
      id: 'telemedicina',
      tabLabel: 'Telemedicina 24h',
      icon: 'telemedicina',
      eyebrow: 'Saúde digital · 24h/7d',
      title: 'Telemedicina com Clínico Geral 24h e Ilimitada',
      summary:
        'Atendimento médico online com clínico geral disponível 24 horas por dia, 7 dias por semana e sem limites de uso. Cuide de você e da sua família pelo celular ou computador a qualquer hora, sem filas ou deslocamentos.',
      priceValue: 'A partir de R$ 19,90/mês',
      priceDetail:
        'Incluída para o titular no Cuidado Essencial · Membro adicional por R$ 14,90/mês',
      examples: [
        'Atendimento médico online 24 horas por dia, 7 dias por semana',
        'Uso ilimitado com clínico geral — sem restrição mensal de consultas',
        'Acesso prático direto pelo aplicativo Clube Vivere onde você estiver',
        'Também incluída nos planos Vivere Proteção Funeral e Proteção Funeral Plus',
      ],
      ctaLabel: 'Ver planos com Telemedicina',
      ctaAction: 'planos_saude',
      imageUrl: '',
    },
    {
      id: 'especialidades',
      tabLabel: '14 Especialidades',
      icon: 'especialidades',
      eyebrow: 'Cuidado especializado · Por agendamento',
      title: '14 Especialidades Médicas por Agendamento',
      summary:
        'Nos planos Plus, além do clínico geral 24h sem limites, você tem acesso a 14 especialidades médicas mediante agendamento: 1 consulta por mês por especialidade, com Nutrição e Psicologia disponíveis até 2 vezes ao mês.',
      priceValue: 'A partir de R$ 24,90/mês',
      priceDetail:
        'Incluída para o titular no Cuidado Plus · Membro adicional por R$ 19,90/mês',
      examples: [
        'Atendimento exclusivamente por agendamento prévio',
        'Limite de 1 consulta por mês nas especialidades médicas',
        'Nutrição e Psicologia com direito a 2 atendimentos por mês',
        'Disponível no Vivere Cuidado Plus e Vivere Proteção Funeral Plus',
      ],
      specialties: [
        'Cardiologia',
        'Geriatria',
        'Pediatria',
        'Ginecologia',
        'Urologia',
        'Neurologia',
        'Obstetrícia',
        'Nutrição (2x/mês)',
        'Ortopedia',
        'Psiquiatria',
        'Psicologia (2x/mês)',
        'Endocrinologia',
        'Otorrinolaringologia',
        'Dermatologia',
      ],
      ctaLabel: 'Ver plano Cuidado Plus',
      ctaAction: 'planos_saude',
      imageUrl: '',
    },
    {
      id: 'vantagens',
      tabLabel: 'Clube de Vantagens',
      icon: 'vantagens',
      eyebrow: 'Benefícios locais e nacionais',
      title: 'Clube de Vantagens com Descontos Locais e Nacionais',
      summary:
        'Aproveite economia real no seu dia a dia com descontos em estabelecimentos parceiros locais e também em redes nacionais, com acesso imediato pelo cartão virtual no aplicativo Clube Vivere.',
      priceValue: 'Incluso em todos os planos',
      priceDetail:
        'Membro adicional apenas com Clube de Vantagens (sem telemedicina): R$ 10,00/mês',
      examples: [
        'Descontos em estabelecimentos parceiros locais na sua região',
        'Benefícios e condições especiais também em marcas e redes nacionais',
        'Cartão virtual de associado disponível direto no aplicativo Android e iOS',
        'Ideal para incluir até 4 familiares no clube mesmo sem telemedicina',
      ],
      ctaLabel: 'Simular com membros adicionais',
      ctaAction: 'simulador',
      imageUrl: '',
    },
    {
      id: 'entretenimento',
      tabLabel: 'CHTV · Entretenimento',
      icon: 'entretenimento',
      eyebrow: 'Plataforma de streaming · Opcional',
      title: 'CHTV — Filmes, Séries, Canais e Esportes',
      summary:
        'A CHTV é a plataforma de entretenimento do Clube Vivere com filmes, séries, canais e esportes para toda a casa. Crie até 5 perfis em uma única conta e aproveite até 3 acessos simultâneos por apenas R$ 7,90 por mês.',
      priceValue: 'R$ 7,90/mês',
      priceDetail:
        'Serviço opcional · Até 5 perfis em uma única conta com 3 acessos simultâneos',
      examples: [
        'Filmes, séries, canais ao vivo e programação esportiva em um só lugar',
        'Até 5 perfis individuais dentro de uma única assinatura',
        'Até 3 telas assistindo simultaneamente ao mesmo tempo',
        'Pode ser adicionado facilmente à sua composição no simulador',
      ],
      ctaLabel: 'Adicionar CHTV no simulador',
      ctaAction: 'simulador',
      whatsappMessage:
        'Olá! Gostaria de adicionar o opcional CHTV (R$ 7,90/mês — até 5 perfis e 3 acessos simultâneos) à minha assinatura Clube Vivere.',
      imageUrl: '',
    },
    {
      id: 'telepet',
      tabLabel: 'Telepet',
      icon: 'telepet',
      eyebrow: 'Cuidado veterinário 24h · Opcional',
      title: 'Telepet 24h — Para os Animais de Toda a Família',
      summary:
        'Cuidado veterinário online disponível 24 horas por dia para atender os animais de toda a família. Praticidade e acolhimento para tirar dúvidas e cuidar da saúde do seu pet sem estresse, por apenas R$ 7,90 mensais.',
      priceValue: 'R$ 7,90/mês',
      priceDetail:
        'Serviço opcional · Atendimento 24 horas por dia cobrindo os pets da família',
      examples: [
        'Atendimento veterinário online disponível 24 horas por dia',
        'Atende os animais de toda a família em um único opcional',
        'Orientação rápida de bem-estar, rotina e cuidados sem sair de casa',
        'Pode ser incluído diretamente na sua simulação de assinatura',
      ],
      ctaLabel: 'Adicionar Telepet no simulador',
      ctaAction: 'simulador',
      whatsappMessage:
        'Olá! Gostaria de adicionar o opcional Telepet 24h (R$ 7,90/mês para os animais da família) à minha assinatura Clube Vivere.',
      imageUrl: '',
    },
    {
      id: 'funeraria',
      tabLabel: 'Proteção Funeral',
      icon: 'funeraria',
      eyebrow: 'Amparo familiar',
      title: 'Assistência Funerária — Proteção Funeral e Funeral Plus',
      summary:
        'Acolhimento, organização e tranquilidade para sua família nos momentos mais delicados. Disponível exclusivamente nas modalidades Vivere Proteção Funeral e Vivere Proteção Funeral Plus.',
      priceValue: 'Inclusa nos planos Proteção Funeral',
      priceDetail:
        'Valores e condições vigentes apresentados com transparência pelo atendimento oficial',
      examples: [
        'Vivere Proteção Funeral: Assistência Funerária + Clínico Geral 24h sem limites + Clube de Vantagens',
        'Vivere Proteção Funeral Plus: Assistência Funerária + Clínico Geral 24h + 14 Especialidades + Clube de Vantagens',
        'Atendimento humano e dedicado pela equipe oficial do Clube Vivere',
        'Regras, valores e condições detalhados antes da contratação',
      ],
      ctaLabel: 'Ver planos Proteção Funeral',
      ctaAction: 'planos_protecao',
      imageUrl: '',
    },
  ] as OptionalShowcaseItem[],
  partnerLogos: [
    'https://i.postimg.cc/pVhDJhm0/1.png',
    'https://i.postimg.cc/7ZD04Kmm/2.png',
    'https://i.postimg.cc/nLhmjC8C/3.png',
    'https://i.postimg.cc/SswYvdnf/4.png',
    'https://i.postimg.cc/LXrgbDJb/5.png',
    'https://i.postimg.cc/t42Zjp1x/6.png',
    'https://i.postimg.cc/XYQGb4Z5/7.png',
    'https://i.postimg.cc/XYQGb4Zd/8.png',
    'https://i.postimg.cc/t42Zjp1P/9.png',
    'https://i.postimg.cc/mg8zsBcY/10.png',
    'https://i.postimg.cc/yNxJ6t9k/11.png',
    'https://i.postimg.cc/PqJLf9ZL/12.png',
    'https://i.postimg.cc/HLnJWR5j/13.png',
    'https://i.postimg.cc/yNxJ6t9Z/14.png',
    'https://i.postimg.cc/FKzfF8c0/15.png',
    'https://i.postimg.cc/zfvLD6WK/16.png',
    'https://i.postimg.cc/fby3WpXx/17.png',
    'https://i.postimg.cc/3wNyrVpj/18.png',
    'https://i.postimg.cc/rpsdy3WC/19.png',
    'https://i.postimg.cc/PqJLf9Zy/20.png',
    'https://i.postimg.cc/tgJ1RwPN/21.png',
    'https://i.postimg.cc/wBMtxZJF/22.png',
    'https://i.postimg.cc/7LhCPd7K/23.png',
    'https://i.postimg.cc/jj2WqmN8/24.png',
    'https://i.postimg.cc/CK5ZMXDP/25.png',
    'https://i.postimg.cc/25yqjMv9/26.png',
    'https://i.postimg.cc/GptB3VYS/27.png',
    'https://i.postimg.cc/Jh0y7vJ2/28.png',
    'https://i.postimg.cc/wBMtxZJr/29.png',
    'https://i.postimg.cc/cJCK12Yj/30.png',
    'https://i.postimg.cc/xdZXX5y6/31.png',
    'https://i.postimg.cc/QMzFFmk6/32.png',
  ],
  faq: [
    {
      id: 'como-funciona',
      question: 'Como funciona a assinatura do Clube Vivere?',
      answer:
        'Você escolhe a modalidade ideal — Cuidado e Saúde ou Proteção Funeral — e realiza a contratação pelos nossos canais oficiais ou pelo aplicativo Clube Vivere. O pagamento pode ser feito por Pix, Cartão de Crédito ou Boleto Bancário, e a gestão dos seus benefícios fica disponível diretamente no app.',
    },
    {
      id: 'adicionar-membros',
      question: 'Como adicionar membros e opcionais à minha assinatura?',
      answer:
        'Cada assinatura permite incluir até quatro membros adicionais: sem telemedicina (R$ 10,00/mês), com clínico geral 24h (R$ 14,90/mês) ou com 14 especialidades (R$ 19,90/mês). Além disso, você pode adicionar a CHTV (R$ 7,90/mês, com até 5 perfis e 3 acessos simultâneos) e o Telepet 24h (R$ 7,90/mês para os animais da família) diretamente no simulador.',
    },
    {
      id: 'diferenca-telemedicina',
      question: 'Qual a diferença entre clínico geral e as 14 especialidades?',
      answer:
        'O clínico geral funciona 24 horas por dia, 7 dias por semana e sem limites de uso. Já nos planos Plus, além do clínico geral 24h, você conta com 14 especialidades médicas exclusivamente por agendamento (Cardiologia, Geriatria, Pediatria, Ginecologia, Urologia, Neurologia, Obstetrícia, Nutrição, Ortopedia, Psiquiatria, Psicologia, Endocrinologia, Otorrinolaringologia e Dermatologia), com 1 consulta por mês — sendo que Nutrição e Psicologia podem ser feitas até 2 vezes por mês.',
    },
    {
      id: 'beneficios-app',
      question: 'Quais benefícios posso acessar pelo aplicativo Clube Vivere?',
      answer:
        'Pelo aplicativo disponível para Android e iOS, você acessa seu cartão virtual, inicia consultas de telemedicina 24h ou agenda especialidades, consulta descontos locais e nacionais do Clube de Vantagens e acompanha opcionais contratados como CHTV e Telepet 24h.',
    },
    {
      id: 'assistencia-funeraria',
      question: 'Como funcionam os planos Vivere Proteção Funeral?',
      answer:
        'As modalidades Vivere Proteção Funeral e Vivere Proteção Funeral Plus combinam a Assistência Funerária com os serviços de saúde correspondentes e o Clube de Vantagens local e nacional. Os valores e condições vigentes são apresentados com transparência pela nossa equipe no atendimento oficial.',
    },
    {
      id: 'atendimento-suporte',
      question: 'Como encontrar atendimento e suporte oficial?',
      answer:
        'Você pode falar diretamente com nossa equipe pelo WhatsApp oficial, enviar uma mensagem para contato@clubevivere.com.br ou acessar a Área do Associado no portal online e no aplicativo Clube Vivere.',
    },
  ] as FaqItem[],
};
