"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Sidebar from "@/components/sidebar"
import { Play, FileText, Award, CheckCircle, Clock } from "lucide-react"
import { mockAulas, mockExercicios, mockNotasAluno } from "@/data/mocks"

export default function DashboardAluno() {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState("aulas")

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    const parsedUser = JSON.parse(userData)
    if (parsedUser.type !== "aluno") {
      router.push("/professor")
      return
    }
    setUser(parsedUser)
  }, [router])

  if (!user) return null

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar userType="aluno" userName={user.name} />

      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Meu Aprendizado</h1>
            <p className="text-gray-600">Olá, {user.name}! Continue seus estudos.</p>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <StatCard
              icon={<Play className="w-6 h-6" />}
              title="Aulas Disponíveis"
              value={mockAulas.length}
              color="blue"
            />
            <StatCard
              icon={<FileText className="w-6 h-6" />}
              title="Exercícios"
              value={mockExercicios.length}
              color="green"
            />
            <StatCard icon={<CheckCircle className="w-6 h-6" />} title="Concluídos" value="12" color="purple" />
            <StatCard icon={<Award className="w-6 h-6" />} title="Média Geral" value="8.5" color="yellow" />
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
            <div className="border-b border-gray-200">
              <div className="flex">
                <TabButton active={activeTab === "aulas"} onClick={() => setActiveTab("aulas")}>
                  Minhas Aulas
                </TabButton>
                <TabButton active={activeTab === "exercicios"} onClick={() => setActiveTab("exercicios")}>
                  Exercícios
                </TabButton>
                <TabButton active={activeTab === "notas"} onClick={() => setActiveTab("notas")}>
                  Minhas Notas
                </TabButton>
              </div>
            </div>

            <div className="p-6">
              {activeTab === "aulas" && <AulasTab aulas={mockAulas} />}
              {activeTab === "exercicios" && <ExerciciosTab exercicios={mockExercicios} />}
              {activeTab === "notas" && <NotasTab notas={mockNotasAluno} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon, title, value, color }) {
  const colors = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    purple: "bg-purple-100 text-purple-600",
    yellow: "bg-yellow-100 text-yellow-600",
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
      <div className={`inline-flex p-3 rounded-xl ${colors[color]} mb-4`}>{icon}</div>
      <p className="text-gray-600 text-sm mb-1">{title}</p>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
    </div>
  )
}

function TabButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-4 font-medium transition-all ${
        active ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600 hover:text-gray-900"
      }`}
    >
      {children}
    </button>
  )
}

function AulasTab({ aulas }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-gray-900 mb-6">Aulas Disponíveis</h3>

      <div className="grid md:grid-cols-2 gap-4">
        {aulas.map((aula) => (
          <AulaCard key={aula.id} aula={aula} />
        ))}
      </div>
    </div>
  )
}

function AulaCard({ aula }) {
  const [assistida, setAssistida] = useState(false)

  return (
    <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 hover:shadow-md transition-all">
      <div className="flex items-start gap-3 mb-3">
        <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
          <Play className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900 mb-1">{aula.titulo}</h4>
          <p className="text-sm text-gray-600 mb-2">{aula.descricao}</p>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="px-2 py-1 bg-white rounded-lg">{aula.tipo.toUpperCase()}</span>
            <span>{aula.duracao}</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => setAssistida(!assistida)}
        className={`w-full py-2 rounded-lg font-medium transition-all ${
          assistida ? "bg-green-100 text-green-700" : "bg-blue-600 text-white hover:bg-blue-700"
        }`}
      >
        {assistida ? "✓ Assistida" : "Assistir Aula"}
      </button>
    </div>
  )
}

function ExerciciosTab({ exercicios }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-gray-900 mb-6">Exercícios e Tarefas</h3>

      <div className="space-y-4">
        {exercicios.map((exercicio) => (
          <ExercicioCard key={exercicio.id} exercicio={exercicio} />
        ))}
      </div>
    </div>
  )
}

function ExercicioCard({ exercicio }) {
  const [status, setStatus] = useState("pendente")

  return (
    <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 hover:shadow-md transition-all">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900 mb-1">{exercicio.titulo}</h4>
          <p className="text-sm text-gray-600 mb-2">{exercicio.descricao}</p>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Clock className="w-4 h-4" />
            <span>Prazo: {exercicio.prazo}</span>
            <span className="px-2 py-1 bg-white rounded-lg">{exercicio.questoes} questões</span>
          </div>
        </div>
        <span
          className={`px-3 py-1 rounded-lg text-sm font-medium ${
            status === "concluido" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {status === "concluido" ? "Concluído" : "Pendente"}
        </span>
      </div>

      {status === "pendente" && (
        <button
          onClick={() => setStatus("concluido")}
          className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all font-medium"
        >
          Fazer Exercício
        </button>
      )}
    </div>
  )
}

function NotasTab({ notas }) {
  const calcularMedia = () => {
    const soma = notas.reduce((acc, nota) => acc + nota.nota, 0)
    return (soma / notas.length).toFixed(1)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-gray-900">Minhas Notas</h3>
        <div className="text-right">
          <p className="text-sm text-gray-600">Média Geral</p>
          <p className="text-3xl font-bold text-blue-600">{calcularMedia()}</p>
        </div>
      </div>

      <div className="space-y-3">
        {notas.map((nota) => (
          <NotaCard key={nota.id} nota={nota} />
        ))}
      </div>

      {/* Gráfico de Desempenho */}
      <div className="mt-8 p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl">
        <h4 className="font-bold text-gray-900 mb-4">Desempenho por Categoria</h4>
        <div className="space-y-3">
          <ProgressBar label="Exercícios" value={85} color="blue" />
          <ProgressBar label="Participação" value={92} color="green" />
          <ProgressBar label="Provas" value={78} color="purple" />
        </div>
      </div>
    </div>
  )
}

function NotaCard({ nota }) {
  return (
    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border border-gray-200">
      <div>
        <h4 className="font-semibold text-gray-900">{nota.atividade}</h4>
        <p className="text-sm text-gray-600">{nota.data}</p>
      </div>
      <div className="text-right">
        <p className={`text-2xl font-bold ${nota.nota >= 7 ? "text-green-600" : "text-yellow-600"}`}>
          {nota.nota.toFixed(1)}
        </p>
        <p className="text-xs text-gray-500">de 10.0</p>
      </div>
    </div>
  )
}

function ProgressBar({ label, value, color }) {
  const colors = {
    blue: "bg-blue-600",
    green: "bg-green-600",
    purple: "bg-purple-600",
  }

  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="font-medium text-gray-700">{label}</span>
        <span className="text-gray-600">{value}%</span>
      </div>
      <div className="h-2 bg-white rounded-full overflow-hidden">
        <div className={`h-full ${colors[color]} transition-all duration-500`} style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}
