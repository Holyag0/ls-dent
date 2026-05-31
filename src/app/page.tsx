'use client'

import { Odontogram } from '@/components/odontogram/Odontogram'
import { ProcedureModal } from '@/components/odontogram/ProcedureModal'
import { Legend } from '@/components/odontogram/Legend'
import { Mail, Phone, MapPin, Camera, ArrowRight, Sparkles } from 'lucide-react'

function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <div className="mx-auto max-w-2xl lg:max-w-7xl px-6 lg:px-8">{children}</div>
    </div>
  )
}

function Gradient({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="absolute inset-2 bg-gradient-to-br from-teal-50 to-emerald-100 rounded-3xl blur-xl" />
    </div>
  )
}

export default function Home() {
  return (
    <div className="overflow-hidden bg-white">
      {/* HEADER */}
      <header className="relative pt-12 sm:pt-16">
        <Container>
          <div className="flex justify-between items-center">
            <a href="/" className="group flex items-center gap-3 hover:opacity-80 transition-opacity">
              <span className="text-3xl">🦷</span>
              <div className="flex flex-col">
                <span className="font-display text-2xl font-semibold text-gray-950 tracking-wide">Clínica LS</span>
                <span className="text-xs text-gray-400 tracking-widest uppercase">Dra. Lohana Evellyn</span>
              </div>
            </a>
            <nav className="hidden lg:flex gap-8">
              <a href="#odontograma" className="text-sm font-medium text-gray-600 hover:text-gray-950 transition-colors">Odontograma</a>
              <a href="#sobre" className="text-sm font-medium text-gray-600 hover:text-gray-950 transition-colors">Sobre</a>
              <a href="#contato" className="text-sm font-medium text-gray-600 hover:text-gray-950 transition-colors">Contato</a>
            </nav>
          </div>
        </Container>
      </header>

      {/* HERO */}
      <section className="relative pt-16 pb-24 sm:pt-24 sm:pb-32 md:pt-32 md:pb-40">
        <Gradient className="absolute inset-2 bottom-0 rounded-3xl opacity-60" />
        <Container className="relative">
          <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 px-4 py-2 rounded-full text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            <span>Tecnologia e excelência em odontologia</span>
          </div>
          <h1 className="font-display text-5xl/[0.9] sm:text-7xl/[0.85] md:text-8xl/[0.85] font-medium tracking-tight text-gray-950">
            Seu sorriso,
            <span className="block italic text-teal-600">nossa prioridade.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-xl/7 font-medium text-gray-500 sm:text-2xl/8">
            Sistema digital avançado para registro visual de procedimentos odontológicos.
            Precisão, tecnologia e cuidado em cada detalhe do seu tratamento.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <a
              href="#odontograma"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-transparent bg-teal-600 px-6 py-3 text-base font-medium text-white shadow-md hover:bg-teal-700 transition-colors"
            >
              Explorar odontograma
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contato"
              className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white px-6 py-3 text-base font-medium text-gray-950 shadow-sm ring-1 ring-gray-100 hover:bg-gray-50 transition-colors"
            >
              Agendar consulta
            </a>
          </div>
        </Container>
      </section>

      {/* ODONTOGRAMA SECTION */}
      <section id="odontograma" className="bg-gradient-to-b from-gray-50 to-white py-24">
        <Container>
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-teal-600 tracking-wide uppercase">Sistema Interativo</p>
            <h2 className="font-display mt-4 text-3xl sm:text-4xl font-medium text-gray-950">
              Odontograma Digital
            </h2>
            <p className="mt-4 text-gray-500 max-w-xl mx-auto">
              Clique em um dente para selecionar e adicionar procedimentos. As cores representam os diferentes tratamentos.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-10">
            <div className="mb-8">
              <Legend />
            </div>
            <Odontogram />
            <ProcedureModal />
          </div>
        </Container>
      </section>

      {/* BENTO GRID FEATURES */}
      <section className="py-24 bg-white">
        <Container>
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-gray-500 tracking-wide uppercase">Diferenciais</p>
            <h2 className="font-display mt-4 text-3xl sm:text-4xl font-medium text-gray-950">
              Tecnologia a serviço do seu sorriso
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-6 lg:grid-rows-2">
            <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-2xl p-8 shadow-sm border border-teal-100 lg:col-span-4 lg:rounded-tl-3xl hover:shadow-md transition-shadow">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="font-display text-xl font-semibold text-gray-950 mb-3">Visualização Precisa</h3>
              <p className="text-gray-600 leading-relaxed">
                Cada dente representado individualmente com visualização detalhada de todas as faces.
                Registre restaurações, tratamentos de canal, extrações e muito mais com clareza absoluta.
              </p>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 shadow-sm border border-amber-100 lg:col-span-2 lg:rounded-tr-3xl hover:shadow-md transition-shadow">
              <div className="text-5xl mb-4">✨</div>
              <h3 className="font-display text-xl font-semibold text-gray-950 mb-3">Interface Intuitiva</h3>
              <p className="text-gray-600">
                Sistema simples de clique para seleção e aplicação imediata de tratamentos.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl p-8 shadow-sm border border-purple-100 lg:col-span-2 hover:shadow-md transition-shadow">
              <div className="text-5xl mb-4">💾</div>
              <h3 className="font-display text-xl font-semibold text-gray-950 mb-3">Persistência</h3>
              <p className="text-gray-600">
                Dados salvos automaticamente para retomar a qualquer momento, sem perda de informações.
              </p>
            </div>

            <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-8 shadow-sm border border-rose-100 lg:col-span-2 hover:shadow-md transition-shadow">
              <div className="text-5xl mb-4">📋</div>
              <h3 className="font-display text-xl font-semibold text-gray-950 mb-3">Procedimentos</h3>
              <p className="text-gray-600">
                Restauração, canal, extração, limpeza, clareamento e prótese com cores distintas.
              </p>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-sky-50 rounded-2xl p-8 shadow-sm border border-cyan-100 lg:col-span-2 lg:rounded-br-3xl hover:shadow-md transition-shadow">
              <div className="text-5xl mb-4">🔒</div>
              <h3 className="font-display text-xl font-semibold text-gray-950 mb-3">Seguro & Privado</h3>
              <p className="text-gray-600">
                Dados armazenados localmente com total privacidade e segurança para sua tranquilidade.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ABOUT SECTION */}
      <section id="sobre" className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm font-semibold text-teal-600 tracking-wide uppercase">Sobre</p>
            <h2 className="font-display mt-4 text-3xl sm:text-4xl font-medium text-gray-950">
              Dra. Lohana Evellyn
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-gray-600">
              Profissional dedicada a transformar sorrisos com excelência, tecnologia e humanização.
              Este odontograma digital representa o compromisso com a inovação aliada
              ao cuidado individualizado que cada paciente merece.
            </p>
          </div>
        </Container>
      </section>

      {/* CTA SECTION */}
      <section className="relative py-24 bg-gradient-to-br from-teal-600 to-emerald-700 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <Container className="relative">
          <div className="text-center">
            <p className="text-sm font-semibold text-white/70 tracking-wide uppercase">Entre em contato</p>
            <h2 className="font-display mt-4 text-3xl sm:text-4xl md:text-5xl font-medium text-white">
              Pronto para transformar seu sorriso?
            </h2>
            <p className="mt-6 text-lg text-white/80 max-w-xl mx-auto">
              Agende sua consulta hoje mesmo e descubra o tratamento ideal para você.
              Atendimento personalizado em Fortaleza, CE.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+558599999999"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white px-6 py-3 text-base font-medium text-teal-700 shadow-lg hover:bg-white/90 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Ligar agora
              </a>
              <a
                href="https://wa.me/558599999999"
                target="_blank"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-base font-medium text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-950 py-16 border-t border-white/10 text-white">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="lg:col-span-2">
              <a href="/" className="group flex items-center gap-3 mb-4 hover:opacity-80 transition-opacity">
                <span className="text-3xl">🦷</span>
                <div className="flex flex-col">
                  <span className="font-display text-2xl font-semibold tracking-wide">Clínica LS</span>
                  <span className="text-xs text-gray-400 tracking-widest uppercase">Dra. Lohana Evellyn</span>
                </div>
              </a>
              <p className="text-gray-400 max-w-sm leading-relaxed">
                Clínica odontológica especializada com tecnologia digital avançada.
                Seu sorriso em boas mãos.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-sm/6 text-white/50 mb-4">Contato</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-white">
                  <Phone className="w-4 h-4 text-teal-400" />
                  <a href="tel:+558599999999" className="hover:text-teal-400 transition-colors">(85) 9999-9999</a>
                </li>
                <li className="flex items-center gap-2 text-white">
                  <Mail className="w-4 h-4 text-teal-400" />
                  <a href="mailto:contato@clinicals.com.br" className="hover:text-teal-400 transition-colors">contato@clinicals.com.br</a>
                </li>
                <li className="flex items-center gap-2 text-white">
                  <MapPin className="w-4 h-4 text-teal-400" />
                  <span>Fortaleza, CE</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-sm/6 text-white/50 mb-4">Redes</h3>
              <a
                href="https://instagram.com/clinicals"
                target="_blank"
                className="inline-flex items-center gap-2 text-gray-400 hover:text-teal-400 transition-colors"
              >
                <Camera className="w-4 h-4" />
                @clinicals
              </a>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400">
              © 2026 — Clínica LS — Dra. Lohana Evellyn. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacidade</a>
              <a href="#" className="hover:text-white transition-colors">Termos</a>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  )
}
