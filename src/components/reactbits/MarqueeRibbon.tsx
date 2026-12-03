interface MarqueeRibbonProps {
  items: string[];
  className?: string;
}

export function MarqueeRibbon({ items, className = '' }: MarqueeRibbonProps) {
  const doubled = [...items, ...items];

  return (
    <div
      className={`relative overflow-hidden border-y border-stone-200 bg-[#F4F0EA] py-3.5 ${className}`}
      aria-label="Diferenciais da Pizzaria Flamingos"
    >
      <div className="animate-marquee flex items-center gap-8">
        {doubled.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
            <span className="text-sm font-medium tracking-tight text-stone-700">
              {item}
            </span>
            <span aria-hidden="true" className="text-[#C93B46] text-xs">
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
