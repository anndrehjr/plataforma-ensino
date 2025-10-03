"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { BookOpen, Home, Video, FileText, BarChart, Settings, LogOut, Award, Menu, X } from "lucide-react"

export default function Sidebar({ userType, userName }) {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  const menuItems =
    userType === "professor"
      ? [
          { icon: <Home className="w-5 h-5" />, label: "Dashboard", href: "/professor" },
          { icon: <Video className="w-5 h-5" />, label: "Minhas Aulas", href: "/professor" },
          { icon: <FileText className="w-5 h-5" />, label: "Exercícios", href: "/professor" },
          { icon: <BarChart className="w-5 h-5" />, label: "Relatórios", href: "/professor" },
          { icon: <Settings className="w-5 h-5" />, label: "Configurações", href: "/professor" },
        ]
      : [
          { icon: <Home className="w-5 h-5" />, label: "Dashboard", href: "/aluno" },
          { icon: <Video className="w-5 h-5" />, label: "Minhas Aulas", href: "/aluno" },
          { icon: <FileText className="w-5 h-5" />, label: "Exercícios", href: "/aluno" },
          { icon: <Award className="w-5 h-5" />, label: "Minhas Notas", href: "/aluno" },
          { icon: <Settings className="w-5 h-5" />, label: "Configurações", href: "/aluno" },
        ]

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-xl shadow-lg"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Overlay */}
      {isOpen && <div className="lg:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setIsOpen(false)} />}

      {/* Sidebar */}
      <aside
        className={`
        fixed lg:sticky top-0 h-screen w-64 bg-white border-r border-gray-200 
        flex flex-col transition-transform duration-300 z-40
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}
      >
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <Link href="/" className="flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-blue-600" />
            <div>
              <h2 className="text-xl font-bold text-gray-900">EduPlataforma</h2>
              <p className="text-xs text-gray-500 capitalize">{userType}</p>
            </div>
          </Link>
        </div>

        {/* User Info */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-bold">{userName?.charAt(0).toUpperCase()}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900 truncate">{userName}</p>
              <p className="text-xs text-gray-500 capitalize">{userType}</p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4 overflow-y-auto">
          <ul className="space-y-2">
            {menuItems.map((item, index) => (
              <li key={index}>
                <Link
                  href={item.href}
                  className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-xl transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  {item.icon}
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full text-red-600 hover:bg-red-50 rounded-xl transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Sair</span>
          </button>
        </div>
      </aside>
    </>
  )
}
