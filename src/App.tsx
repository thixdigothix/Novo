/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUpRight } from 'lucide-react';

const NEW_LINK_URL = 'https://www.bitazero.online/';

export default function App() {
  return (
    <div className="min-h-screen bg-[#f7f7f5] text-[#111315] flex flex-col justify-between px-6 py-8 md:px-12 md:py-10">
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between gap-8">
        <span className="font-display text-lg font-semibold tracking-tight text-[#111315] whitespace-nowrap shrink-0">
          BitaZero
        </span>
      </header>

      <main className="w-full max-w-5xl mx-auto my-auto py-16 md:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#525866] mb-4">
            Atualização de endereço
          </p>

          <h1
            className="font-display font-semibold tracking-tight text-[#111315] leading-[1.08] mb-5"
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
              textWrap: 'balance',
            }}
          >
            Estamos de casa nova na internet.
          </h1>

          <p className="text-base md:text-lg text-[#454a54] leading-relaxed mb-10 max-w-xl">
            O acesso agora é feito pelo nosso novo endereço oficial. Clique no botão abaixo para ir direto para lá.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <a
              href={NEW_LINK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-[#1d4ed8] hover:bg-[#1e40af] active:scale-[0.99] text-white font-medium text-base px-7 py-4 rounded-xl transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1d4ed8] whitespace-nowrap shrink-0 min-h-[48px]"
            >
              <span>Acessar Novo Link</span>
              <ArrowUpRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </a>

            <span className="text-sm text-[#525866] select-all">
              www.bitazero.online
            </span>
          </div>
        </div>
      </main>

      <footer className="w-full max-w-5xl mx-auto pt-6 border-t border-black/[0.08] flex flex-wrap items-center justify-between gap-4 text-xs text-[#646b78]">
        <span>BitaZero</span>
        <span>bitazero.online</span>
      </footer>
    </div>
  );
}
