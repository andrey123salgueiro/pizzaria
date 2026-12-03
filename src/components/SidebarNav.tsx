import { useEffect, useState } from 'react';
import {
  Flame,
  MapPin,
  Menu,
  ShoppingBag,
  Sparkles,
  Star,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { BUSINESS_INFO, isPizzeriaOpenNow } from '../data/pizzeriaData';

interface SidebarNavProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_ITEMS = [
  { id: 'topo', label: 'Início', icon: Sparkles },
  { id: 'cardapio', label: 'Cardápio', icon: UtensilsCrossed },
  { id: 'pre-assada', label: 'Pré-Assada', icon: Flame },
  { id: 'avaliacoes', label: 'Avaliações', icon: Star },
  { id: 'localizacao', label: 'Localização', icon: MapPin },
] as const;

export function SidebarNav({ cartCount, onOpenCart }: SidebarNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('topo');
  const isOpen = isPizzeriaOpenNow();

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  const navList = (
    <nav aria-label="Menu lateral" className="flex-1 space-y-1">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = activeId === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={() => handleLinkClick(item.id)}
            aria-current={isActive ? 'location' : undefined}
            className={`group flex min-h-[44px] items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap ${
              isActive
                ? 'bg-stone-900 text-[#FAF8F5]'
                : 'text-stone-700 hover:bg-stone-200/70 hover:text-stone-900'
            }`}
          >
            <Icon
              className={`h-4 w-4 shrink-0 transition-colors ${
                isActive ? 'text-[#E06D75]' : 'text-stone-500 group-hover:text-stone-800'
              }`}
              aria-hidden="true"
            />
            <span>{item.label}</span>
          </a>
        );
      })}
    </nav>
  );

  return (
    <>
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:justify-between lg:sticky lg:top-0 lg:h-screen border-r border-stone-200 bg-[#FAF8F5] px-5 py-7">
        <div>
          <a
            href="#topo"
            onClick={() => handleLinkClick('topo')}
            className="block font-display text-2xl font-semibold tracking-tight text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C93B46] rounded"
          >
            Pizzaria Flamingos
          </a>
          <p className="mt-1 text-xs text-stone-500">
            Del Condor · Arapongas, PR
          </p>

          <div className="mt-8">{navList}</div>
        </div>

        <div className="space-y-4 border-t border-stone-200 pt-5">
          <div className="text-xs text-stone-600 space-y-1">
            <p className="font-semibold text-stone-900 tabular-nums">
              {isOpen ? 'Aberto agora · até 23:30' : `Abre hoje às ${BUSINESS_INFO.opensAt}`}
            </p>
            <p className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</p>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#C93B46] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-[#AE2E39] active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C93B46] focus-visible:ring-offset-2"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{cartCount > 0 ? `Pedido (${cartCount})` : 'Pedir Agora'}</span>
          </button>
        </div>
      </aside>

      <header className="sticky top-0 z-40 flex h-15 items-center justify-between gap-4 border-b border-stone-200 bg-[#FAF8F5]/95 px-4 backdrop-blur-md lg:hidden">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menu lateral"
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-800 hover:bg-stone-100 shrink-0"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
          <a
            href="#topo"
            className="font-display text-lg font-semibold tracking-tight text-stone-900 truncate"
          >
            Pizzaria Flamingos
          </a>
        </div>

        <button
          type="button"
          onClick={onOpenCart}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#C93B46] px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#AE2E39] whitespace-nowrap shrink-0"
        >
          <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{cartCount > 0 ? `Pedido (${cartCount})` : 'Pedir Agora'}</span>
        </button>
      </header>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden bg-black/50 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação lateral"
        >
          <div className="flex h-full w-72 max-w-[82vw] flex-col justify-between bg-[#FAF8F5] p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between gap-3 pb-6 border-b border-stone-200">
                <div>
                  <p className="font-display text-xl font-semibold text-stone-900">
                    Pizzaria Flamingos
                  </p>
                  <p className="text-xs text-stone-500">Del Condor · Arapongas, PR</p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Fechar menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-stone-500 hover:bg-stone-200/60 hover:text-stone-900"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6">{navList}</div>
            </div>

            <div className="space-y-3 border-t border-stone-200 pt-5">
              <p className="text-xs text-stone-600 tabular-nums">
                {isOpen ? 'Aberto agora · até 23:30' : `Abre hoje às ${BUSINESS_INFO.opensAt}`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCart();
                }}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#C93B46] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#AE2E39]"
              >
                <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{cartCount > 0 ? `Ver Pedido (${cartCount})` : 'Pedir Agora'}</span>
              </button>
            </div>
          </div>

          <button
            type="button"
            aria-label="Fechar menu ao clicar fora"
            onClick={() => setMobileOpen(false)}
            className="flex-1 cursor-default"
          />
        </div>
      )}
    </>
  );
}
