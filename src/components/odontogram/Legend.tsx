'use client'

import { useOdontogramaStore } from '@/store/useOdontogramaStore'
import { RotateCcw } from 'lucide-react'

const procedimentos = [
  { key: 'restauracao', label: 'Restauração', color: 'bg-amber-400' },
  { key: 'canal', label: 'Canal', color: 'bg-purple-500' },
  { key: 'extracao', label: 'Extração', color: 'bg-red-500' },
  { key: 'limpeza', label: 'Limpeza', color: 'bg-cyan-400' },
  { key: 'clareamento', label: 'Clareamento', color: 'bg-pink-300' },
  { key: 'protese', label: 'Prótese', color: 'bg-emerald-400' },
  { key: 'none', label: 'Livre', color: 'bg-white border border-gray-200' },
] as const

export function Legend() {
  const resetarOdontograma = useOdontogramaStore((state) => state.resetarOdontograma)

  return (
    <div className="flex flex-wrap items-center justify-center gap-5 text-sm">
      {procedimentos.map((proc) => (
        <div key={proc.key} className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${proc.color}`} />
          <span className="text-gray-600">{proc.label}</span>
        </div>
      ))}
      <div className="w-px h-5 bg-gray-200 mx-1" />
      <button
        onClick={resetarOdontograma}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-950 transition-colors text-sm"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span>Resetar</span>
      </button>
    </div>
  )
}
