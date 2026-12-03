import { useState, type FormEvent } from 'react';
import {
  Check,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { BUSINESS_INFO, isPizzeriaOpenNow } from '../data/pizzeriaData';
import { PizzaImage } from './PizzaImage';

export function LocationSection() {
  const isOpen = isPizzeriaOpenNow();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setErrorMsg('Preencha seu nome, telefone e mensagem para enviar.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const whatsappDirectUrl = `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(
    `Olá Pizzaria Flamingos! Meu nome é ${name || 'Cliente'}. ${message || 'Gostaria de fazer um pedido.'}`
  )}`;

  return (
    <section id="localizacao" className="py-16 lg:py-20 bg-[#FAF8F5]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium text-[#C93B46] mb-2">
                Visite ou peça em Arapongas
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl text-balance">
                Onde estamos no Del Condor
              </h2>
              <p className="mt-3 text-base text-stone-600">
                Atendimento para refeição no local, retirada de pizzas pré-assadas e entrega rápida
                toda noite a partir das {BUSINESS_INFO.opensAt}.
              </p>

              <div className="mt-8 space-y-5 border-t border-stone-200 pt-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C93B46]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-stone-900">
                      {BUSINESS_INFO.addressLine1}
                    </p>
                    <p className="text-sm text-stone-600">
                      {BUSINESS_INFO.neighborhood} · {BUSINESS_INFO.postalCode}
                    </p>
                    <p className="mt-0.5 text-xs text-stone-500">
                      Plus Code: {BUSINESS_INFO.plusCode}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-stone-700" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-stone-900 tabular-nums">
                      {isOpen
                        ? 'Aberto agora · Até 23:30'
                        : `Fechado no momento · Abre hoje às ${BUSINESS_INFO.opensAt}`}
                    </p>
                    <p className="text-sm text-stone-600">
                      Refeição no local · Retirada · Delivery
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-stone-700" aria-hidden="true" />
                  <div>
                    <a
                      href={`tel:${BUSINESS_INFO.whatsappDigits}`}
                      className="text-sm font-semibold text-stone-900 hover:text-[#C93B46] tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                    <p className="text-xs text-stone-500">
                      {BUSINESS_INFO.womenOwnedLabel}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0"
                >
                  <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Rotas no Maps</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-800 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                      <span>Endereço copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Copiar endereço</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="h-56 sm:h-64 overflow-hidden rounded-2xl border border-stone-200 bg-stone-900">
              <PizzaImage
                src={BUSINESS_INFO.diningImage}
                alt="Ambiente acolhedor da Pizzaria Flamingos em Arapongas"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-6">
              <h3 className="font-display text-xl font-semibold text-stone-900">
                Encomendas, reservas ou dúvidas rápidas
              </h3>
              <p className="mt-1 text-sm text-stone-600">
                Envie sua mensagem para reservas de mesa no local ou pedidos especiais de
                pré-assadas.
              </p>

              {submitted ? (
                <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                  <p className="font-semibold">Mensagem preparada com sucesso!</p>
                  <p className="mt-1 text-emerald-800">
                    Clique abaixo para abrir a conversa direta no WhatsApp com a nossa equipe em
                    Arapongas.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#C93B46] px-4 py-2 text-sm font-semibold text-white hover:bg-[#AE2E39]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Abrir WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setMessage('');
                      }}
                      className="inline-flex min-h-[40px] items-center rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
                    >
                      Enviar outra mensagem
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="mt-5 space-y-3.5" noValidate>
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-stone-700 mb-1">
                        Seu nome
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex.: Maria Clara"
                        className="h-10 w-full rounded-lg border border-stone-200 px-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#C93B46] focus:outline-none focus:ring-2 focus:ring-[#C93B46]/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-medium text-stone-700 mb-1">
                        WhatsApp / Telefone
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(43) 99999-9999"
                        className="h-10 w-full rounded-lg border border-stone-200 px-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#C93B46] focus:outline-none focus:ring-2 focus:ring-[#C93B46]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-stone-700 mb-1">
                      Mensagem ou reserva
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ex.: Gostaria de reservar mesa para 4 pessoas hoje às 19:30..."
                      className="w-full rounded-lg border border-stone-200 p-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#C93B46] focus:outline-none focus:ring-2 focus:ring-[#C93B46]/20"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs font-medium text-[#C93B46]">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#C93B46] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#AE2E39] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Enviar Mensagem</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
