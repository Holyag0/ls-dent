import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Procedimento = 'restauracao' | 'canal' | 'extracao' | 'limpeza' | 'clareamento' | 'protese' | 'none'

export type OdontogramaState = Record<string, Procedimento>

interface OdontogramaStore {
  dentes: OdontogramaState
  selecaoAtual: string | null
  selecionarDente: (idDente: string) => void
  adicionarProcedimento: (idDente: string, procedimento: Procedimento) => void
  limparSelecao: () => void
  limparProcedimento: (idDente: string) => void
  resetarOdontograma: () => void
}

export const useOdontogramaStore = create<OdontogramaStore>()(
  persist(
    (set) => ({
      dentes: {},
      selecaoAtual: null,

      selecionarDente: (idDente) =>
        set((state) => ({
          selecaoAtual: state.selecaoAtual === idDente ? null : idDente,
        })),

      adicionarProcedimento: (idDente, procedimento) =>
        set((state) => ({
          dentes: {
            ...state.dentes,
            [idDente]: procedimento,
          },
          selecaoAtual: null,
        })),

      limparSelecao: () =>
        set({ selecaoAtual: null }),

      limparProcedimento: (idDente) =>
        set((state) => {
          const novasDentes = { ...state.dentes }
          delete novasDentes[idDente]
          return { dentes: novasDentes }
        }),

      resetarOdontograma: () =>
        set({
          dentes: {},
          selecaoAtual: null,
        }),
    }),
    { name: 'odontograma-storage-v2' }
  )
)
