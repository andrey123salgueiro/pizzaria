import { useMemo, useState } from 'react';
import { ArrowRight, Clock, Flame, MapPin, Plus, Star } from 'lucide-react';
import {
  BUSINESS_INFO,
  formatBRL,
  isPizzeriaOpenNow,
  MENU_ITEMS,
  type MenuItem,
} from '../data/pizzeriaData';
import { BlurText } from './reactbits/BlurText';
import { CircularGallery, type CircularGalleryItem } from './reactbits/CircularGallery';
import { CountUp } from './reactbits/CountUp';
import { Magnet } from './reactbits/Magnet';

interface HeroSectionProps {
  onStartOrder: () => void;
  onQuickAddPizza: (item: MenuItem) => void;
}

export function HeroSection({ onStartOrder, onQuickAddPizza }: HeroSectionProps) {
  const isOpen = isPizzeriaOpenNow();
  const [activeIndex, setActiveIndex] = useState(0);

  const pizzaShowcase = useMemo(
    () => MENU_ITEMS.filter((item) => item.category !== 'bebidas'),
    []
  );

  const galleryItems: CircularGalleryItem[] = useMemo(
    () =>
      pizzaShowcase.map((pizza) => ({
        image: pizza.image,
        text: pizza.name,
        description: `${pizza.description} · Grande a partir de ${formatBRL(pizza.priceGrande)}`,
        alt: pizza.name,
      })),
    [pizzaShowcase]
  );

  const activePizza = pizzaShowcase[activeIndex % pizzaShowcase.length] ?? pizzaShowcase[0];

  return (
    <section
      id="topo"
      className="border-b border-stone-800 bg-[#171412] pt-8 pb-12 text-[#FAF8F5] lg:pt-12 lg:pb-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-stone-300 mb-4">
            <span>Arapongas, PR</span>
            <span aria-hidden="true">·</span>
            <span>Del Condor</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {isOpen ? 'Aberto agora' : `Abre hoje às ${BUSINESS_INFO.opensAt}`}
            </span>
          </div>

          <BlurText
            as="h1"
            text="A melhor pizza pré-assada e artesanal de Arapongas"
            className="font-display text-[clamp(2.25rem,4.2vw,3.6rem)] font-semibold leading-[1.08] tracking-tight text-[#FAF8F5] text-balance"
          />

          <p className="mx-auto mt-4 max-w-[58ch] text-base leading-relaxed text-stone-300 sm:text-[17px]">
            Massa leve, ingredientes frescos e recheio generoso de ponta a ponta. Arraste ou clique
            nos sabores abaixo para explorar nosso cardápio tradicional e premium.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-6">
            <Magnet>
              <button
                type="button"
                onClick={onStartOrder}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-[#C93B46] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#AE2E39] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C93B46] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171412]"
              >
                <span>Montar Pedido</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </Magnet>

            <a
              href="#pre-assada"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-stone-200 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>Como funciona a pré-assada</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-[1440px] px-2 sm:px-4">
        <div className="relative h-[400px] sm:h-[460px] lg:h-[520px] w-full">
          <CircularGallery
            items={galleryItems}
            bend={2.8}
            textColor="#FAF8F5"
            font="600 28px Fraunces"
            borderRadius={0.05}
            scrollEase={0.05}
            itemSize={0.94}
            itemAspect={0.82}
            gap={0.26}
            fadeEdges={0.14}
            shadow={0.35}
            autoScroll={0.45}
            onActiveChange={(index) => setActiveIndex(index)}
          />
        </div>

        {activePizza && (
          <div className="mx-auto mt-2 flex max-w-[1200px] flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6 lg:px-8">
            <p className="text-xs text-stone-400 text-center sm:text-left">
              Arraste para girar o cardápio · Clique em uma pizza para ampliar
            </p>
            <button
              type="button"
              onClick={() => onQuickAddPizza(activePizza)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-stone-700 bg-stone-900/90 px-4 py-2 text-xs font-semibold text-[#FAF8F5] hover:border-[#C93B46] hover:bg-[#C93B46] transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                Pedir {activePizza.name} · {formatBRL(activePizza.priceGrande)}
              </span>
            </button>
          </div>
        )}
      </div>

      <div className="mx-auto mt-8 max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-stone-800 rounded-xl border border-stone-800 bg-[#1F1B18] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          <div className="p-5">
            <div className="flex items-center gap-2 text-xs font-medium text-stone-400">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span>Avaliação no Google</span>
            </div>
            <p className="mt-2 font-display text-2xl font-semibold text-[#FAF8F5] tabular-nums">
              <CountUp to={5.0} decimals={1} /> / 5,0
            </p>
            <p className="mt-0.5 text-xs text-stone-400 tabular-nums">
              {BUSINESS_INFO.reviewCount} avaliações verificadas
            </p>
          </div>

          <div className="p-5">
            <div className="flex items-center gap-2 text-xs font-medium text-stone-400">
              <Flame className="h-3.5 w-3.5 text-[#E06D75]" aria-hidden="true" />
              <span>Especialidade da Casa</span>
            </div>
            <p className="mt-2 font-display text-2xl font-semibold text-[#FAF8F5]">
              Pré-Assada
            </p>
            <p className="mt-0.5 text-xs text-stone-400">
              Ou assada na hora, bem recheada
            </p>
          </div>

          <div className="p-5">
            <div className="flex items-center gap-2 text-xs font-medium text-stone-400">
              <Clock className="h-3.5 w-3.5 text-stone-400" aria-hidden="true" />
              <span>Horário de Abertura</span>
            </div>
            <p className="mt-2 font-display text-2xl font-semibold text-[#FAF8F5] tabular-nums">
              {BUSINESS_INFO.opensAt}
            </p>
            <p className="mt-0.5 text-xs text-stone-400">
              {isOpen ? 'Atendimento aberto agora' : 'Atendimento noturno diário'}
            </p>
          </div>

          <div className="p-5">
            <div className="flex items-center gap-2 text-xs font-medium text-stone-400">
              <MapPin className="h-3.5 w-3.5 text-stone-400" aria-hidden="true" />
              <span>Endereço em Arapongas</span>
            </div>
            <p className="mt-2 font-display text-2xl font-semibold text-[#FAF8F5]">
              Del Condor
            </p>
            <p className="mt-0.5 text-xs text-stone-400 truncate">
              Rua Albatroz Real, Nº 15 - Sl 02
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
