import { BUSINESS_INFO } from '../data/pizzeriaData';

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-[#1C1917] text-stone-300">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <p className="font-display text-xl font-semibold text-white">
              {BUSINESS_INFO.name}
            </p>
            <p className="mt-2 text-sm text-stone-400">
              {BUSINESS_INFO.womenOwnedLabel} · Pizzas pré-assadas, assadas na hora e cardápio
              premium em Arapongas.
            </p>
          </div>

          <div className="text-sm space-y-1.5">
            <p className="font-semibold text-white">Endereço &amp; Horário</p>
            <p className="text-stone-400">{BUSINESS_INFO.addressLine1}</p>
            <p className="text-stone-400">
              {BUSINESS_INFO.neighborhood} · {BUSINESS_INFO.postalCode}
            </p>
            <p className="text-stone-400 tabular-nums">Abre todos os dias às {BUSINESS_INFO.opensAt}</p>
          </div>

          <div className="text-sm space-y-2">
            <p className="font-semibold text-white">Links Rápidos</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <a href="#cardapio" className="hover:text-white transition-colors">
                Cardápio
              </a>
              <a href="#pre-assada" className="hover:text-white transition-colors">
                Pré-Assada
              </a>
              <a href="#avaliacoes" className="hover:text-white transition-colors">
                Avaliações
              </a>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Google Maps
              </a>
            </div>
            <p className="pt-1 text-stone-400 tabular-nums">
              WhatsApp: {BUSINESS_INFO.phoneDisplay}
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-stone-800 pt-6 flex flex-col gap-2 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Pizzaria Flamingos. Todos os direitos reservados.</p>
          <p>Plus Code: {BUSINESS_INFO.plusCode}</p>
        </div>
      </div>
    </footer>
  );
}
