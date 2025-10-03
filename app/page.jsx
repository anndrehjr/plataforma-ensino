"use client"
import Link from "next/link"
import { BookOpen, Users, Award, Video, FileText, BarChart } from "lucide-react"

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">EduPlataforma</h1>
          </div>
          <Link
            href="/login"
            className="px-6 py-2 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
          >
            Entrar
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6 text-balance">
            Transforme a Educação com Nossa Plataforma
          </h2>
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto text-pretty">
            Uma solução completa para professores e alunos. Gerencie aulas, exercícios, notas e muito mais em um só
            lugar.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/login?tipo=aluno"
              className="px-8 py-4 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition-all shadow-md hover:shadow-lg text-lg font-medium"
            >
              Entrar como Aluno
            </Link>
            <Link
              href="/login?tipo=professor"
              className="px-8 py-4 bg-white text-blue-600 border-2 border-blue-600 rounded-2xl hover:bg-blue-50 transition-all shadow-md hover:shadow-lg text-lg font-medium"
            >
              Entrar como Professor
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Recursos da Plataforma</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard
            icon={<Video className="w-12 h-12 text-blue-600" />}
            title="Aulas em Vídeo"
            description="Upload e visualização de aulas em vídeo, PDF e documentos diversos."
          />
          <FeatureCard
            icon={<FileText className="w-12 h-12 text-blue-600" />}
            title="Exercícios e Tarefas"
            description="Crie e gerencie exercícios para seus alunos de forma simples."
          />
          <FeatureCard
            icon={<BarChart className="w-12 h-12 text-blue-600" />}
            title="Relatórios de Desempenho"
            description="Acompanhe o progresso dos alunos com relatórios detalhados."
          />
          <FeatureCard
            icon={<Award className="w-12 h-12 text-blue-600" />}
            title="Sistema de Notas"
            description="Gerencie notas e avaliações de forma organizada."
          />
          <FeatureCard
            icon={<Users className="w-12 h-12 text-blue-600" />}
            title="Perfis Personalizados"
            description="Áreas distintas para professores e alunos com funcionalidades específicas."
          />
          <FeatureCard
            icon={<BookOpen className="w-12 h-12 text-blue-600" />}
            title="Biblioteca de Conteúdo"
            description="Acesse todo o material didático em um só lugar."
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-4xl font-bold mb-6">Pronto para Começar?</h3>
          <p className="text-xl mb-8 text-blue-100">
            Junte-se a milhares de professores e alunos que já usam nossa plataforma.
          </p>
          <Link
            href="/login"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-2xl hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl text-lg font-medium"
          >
            Começar Agora
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2025 EduPlataforma. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all border border-gray-100">
      <div className="mb-4">{icon}</div>
      <h4 className="text-xl font-bold text-gray-900 mb-3">{title}</h4>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}
