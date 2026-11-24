import {
  Activity,
  Baby,
  CalendarCheck,
  ClipboardList,
  Dumbbell,
  Flame,
  HeartPulse,
  MessageCircle,
  Repeat,
  Timer,
  Trophy,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";

import type { Profile } from "@/lib/profile";

/*
 * Conteúdo do modelo: CT de Cross Training e Funcional.
 *
 * Regras seguidas (não remover ao personalizar):
 * - CREF do estabelecimento (PJ) e dos professores sempre visíveis (Confef/CREF);
 * - nada de fotos de antes e depois, nem de depoimentos de alunos;
 * - nenhuma promessa ou garantia de resultado (emagrecer X kg, ganhar Y de massa etc.);
 * - não usar a marca "CrossFit" (registrada; só boxes afiliados podem usar). Use "Cross Training".
 */

export type Item = { icon: LucideIcon; title: string; text: string };
export type ScheduleDay = { day: string; slots: { time: string; label: string }[] };

export const content = (P: Profile) => ({
  schemaType: "SportsActivityLocation",
  metaTitle: `${P.name} | ${P.role} em ${P.city}`,
  metaDescription: `${P.name}: ${P.role.toLowerCase()} em ${P.city}. Turmas de cross training, funcional, LPO e mobilidade para iniciantes e avançados. Agende sua aula experimental pelo WhatsApp.`,
  rootTitle: "Modelo de Site para CT de Cross e Funcional | Personalizável",
  rootDescription:
    "Modelo demonstrativo de site para centros de treinamento de cross training e funcional. Personalize nome, logo, fotos, cores, horários e contato. Com LGPD, SEO local e foco em conversão.",

  ctaShort: "Aula experimental",
  ctaLong: "Agendar aula experimental",
  ctaSecondary: "Ver horários",
  waHeader: "Olá! Quero agendar uma aula experimental.",
  waHero: "Olá! Vim pelo site e quero agendar uma aula experimental.",
  waFloat: "Olá! Tenho uma dúvida sobre os treinos.",
  waPlans: "Olá! Quero saber os valores dos planos.",
  waFormIntro: "Quero agendar uma aula experimental.",

  heroEyebrow: `Cross Training e Funcional · ${P.city}`,
  heroTitle: "Treino em grupo, intenso e acompanhado de perto.",
  heroSub: `Aulas de 60 minutos com coach o tempo todo, turmas do iniciante ao avançado e cada movimento adaptado ao seu nível. Venha fazer uma aula experimental em ${P.city}.`,
  heroAlt: "Alunos treinando com kettlebells em um CT de cross training",
  heroBadge: { title: "Primeira aula", text: "Experimental, com avaliação de mobilidade" },
  highlights: [
    { value: "60 min", label: "por aula, com aquecimento e técnica" },
    { value: "até 15", label: "alunos por turma" },
    { value: "5h30–21h", label: "turmas de segunda a sábado" },
    { value: "CREF", label: "coaches registrados no conselho" },
  ],

  servicesEyebrow: "Modalidades",
  servicesTitle: "Escolha como quer treinar",
  servicesSub: "Toda turma tem progressão por nível. Você começa no seu ritmo e evolui com segurança.",
  services: [
    { icon: Flame, title: "Cross Training", text: "Treino do dia com força, ginástica e condicionamento. Cada aula é diferente e tudo pode ser adaptado." },
    { icon: Activity, title: "Funcional", text: "Movimentos do dia a dia com peso do corpo, elásticos e implementos leves, para todas as idades." },
    { icon: Dumbbell, title: "LPO", text: "Levantamento de peso olímpico (arranco e arremesso) com foco em técnica, em turmas reduzidas." },
    { icon: Repeat, title: "Mobilidade", text: "Aulas para soltar quadril, ombros e coluna e melhorar a qualidade dos movimentos." },
    { icon: Users, title: "Turma Iniciante", text: "Primeiras semanas com fundamentos e cargas leves, para quem nunca treinou ou está voltando." },
    { icon: Baby, title: "Cross Kids e Teens", text: "Jogos e movimentos para crianças e adolescentes, com turmas por idade e autorização dos responsáveis." },
  ] as Item[],

  scheduleEyebrow: "Horários",
  scheduleTitle: "Grade de turmas",
  scheduleSub: "Horários de exemplo. A grade pode mudar: confirme a sua turma pelo WhatsApp.",
  schedule: [
    { day: "Seg, Qua e Sex", slots: [
      { time: "05h30", label: "Cross" }, { time: "06h30", label: "Cross" }, { time: "07h30", label: "Funcional" },
      { time: "12h00", label: "Cross" }, { time: "17h30", label: "Iniciante" }, { time: "18h30", label: "Cross" },
      { time: "19h30", label: "Cross" }, { time: "20h30", label: "LPO" },
    ] },
    { day: "Ter e Qui", slots: [
      { time: "05h30", label: "Cross" }, { time: "06h30", label: "Funcional" }, { time: "09h00", label: "Mobilidade" },
      { time: "12h00", label: "Cross" }, { time: "17h00", label: "Kids e Teens" }, { time: "18h30", label: "Cross" },
      { time: "19h30", label: "Iniciante" }, { time: "20h30", label: "Cross" },
    ] },
    { day: "Sábado", slots: [
      { time: "08h00", label: "Treino em dupla" }, { time: "09h30", label: "Cross" }, { time: "10h30", label: "Mobilidade" },
    ] },
  ] as ScheduleDay[],

  stepsEyebrow: "Primeira aula",
  stepsTitle: "Como funciona a aula experimental",
  steps: [
    { icon: MessageCircle, title: "Agende pelo WhatsApp", text: "Escolha o dia e a turma. Avisamos o que levar e a que horas chegar." },
    { icon: ClipboardList, title: "Conversa e avaliação", text: "Chegue 15 minutos antes para falar do seu histórico, de lesões e dos seus objetivos." },
    { icon: Zap, title: "Aula com adaptação", text: "Você treina com a turma, com cargas e movimentos ajustados ao seu nível pelo coach." },
    { icon: CalendarCheck, title: "Escolha o seu plano", text: "Gostou? Mostramos os planos e você escolhe a frequência que cabe na sua rotina." },
  ] as Item[],

  aboutEyebrow: "Equipe",
  aboutTitle: "Coaches com CREF, na turma o tempo todo",
  aboutText: [
    "O treino é em grupo, mas a atenção é individual: o coach corrige a técnica, ajusta a carga e adapta o movimento para cada aluno.",
    "A equipe é formada por profissionais de Educação Física registrados no CREF, com atualização em treinamento de força, ginástica e levantamento olímpico.",
  ],
  aboutAlt: "Head coach orientando um aluno no agachamento com barra",
  coaches: [
    { name: "Rafael Souza", role: "Head coach", register: "CREF 000000-G/DF" },
    { name: "Camila Rocha", role: "Coach · Funcional e Mobilidade", register: "CREF 000000-G/DF" },
    { name: "Bruno Lima", role: "Coach · LPO", register: "CREF 000000-G/DF" },
  ],
  aboutList: [
    "Aquecimento, técnica e treino do dia em toda aula",
    "Escalas para iniciante, intermediário e avançado",
    "Ambiente acolhedor para quem está começando",
  ],

  galleryEyebrow: "Estrutura",
  galleryTitle: "Espaço amplo, equipado e ventilado",
  galleryAlts: [
    "Área de treino com barras, anilhas e racks",
    "Alunos fazendo remada no remo ergométrico",
    "Kettlebells, caixas de salto e cordas organizados",
    "Turma treinando em dupla no fim de semana",
  ],

  plansEyebrow: "Planos",
  plansTitle: "Planos para a sua rotina",
  plansSub: "Valores e condições pelo WhatsApp. Todos os planos dão acesso às turmas do seu nível.",
  plans: [
    { icon: Timer, title: "Aula avulsa", text: "Para visitar o CT ou treinar quando estiver pela cidade." },
    { icon: CalendarCheck, title: "Mensal", text: "Frequência livre ou 3x por semana, renovado mês a mês." },
    { icon: Trophy, title: "Trimestral e semestral", text: "Para quem quer criar o hábito com uma condição melhor." },
    { icon: HeartPulse, title: "Kids e Teens", text: "Turmas por idade, 2x por semana." },
  ] as Item[],

  faqTitle: "Perguntas frequentes",
  faq: [
    { q: "Nunca treinei. Posso começar no cross?", a: "Pode. Todo movimento tem versão para iniciante e a turma de fundamentos ajuda nas primeiras semanas. O coach ajusta cargas e exercícios para você." },
    { q: "A aula experimental é gratuita?", a: "Sim. Basta agendar pelo WhatsApp e escolher a turma. Vagas limitadas por horário." },
    { q: "O que preciso levar?", a: "Roupa de treino, tênis com solado firme, garrafa de água e toalha. Chegue 15 minutos antes da primeira aula." },
    { q: "Tenho uma lesão ou problema de saúde. Posso treinar?", a: "Conte para o coach antes da aula. Em alguns casos, pedimos liberação médica. Os exercícios são adaptados à sua condição." },
    { q: "Qual a idade mínima?", a: "As turmas de Kids e Teens recebem crianças a partir de 7 anos, com autorização dos responsáveis. Adultos de qualquer idade são bem-vindos." },
    { q: "Tem estacionamento e vestiário?", a: "Sim, estacionamento na rua em frente e vestiários masculino e feminino com chuveiro." },
  ],

  formTitle: "Agende sua aula experimental",
  formGoalLabel: "Interesse",
  formGoals: ["Cross Training", "Funcional", "LPO", "Mobilidade", "Turma Iniciante", "Kids e Teens", "Ainda não sei"],
  contactTitle: "Endereço e contato",
  addressLabel: "Endereço do CT",
  hours: "Segunda a sexta, das 5h30 às 21h · Sábados, das 8h às 11h30",
  mapTitle: "Mapa do CT",

  demoTitle: "Personalize este site para o seu CT",
  demoText:
    "Este site é um modelo demonstrativo. O CT, os coaches, os números de CREF, as imagens, os horários e os dados de contato são fictícios e servem apenas como exemplo. A página segue boas práticas de desenvolvimento web (desempenho, celular, acessibilidade, SEO local e conversão) e as orientações do sistema Confef/CREF, e pode ser personalizada com as suas modalidades, horários e identidade visual (logo, cores, fotos e textos).",
  footerEthics:
    "Atividades orientadas por profissionais de Educação Física registrados no CREF. Estabelecimento registrado no CREF da região.",
  footerNote:
    "Antes de começar qualquer atividade física, informe ao coach seu histórico de saúde. Em caso de doenças ou lesões, consulte um médico.",
  privacy: {
    email: "contato@seuct.com.br",
    dataReason: "Interesse (modalidade) e melhor turno",
    uses: ["Agendar a aula experimental;", "Informar horários, planos e endereço do CT."],
    ethics: "obrigações legais e as orientações do sistema Confef/CREF.",
  },
});

export type Content = ReturnType<typeof content>;
