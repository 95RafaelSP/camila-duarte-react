import {
  CalendarHeart,
  FileCheck2,
  FileText,
  FolderOpen,
  MessageCircle,
  MessagesSquare,
  Scale,
  Sprout,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

export type Modality = "presencial" | "online";
export type AreaId = "divorcio" | "guarda" | "inventario" | "planejamento";

export interface PracticeArea {
  id: AreaId;
  title: string;
  summary: string;
  description: string;
  documents: string[];
  icon: LucideIcon;
}

export const practiceAreas: PracticeArea[] = [
  {
    id: "divorcio",
    title: "Divórcio e partilha",
    summary: "Entenda os caminhos da separação e a divisão dos bens.",
    description:
      "A orientação começa pela compreensão da situação familiar e patrimonial. Na conversa inicial, organizamos os fatos, identificamos os documentos relevantes e explicamos os caminhos possíveis para a separação e a partilha, sem antecipar resultados.",
    documents: [
      "Documentos pessoais e certidão de casamento",
      "Relação inicial de bens, dívidas e renda",
      "Documentos de imóveis, veículos e contas, quando houver",
    ],
    icon: Scale,
  },
  {
    id: "guarda",
    title: "Guarda e convivência",
    summary: "Organize acordos, horários e responsabilidades na rotina da família.",
    description:
      "A conversa considera a rotina das crianças, as responsabilidades de cada responsável e as possibilidades de diálogo. A orientação ajuda a organizar questões de guarda, convivência e decisões cotidianas com clareza e cuidado.",
    documents: [
      "Documentos pessoais dos responsáveis e da criança",
      "Informações sobre rotina, escola e atividades",
      "Acordos ou conversas anteriores que possam ajudar a contextualizar",
    ],
    icon: UsersRound,
  },
  {
    id: "inventario",
    title: "Inventário",
    summary: "Entenda as etapas para organizar documentos e partilhar os bens.",
    description:
      "O primeiro atendimento reúne as informações sobre a família, os bens e os documentos disponíveis. A partir desse panorama, explicamos as etapas do inventário e os pontos que precisam ser organizados antes de qualquer encaminhamento.",
    documents: [
      "Certidão de óbito e documentos do inventariante",
      "Documentos dos herdeiros e do cônjuge, quando houver",
      "Relação de bens e documentos patrimoniais disponíveis",
    ],
    icon: FileText,
  },
  {
    id: "planejamento",
    title: "Planejamento sucessório",
    summary: "Conheça formas de preparar a sucessão em vida.",
    description:
      "O planejamento sucessório começa pela escuta dos objetivos familiares e pela compreensão do patrimônio. A orientação apresenta possibilidades jurídicas para organizar decisões em vida, sempre considerando o contexto de cada família.",
    documents: [
      "Relação do patrimônio e dos objetivos familiares",
      "Documentos de bens e participações societárias, quando houver",
      "Informações sobre a composição familiar",
    ],
    icon: Sprout,
  },
];

export const attendanceSteps = [
  {
    number: "01",
    title: "Primeiro contato",
    text: "Conte brevemente o que aconteceu.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Documentos",
    text: "Veja o que vale reunir antes da consulta.",
    icon: FolderOpen,
  },
  {
    number: "03",
    title: "Conversa",
    text: "Entenda os caminhos para o seu caso.",
    icon: MessagesSquare,
  },
  {
    number: "04",
    title: "Orientação",
    text: "Receba a orientação sobre o próximo passo.",
    icon: FileCheck2,
  },
  {
    number: "05",
    title: "Acompanhamento",
    text: "Combine as etapas, se precisar de acompanhamento.",
    icon: CalendarHeart,
  },
];

export const faqs = [
  {
    question: "Que documentos devo levar?",
    answer: "O primeiro contato serve para definir o que é relevante para o seu caso.",
  },
  {
    question: "Preciso já ter um acordo?",
    answer: "Você pode procurar orientação mesmo que ainda esteja conversando com a outra parte.",
  },
  {
    question: "Posso ser atendida on-line?",
    answer: "Sim. Combinamos o horário e enviamos as instruções para a conversa por vídeo.",
  },
  {
    question: "O atendimento é sigiloso?",
    answer:
      "Sim. Todas as informações compartilhadas são tratadas com confidencialidade profissional.",
  },
  {
    question: "Como são alinhadas as próximas etapas?",
    answer:
      "Após a conversa inicial, você recebe um resumo claro das opções jurídicas possíveis e de como avançar, se desejar.",
  },
];

export const attendanceBenefits = [
  {
    title: "Conversa com a advogada",
    text: "Você explica sua situação diretamente a quem orienta o atendimento.",
    icon: MessageCircle,
  },
  {
    title: "Opções por escrito",
    text: "Conforme o caso, organizamos os documentos e os próximos passos.",
    icon: FileCheck2,
  },
  {
    title: "Planejamento familiar",
    text: "A orientação pode começar antes de um conflito ou de uma decisão.",
    icon: CalendarHeart,
  },
];
