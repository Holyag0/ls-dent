'use client'

import React from 'react'
import { Odontogram as ReactOdontogram } from 'react-odontogram'
import { useOdontogramaStore, Procedimento } from '@/store/useOdontogramaStore'

const procedimentoColors: Record<
  Exclude<Procedimento, 'none'>,
  { label: string; fillColor: string; outlineColor: string }
> = {
  restauracao: { label: 'Restauração', fillColor: '#f59e0b', outlineColor: '#b45309' },
  canal: { label: 'Canal', fillColor: '#a855f7', outlineColor: '#7e22ce' },
  extracao: { label: 'Extração', fillColor: '#ef4444', outlineColor: '#b91c1c' },
  limpeza: { label: 'Limpeza', fillColor: '#22d3ee', outlineColor: '#0e7490' },
  clareamento: { label: 'Clareamento', fillColor: '#f9a8d4', outlineColor: '#be185d' },
  protese: { label: 'Prótese', fillColor: '#10b981', outlineColor: '#047857' },
}

export function Odontogram() {
  const { dentes, selecaoAtual, selecionarDente } = useOdontogramaStore()

  // Mapeia os dentes com procedimentos ativos para o formato de grupos de condições da biblioteca
  const teethConditions = Object.entries(procedimentoColors).map(([key, info]) => {
    const teethList = Object.entries(dentes)
      .filter(([_, proc]) => proc === key)
      .map(([id]) => id)

    return {
      label: info.label,
      teeth: teethList,
      fillColor: info.fillColor,
      outlineColor: info.outlineColor,
    }
  }).filter((group) => group.teeth.length > 0)

  const handleSelectionChange = (selected: any[]) => {
    if (selected.length > 0) {
      const toothId = selected[0].id
      selecionarDente(toothId)
    }
  }

  return (
    <div className="w-full max-w-lg mx-auto flex justify-center items-center py-4 scale-90 md:scale-100 origin-top">
      <ReactOdontogram
        key={selecaoAtual || 'odontograma-default'}
        layout="circle"
        showHalf="full"
        singleSelect={true}
        showLabels={true}
        onChange={handleSelectionChange}
        teethConditions={teethConditions}
        className="w-full"
        theme="light"
        colors={{
          darkBlue: '#09090b', // Cor de seleção ativa (borda) - gray-950
          baseBlue: '#e5e5e5', // Linhas e detalhes estruturais - gray-200
          lightBlue: '#fafafa', // Fundo padrão dos dentes - gray-50
        }}
      />
    </div>
  )
}
