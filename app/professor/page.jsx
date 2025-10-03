"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Sidebar from "@/components/sidebar"
import { Upload, Plus, Users, FileText, Video, File } from "lucide-react"
import { mockAulas, mockExercicios, mockAlunos } from "@/data/mocks"

export default function DashboardProfessor() {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState("aulas")
  const [aulas, setAulas] = useState(mockAulas)
  const [exercicios, setExercicios] = useState(mockExercicios)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [showExercicioModal, setShowExercicioModal] = useState(false)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    const parsedUser = JSON.parse(userData)
    if (parsedUser.type !== "professor") {
      router.push("/aluno")
      return
    }
    setUser(parsedUser)
  }, [router])

  if (!user) return null

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar userType="professor" userName={user.name} />

      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard do Professor</h1>
            <p className="text-gray-600">Bem-vindo, {user.name}! Gerencie suas aulas e exercícios.</p>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <StatCard icon={<Video className="w-6 h-6" />} title="Total de Aulas" value={aulas.length} color="blue" />
            <StatCard
              icon={<FileText className="w-6 h-6" />}
              title="Exercícios"
              value={exercicios.length}
              color="green"
            />
            <StatCard icon={<Users className="w-6 h-6" />} title="Alunos" value={mockAlunos.length} color="purple" />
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
                <TabButton active={activeTab === "relatorios"} onClick={() => setActiveTab("relatorios")}>
                  Relatórios
                </TabButton>
              </div>
            </div>

            <div className="p-6">
              {activeTab === "aulas" && <AulasTab aulas={aulas} onUpload={() => setShowUploadModal(true)} />}
              {activeTab === "exercicios" && (
                <ExerciciosTab exercicios={exercicios} onAdd={() => setShowExercicioModal(true)} />
              )}
              {activeTab === "relatorios" && <RelatoriosTab alunos={mockAlunos} />}
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showUploadModal && (
        <UploadModal
          onClose={() => setShowUploadModal(false)}
          onUpload={(novaAula) => {
            setAulas([...aulas, { ...novaAula, id: aulas.length + 1 }])
            setShowUploadModal(false)
          }}
        />
      )}

      {showExercicioModal && (
        <ExercicioModal
          onClose={() => setShowExercicioModal(false)}
          onAdd={(novoExercicio) => {
            setExercicios([...exercicios, { ...novoExercicio, id: exercicios.length + 1 }])
            setShowExercicioModal(false)
          }}
        />
      )}
    </div>
  )
}

function StatCard({ icon, title, value, color }) {
  const colors = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    purple: "bg-purple-100 text-purple-600",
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

function AulasTab({ aulas, onUpload }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-gray-900">Aulas Cadastradas</h3>
        <button
          onClick={onUpload}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-md"
        >
          <Upload className="w-4 h-4" />
          Upload de Aula
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {aulas.map((aula) => (
          <AulaCard key={aula.id} aula={aula} />
        ))}
      </div>
    </div>
  )
}

function AulaCard({ aula }) {
  const getIcon = () => {
    if (aula.tipo === "video") return <Video className="w-5 h-5" />
    if (aula.tipo === "pdf") return <FileText className="w-5 h-5" />
    return <File className="w-5 h-5" />
  }

  const getColor = () => {
    if (aula.tipo === "video") return "bg-red-100 text-red-600"
    if (aula.tipo === "pdf") return "bg-blue-100 text-blue-600"
    return "bg-gray-100 text-gray-600"
  }

  return (
    <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 hover:shadow-md transition-all">
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${getColor()}`}>{getIcon()}</div>
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900 mb-1">{aula.titulo}</h4>
          <p className="text-sm text-gray-600 mb-2">{aula.descricao}</p>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="px-2 py-1 bg-white rounded-lg">{aula.tipo.toUpperCase()}</span>
            <span>{aula.duracao}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function ExerciciosTab({ exercicios, onAdd }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-gray-900">Exercícios Criados</h3>
        <button
          onClick={onAdd}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all shadow-md"
        >
          <Plus className="w-4 h-4" />
          Novo Exercício
        </button>
      </div>

      <div className="space-y-4">
        {exercicios.map((exercicio) => (
          <ExercicioCard key={exercicio.id} exercicio={exercicio} />
        ))}
      </div>
    </div>
  )
}

function ExercicioCard({ exercicio }) {
  return (
    <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 hover:shadow-md transition-all">
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-semibold text-gray-900 mb-1">{exercicio.titulo}</h4>
          <p className="text-sm text-gray-600 mb-2">{exercicio.descricao}</p>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="px-2 py-1 bg-white rounded-lg">Prazo: {exercicio.prazo}</span>
            <span className="px-2 py-1 bg-white rounded-lg">{exercicio.questoes} questões</span>
          </div>
        </div>
        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm font-medium">Ativo</span>
      </div>
    </div>
  )
}

function RelatoriosTab({ alunos }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-gray-900 mb-6">Desempenho dos Alunos</h3>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Aluno</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
              <th className="text-center py-3 px-4 font-semibold text-gray-700">Aulas Assistidas</th>
              <th className="text-center py-3 px-4 font-semibold text-gray-700">Exercícios</th>
              <th className="text-center py-3 px-4 font-semibold text-gray-700">Média</th>
            </tr>
          </thead>
          <tbody>
            {alunos.map((aluno) => (
              <tr key={aluno.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4 font-medium text-gray-900">{aluno.nome}</td>
                <td className="py-3 px-4 text-gray-600">{aluno.email}</td>
                <td className="py-3 px-4 text-center text-gray-600">{aluno.aulasAssistidas}</td>
                <td className="py-3 px-4 text-center text-gray-600">{aluno.exerciciosFeitos}</td>
                <td className="py-3 px-4 text-center">
                  <span
                    className={`px-3 py-1 rounded-lg font-medium ${
                      aluno.media >= 7 ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {aluno.media.toFixed(1)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function UploadModal({ onClose, onUpload }) {
  const [formData, setFormData] = useState({
    titulo: "",
    descricao: "",
    tipo: "video",
    duracao: "",
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onUpload(formData)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-6 max-w-md w-full">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Upload de Aula</h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Título da Aula</label>
            <input
              type="text"
              value={formData.titulo}
              onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Descrição</label>
            <textarea
              value={formData.descricao}
              onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              rows="3"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Arquivo</label>
            <select
              value={formData.tipo}
              onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            >
              <option value="video">Vídeo</option>
              <option value="pdf">PDF</option>
              <option value="documento">Documento</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Duração/Páginas</label>
            <input
              type="text"
              value={formData.duracao}
              onChange={(e) => setFormData({ ...formData, duracao: e.target.value })}
              placeholder="Ex: 45 min ou 20 páginas"
              className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all"
            >
              Upload
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

function ExercicioModal({ onClose, onAdd }) {
  const [formData, setFormData] = useState({
    titulo: "",
    descricao: "",
    prazo: "",
    questoes: 5,
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onAdd(formData)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-6 max-w-md w-full">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Novo Exercício</h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Título do Exercício</label>
            <input
              type="text"
              value={formData.titulo}
              onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Descrição</label>
            <textarea
              value={formData.descricao}
              onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
              rows="3"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Prazo de Entrega</label>
            <input
              type="text"
              value={formData.prazo}
              onChange={(e) => setFormData({ ...formData, prazo: e.target.value })}
              placeholder="Ex: 7 dias"
              className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Número de Questões</label>
            <input
              type="number"
              value={formData.questoes}
              onChange={(e) => setFormData({ ...formData, questoes: Number.parseInt(e.target.value) })}
              min="1"
              className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all"
            >
              Criar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
