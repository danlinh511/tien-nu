"use client"

import { useState } from "react"
import Link from "next/link"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-pink-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-pink-300 to-pink-400 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">🐱</span>
            </div>
            <span className="font-bold text-lg text-gray-800">Mèo Yêu</span>
          </Link>

          <nav className="hidden md:flex gap-8">
            <a href="#basic-care" className="text-gray-700 hover:text-pink-500 transition">
              Chăm sóc cơ bản
            </a>
            <a href="#nutrition" className="text-gray-700 hover:text-pink-500 transition">
              Dinh dưỡng
            </a>
            <a href="#health" className="text-gray-700 hover:text-pink-500 transition">
              Sức khỏe
            </a>
            <a href="#behavior" className="text-gray-700 hover:text-pink-500 transition">
              Hành vi
            </a>
          </nav>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 hover:bg-pink-50 rounded-lg transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-3">
            <a href="#basic-care" className="text-gray-700 hover:text-pink-500 transition">
              Chăm sóc cơ bản
            </a>
            <a href="#nutrition" className="text-gray-700 hover:text-pink-500 transition">
              Dinh dưỡng
            </a>
            <a href="#health" className="text-gray-700 hover:text-pink-500 transition">
              Sức khỏe
            </a>
            <a href="#behavior" className="text-gray-700 hover:text-pink-500 transition">
              Hành vi
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}
