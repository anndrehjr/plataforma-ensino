// Mock de Aulas
export const mockAulas = [
  {
    id: 1,
    titulo: "Introdução ao React",
    descricao: "Aprenda os conceitos básicos do React e componentes",
    tipo: "video",
    duracao: "45 min",
  },
  {
    id: 2,
    titulo: "JavaScript Avançado",
    descricao: "Conceitos avançados de JavaScript ES6+",
    tipo: "video",
    duracao: "1h 20min",
  },
  {
    id: 3,
    titulo: "Guia de Tailwind CSS",
    descricao: "Material completo sobre Tailwind CSS",
    tipo: "pdf",
    duracao: "35 páginas",
  },
  {
    id: 4,
    titulo: "Hooks do React",
    descricao: "useState, useEffect e hooks personalizados",
    tipo: "video",
    duracao: "55 min",
  },
  {
    id: 5,
    titulo: "Next.js Fundamentos",
    descricao: "Introdução ao framework Next.js",
    tipo: "video",
    duracao: "1h 10min",
  },
  {
    id: 6,
    titulo: "Apostila de CSS Grid",
    descricao: "Guia completo de CSS Grid Layout",
    tipo: "pdf",
    duracao: "28 páginas",
  },
]

// Mock de Exercícios
export const mockExercicios = [
  {
    id: 1,
    titulo: "Exercício: Componentes React",
    descricao: "Crie 3 componentes funcionais com props",
    prazo: "7 dias",
    questoes: 5,
  },
  {
    id: 2,
    titulo: "Prática: JavaScript ES6",
    descricao: "Resolva problemas usando arrow functions e destructuring",
    prazo: "5 dias",
    questoes: 8,
  },
  {
    id: 3,
    titulo: "Projeto: Landing Page",
    descricao: "Desenvolva uma landing page responsiva com Tailwind",
    prazo: "14 dias",
    questoes: 1,
  },
  {
    id: 4,
    titulo: "Quiz: Hooks do React",
    descricao: "Teste seus conhecimentos sobre React Hooks",
    prazo: "3 dias",
    questoes: 10,
  },
]

// Mock de Alunos (para o professor)
export const mockAlunos = [
  {
    id: 1,
    nome: "João Silva",
    email: "joao@email.com",
    aulasAssistidas: 12,
    exerciciosFeitos: 8,
    media: 8.5,
  },
  {
    id: 2,
    nome: "Maria Santos",
    email: "maria@email.com",
    aulasAssistidas: 15,
    exerciciosFeitos: 10,
    media: 9.2,
  },
  {
    id: 3,
    nome: "Pedro Costa",
    email: "pedro@email.com",
    aulasAssistidas: 8,
    exerciciosFeitos: 5,
    media: 7.1,
  },
  {
    id: 4,
    nome: "Ana Oliveira",
    email: "ana@email.com",
    aulasAssistidas: 14,
    exerciciosFeitos: 9,
    media: 8.8,
  },
  {
    id: 5,
    nome: "Carlos Souza",
    email: "carlos@email.com",
    aulasAssistidas: 10,
    exerciciosFeitos: 7,
    media: 7.5,
  },
]

// Mock de Notas do Aluno
export const mockNotasAluno = [
  {
    id: 1,
    atividade: "Exercício: Componentes React",
    nota: 9.0,
    data: "15/01/2025",
  },
  {
    id: 2,
    atividade: "Prática: JavaScript ES6",
    nota: 8.5,
    data: "20/01/2025",
  },
  {
    id: 3,
    atividade: "Quiz: Hooks do React",
    nota: 7.8,
    data: "25/01/2025",
  },
  {
    id: 4,
    atividade: "Projeto: Landing Page",
    nota: 9.5,
    data: "30/01/2025",
  },
  {
    id: 5,
    atividade: "Prova: React Fundamentos",
    nota: 8.2,
    data: "05/02/2025",
  },
]
