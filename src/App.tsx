import { useState } from 'react';
import { CartDrawer, type CartEntry } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { MenuSection } from './components/MenuSection';
import { MarqueeRibbon } from './components/reactbits/MarqueeRibbon';
import { ReviewsSection } from './components/ReviewsSection';
import { SidebarNav } from './components/SidebarNav';
import {
  QUALITY_MARQUEE_ITEMS,
  type MenuItem,
  type PizzaSize,
  type PrepMethod,
} from './data/pizzeriaData';

export function App() {
  const [cartEntries, setCartEntries] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const handleAddToCart = (item: MenuItem, size: PizzaSize, prep: PrepMethod) => {
    const effectiveSize: PizzaSize = item.priceBroto ? size : 'grande';
    const effectivePrep: PrepMethod = item.supportsPrep ? prep : 'assada';
    const unitPrice =
      item.priceBroto && effectiveSize === 'broto' ? item.priceBroto : item.priceGrande;
    const key = `${item.id}__${effectiveSize}__${effectivePrep}`;

    setCartEntries((prev) => {
      const existing = prev.find((e) => e.key === key);
      if (existing) {
        return prev.map((e) =>
          e.key === key ? { ...e, quantity: e.quantity + 1 } : e
        );
      }
      return [
        ...prev,
        {
          key,
          item,
          size: effectiveSize,
          prep: effectivePrep,
          unitPrice,
          quantity: 1,
        },
      ];
    });
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartEntries((prev) =>
      prev
        .map((entry) =>
          entry.key === key
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveEntry = (key: string) => {
    setCartEntries((prev) => prev.filter((entry) => entry.key !== key));
  };

  const totalItems = cartEntries.reduce((sum, e) => sum + e.quantity, 0);

  const scrollToMenu = () => {
    const el = document.getElementById('cardapio');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#FAF8F5] text-[#1C1917]">
      <SidebarNav cartCount={totalItems} onOpenCart={() => setCartOpen(true)} />

      <div className="min-w-0 flex-1 flex flex-col">
        <main className="flex-1">
          <HeroSection
            onStartOrder={scrollToMenu}
            onQuickAddPizza={(item) => {
              handleAddToCart(item, 'grande', 'pre-assada');
              setCartOpen(true);
            }}
          />
          <MarqueeRibbon items={QUALITY_MARQUEE_ITEMS} />
          <MenuSection onAddToCart={handleAddToCart} />
          <ReviewsSection />
          <LocationSection />
        </main>

        <Footer />
      </div>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        entries={cartEntries}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveEntry}
        onClear={() => setCartEntries([])}
      />
    </div>
  );
}

export default App;
