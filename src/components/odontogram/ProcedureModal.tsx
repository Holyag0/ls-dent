'use client'

import { useOdontogramaStore, Procedimento } from '@/store/useOdontogramaStore'
import { X } from 'lucide-react'

const procedimentos: { value: Procedimento; label: string; color: string }[] = [
  { value: 'restauracao', label: 'Restauração', color: 'bg-amber-400' },
  { value: 'canal', label: 'Tratamento Canal', color: 'bg-purple-500' },
  { value: 'extracao', label: 'Extração', color: 'bg-red-500' },
  { value: 'limpeza', label: 'Limpeza', color: 'bg-cyan-400' },
  { value: 'clareamento', label: 'Clareamento', color: 'bg-pink-300' },
  { value: 'protese', label: 'Prótese', color: 'bg-emerald-400' },
  { value: 'none', label: 'Limpar Procedimento', color: 'bg-white border border-gray-200' },
]

export function ProcedureModal() {
  const { selecaoAtual, adicionarProcedimento, limparProcedimento, limparSelecao } = useOdontogramaStore()

  const isOpen = selecaoAtual !== null

  if (!isOpen) return null

  const numeroDente = selecaoAtual.replace('teeth-', '')

  const handleSelect = (procedimento: Procedimento) => {
    if (procedimento === 'none') {
      limparProcedimento(selecaoAtual)
      limparSelecao()
    } else {
      adicionarProcedimento(selecaoAtual, procedimento)
    }
  }

  return (
    <div className="fixed inset-0 bg-gray-950/30 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-black/5">
        {/* Header */}
        <div className="bg-gray-950 px-6 py-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-white/70 uppercase tracking-wider mb-1">Selecionar procedimento</p>
            <p className="text-white text-sm font-medium">
              Dente {numeroDente}
            </p>
          </div>
          <button
            onClick={limparSelecao}
            className="text-white/70 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Procedures Grid */}
        <div className="p-5">
          <div className="grid grid-cols-2 gap-3">
            {procedimentos.map((proc) => (
              <button
                key={proc.value}
                onClick={() => handleSelect(proc.value)}
                className={`
                  flex items-center gap-3 p-4 rounded-2xl border transition-all duration-200
                  hover:scale-[1.02] hover:shadow-md active:scale-95
                  ${proc.value === 'none'
                    ? 'border-gray-200 hover:border-gray-300 bg-gray-50 col-span-2'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                  }
                `}
              >
                <div className={`w-3 h-3 rounded-full ${proc.color} flex-shrink-0`} />
                <span className="text-sm text-gray-950 font-medium">{proc.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
