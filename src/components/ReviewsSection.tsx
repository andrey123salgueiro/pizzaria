import { Star } from 'lucide-react';
import {
  BUSINESS_INFO,
  GOOGLE_REVIEWS,
  REVIEW_SNIPPETS,
} from '../data/pizzeriaData';
import { PizzaImage } from './PizzaImage';
import { CountUp } from './reactbits/CountUp';
import { FadeContent } from './reactbits/FadeContent';
import { SpotlightCard } from './reactbits/SpotlightCard';

export function ReviewsSection() {
  return (
    <div className="bg-[#F4F0EA] border-y border-stone-200">
      <section id="pre-assada" className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] overflow-hidden rounded-2xl border border-stone-200 bg-stone-900">
                <PizzaImage
                  src={BUSINESS_INFO.kitchenImage}
                  alt="Forno artesanal e preparo cuidadoso da massa na Pizzaria Flamingos"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-medium text-[#C93B46] mb-2">
                {BUSINESS_INFO.womenOwnedLabel} · Tradição em Arapongas
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl text-balance">
                Por que nossa pizza pré-assada é referência na cidade
              </h2>
              <p className="mt-3 text-base leading-relaxed text-stone-600">
                Preparamos cada disco com massa descansada e ingredientes selecionados para que
                você aproveite a mesma crocância da pizzaria no conforto de casa.
              </p>

              <div className="mt-8 divide-y divide-stone-200 border-t border-stone-200">
                <div className="py-4">
                  <h3 className="font-display text-lg font-semibold text-stone-900">
                    01. Massa leve pré-assada no ponto exato
                  </h3>
                  <p className="mt-1 text-sm text-stone-600">
                    Basta 8 a 10 minutos no forno doméstico ou airfryer para derreter o queijo com
                    borda crocante.
                  </p>
                </div>
                <div className="py-4">
                  <h3 className="font-display text-lg font-semibold text-stone-900">
                    02. Recheio generoso e ingredientes frescos
                  </h3>
                  <p className="mt-1 text-sm text-stone-600">
                    Cardápio tradicional e Cardápio Premium montados com produtos de alta
                    qualidade e sem economia no recheio.
                  </p>
                </div>
                <div className="py-4">
                  <h3 className="font-display text-lg font-semibold text-stone-900">
                    03. Atendimento ágil e entrega super rápida
                  </h3>
                  <p className="mt-1 text-sm text-stone-600">
                    Retire no Del Condor, peça para entrega rápida ou venha saborear no local a
                    partir das 18:20.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="avaliacoes" className="border-t border-stone-200 py-16 lg:py-20 bg-[#FAF8F5]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-medium text-[#C93B46] mb-2">
                Avaliações Reais do Google Maps
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl text-balance">
                Quem pede na Flamingos recomenda
              </h2>
            </div>

            <div className="flex items-center gap-4 rounded-xl border border-stone-200 bg-white px-5 py-3.5">
              <div className="font-display text-3xl font-semibold text-stone-900 tabular-nums">
                <CountUp to={5.0} decimals={1} />
              </div>
              <div>
                <div className="flex items-center gap-0.5" aria-label="Nota 5 de 5 estrelas">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-0.5 text-xs text-stone-600 tabular-nums">
                  Baseado em {BUSINESS_INFO.reviewCount} avaliações no Google
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone-600">
            {REVIEW_SNIPPETS.map((snippet) => (
              <span key={snippet} className="italic">
                {snippet}
              </span>
            ))}
          </div>

          <FadeContent className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {GOOGLE_REVIEWS.map((review) => (
              <SpotlightCard
                key={review.id}
                spotlightColor="rgba(245, 158, 11, 0.1)"
                className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center gap-0.5 mb-3" aria-label="5 estrelas">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="text-sm leading-relaxed text-stone-700">
                    “{review.quote}”
                  </blockquote>
                </div>

                <div className="mt-6 border-t border-stone-100 pt-4">
                  <p className="text-sm font-semibold text-stone-900">{review.author}</p>
                  <p className="text-xs text-stone-500">
                    {review.meta} · {review.timeAgo}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </FadeContent>
        </div>
      </section>
    </div>
  );
}
