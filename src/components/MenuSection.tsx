import { useMemo, useState } from 'react';
import { Check, Plus, Search, X } from 'lucide-react';
import {
  formatBRL,
  MENU_ITEMS,
  type MenuItem,
  type PizzaCategory,
  type PizzaSize,
  type PrepMethod,
} from '../data/pizzeriaData';
import { PizzaImage } from './PizzaImage';
import { SpotlightCard } from './reactbits/SpotlightCard';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem, size: PizzaSize, prep: PrepMethod) => void;
}

const CATEGORY_TABS: { id: 'todas' | PizzaCategory; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'tradicionais', label: 'Tradicionais' },
  { id: 'premium', label: 'Cardápio Premium' },
  { id: 'doces', label: 'Doces' },
  { id: 'bebidas', label: 'Bebidas' },
];

export function MenuSection({ onAddToCart }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'todas' | PizzaCategory>('todas');
  const [selectedPrep, setSelectedPrep] = useState<PrepMethod>('pre-assada');
  const [selectedSize, setSelectedSize] = useState<PizzaSize>('grande');
  const [query, setQuery] = useState('');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat = selectedCategory === 'todas' || item.category === selectedCategory;
      const matchesQuery =
        !normalized ||
        item.name.toLowerCase().includes(normalized) ||
        item.description.toLowerCase().includes(normalized);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  const handleAdd = (item: MenuItem) => {
    const effectiveSize: PizzaSize = item.priceBroto ? selectedSize : 'grande';
    onAddToCart(item, effectiveSize, selectedPrep);
    setRecentlyAddedId(item.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === item.id ? null : prev));
    }, 1100);
  };

  return (
    <section id="cardapio" className="py-16 lg:py-20 bg-[#FAF8F5]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium text-[#C93B46] mb-2">
              Cardápio Digital · Feito na Hora
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl text-balance">
              Escolha sua pizza e o ponto de preparo
            </h2>
            <p className="mt-2 max-w-[60ch] text-sm sm:text-base text-stone-600">
              {selectedPrep === 'pre-assada'
                ? 'Modo Pré-Assada selecionado: massa pré-assada e recheio completo para finalizar em 8 a 10 minutos no seu forno.'
                : 'Modo Assada na Hora selecionado: sai do nosso forno quentinha e pronta para comer.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Modo de preparo"
              className="inline-flex items-center rounded-lg border border-stone-200 bg-[#EFECE6] p-1"
            >
              <button
                type="button"
                onClick={() => setSelectedPrep('pre-assada')}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedPrep === 'pre-assada'
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Pré-Assada
              </button>
              <button
                type="button"
                onClick={() => setSelectedPrep('assada')}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedPrep === 'assada'
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Assada na Hora
              </button>
            </div>

            <div
              role="group"
              aria-label="Tamanho da pizza"
              className="inline-flex items-center rounded-lg border border-stone-200 bg-[#EFECE6] p-1"
            >
              <button
                type="button"
                onClick={() => setSelectedSize('grande')}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedSize === 'grande'
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Grande · 8 fatias
              </button>
              <button
                type="button"
                onClick={() => setSelectedSize('broto')}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedSize === 'broto'
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Broto · 4 fatias
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Categorias do cardápio"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-stone-900 text-white'
                      : 'bg-white text-stone-700 border border-stone-200 hover:border-stone-300 hover:text-stone-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar sabor..."
              aria-label="Buscar sabor no cardápio"
              className="h-10 w-full rounded-lg border border-stone-200 bg-white pl-9 pr-8 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#C93B46] focus:outline-none focus:ring-2 focus:ring-[#C93B46]/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Limpar busca"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="mt-10 rounded-xl border border-stone-200 bg-white p-10 text-center">
            <p className="font-display text-lg font-semibold text-stone-900">
              Nenhum sabor encontrado para “{query}”
            </p>
            <p className="mt-1 text-sm text-stone-600">
              Tente outro termo ou veja todos os sabores disponíveis.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('todas');
              }}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-lg border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-800 hover:bg-stone-50"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => {
              const displayPrice =
                item.priceBroto && selectedSize === 'broto'
                  ? item.priceBroto
                  : item.priceGrande;
              const isAdded = recentlyAddedId === item.id;

              return (
                <SpotlightCard
                  key={item.id}
                  className="flex flex-col rounded-xl border border-stone-200 bg-white shadow-xs"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100">
                    <PizzaImage
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2 text-xs text-stone-500">
                      <span className="font-medium text-stone-600">{item.categoryLabel}</span>
                      {item.highlight && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#C93B46]">{item.highlight}</span>
                        </>
                      )}
                      {item.supportsPrep && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>
                            {selectedPrep === 'pre-assada' ? 'Pré-assada' : 'Assada'}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-stone-900">
                      {item.name}
                    </h3>

                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-stone-600">
                      {item.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-4 border-t border-stone-100 pt-4">
                      <div>
                        <span className="block text-xs text-stone-500">
                          {item.priceBroto
                            ? selectedSize === 'broto'
                              ? 'Broto (4 fatias)'
                              : 'Grande (8 fatias)'
                            : 'Unidade 2L'}
                        </span>
                        <span className="text-base font-bold text-stone-900 tabular-nums">
                          {formatBRL(displayPrice)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAdd(item)}
                        className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C93B46] ${
                          isAdded
                            ? 'bg-emerald-700 text-white'
                            : 'bg-stone-900 text-white hover:bg-[#C93B46]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>Adicionada</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>Adicionar</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
