import { useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  BUSINESS_INFO,
  formatBRL,
  type MenuItem,
  type PizzaSize,
  type PrepMethod,
} from '../data/pizzeriaData';

export interface CartEntry {
  key: string;
  item: MenuItem;
  size: PizzaSize;
  prep: PrepMethod;
  unitPrice: number;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  entries: CartEntry[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

export function CartDrawer({
  open,
  onClose,
  entries,
  onUpdateQty,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [fulfillment, setFulfillment] = useState<'entrega' | 'retirada'>('entrega');
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState<'Pix' | 'Cartão' | 'Dinheiro'>('Pix');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedOrderCode, setConfirmedOrderCode] = useState<string | null>(null);
  const [whatsappHref, setWhatsappHref] = useState('');

  if (!open) return null;

  const subtotal = entries.reduce((sum, entry) => sum + entry.unitPrice * entry.quantity, 0);
  const deliveryFee = fulfillment === 'entrega' && entries.length > 0 ? 6.0 : 0;
  const total = subtotal + deliveryFee;

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (entries.length === 0) return;

    if (!customerName.trim()) {
      setErrorMsg('Informe seu nome para identificar o pedido.');
      return;
    }

    if (fulfillment === 'entrega' && !address.trim()) {
      setErrorMsg('Informe o endereço de entrega em Arapongas.');
      return;
    }

    setErrorMsg('');

    const lines = entries.map((entry) => {
      const sizeLabel = entry.item.priceBroto
        ? entry.size === 'broto'
          ? 'Broto'
          : 'Grande'
        : '2L';
      const prepLabel = entry.item.supportsPrep
        ? entry.prep === 'pre-assada'
          ? 'Pré-Assada'
          : 'Assada na Hora'
        : '';
      return `• ${entry.quantity}x ${entry.item.name} (${sizeLabel}${prepLabel ? ` · ${prepLabel}` : ''}) — ${formatBRL(entry.unitPrice * entry.quantity)}`;
    });

    const orderCode = `FL-${Math.floor(1000 + Math.random() * 9000)}`;
    const messageText = [
      `Olá Pizzaria Flamingos! Novo pedido *#${orderCode}*`,
      '',
      ...lines,
      '',
      `Recebimento: ${fulfillment === 'entrega' ? `Entrega (${address})` : 'Retirada no local (Del Condor)'}`,
      `Pagamento: ${payment}`,
      `Total: *${formatBRL(total)}*`,
      `Cliente: ${customerName}`,
    ].join('\n');

    setWhatsappHref(
      `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(messageText)}`
    );
    setConfirmedOrderCode(orderCode);
  };

  const resetOrderView = () => {
    setConfirmedOrderCode(null);
    onClear();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Seu pedido na Pizzaria Flamingos"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-[#FAF8F5] shadow-2xl">
        <div className="flex items-center justify-between border-b border-stone-200 bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#C93B46]" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-stone-900">
              Seu Pedido
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar carrinho"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-stone-500 hover:bg-stone-100 hover:text-stone-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {confirmedOrderCode ? (
            <div className="rounded-2xl border border-emerald-200 bg-white p-6 text-center shadow-xs">
              <CheckCircle2
                className="mx-auto h-10 w-10 text-emerald-600"
                aria-hidden="true"
              />
              <h3 className="mt-3 font-display text-xl font-semibold text-stone-900">
                Pedido #{confirmedOrderCode} pronto!
              </h3>
              <p className="mt-2 text-sm text-stone-600">
                Resumo gerado no valor de{' '}
                <span className="font-semibold text-stone-900 tabular-nums">
                  {formatBRL(total)}
                </span>
                . Envie agora no WhatsApp da Pizzaria Flamingos para iniciar o preparo.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#C93B46] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#AE2E39]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Enviar Pedido pelo WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={resetOrderView}
                  className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
                >
                  Concluir e limpar carrinho
                </button>
              </div>
            </div>
          ) : entries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="h-10 w-10 text-stone-300 mb-3" aria-hidden="true" />
              <p className="font-display text-lg font-semibold text-stone-900">
                Seu pedido está vazio
              </p>
              <p className="mt-1 max-w-[28ch] text-sm text-stone-600">
                Escolha suas pizzas pré-assadas ou assadas na hora no cardápio.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 inline-flex min-h-[40px] items-center rounded-lg bg-stone-900 px-5 py-2 text-sm font-semibold text-white hover:bg-stone-800"
              >
                Ver Cardápio
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white">
                {entries.map((entry) => (
                  <li key={entry.key} className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-stone-900">
                          {entry.item.name}
                        </p>
                        <p className="mt-0.5 text-xs text-stone-500">
                          {entry.item.priceBroto
                            ? entry.size === 'broto'
                              ? 'Broto (4 fatias)'
                              : 'Grande (8 fatias)'
                            : 'Garrafa 2L'}
                          {entry.item.supportsPrep &&
                            ` · ${entry.prep === 'pre-assada' ? 'Pré-Assada' : 'Assada na Hora'}`}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(entry.key)}
                        aria-label={`Remover ${entry.item.name}`}
                        className="text-stone-400 hover:text-[#C93B46] p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-stone-200 bg-[#FAF8F5]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.key, -1)}
                          aria-label="Diminuir quantidade"
                          className="inline-flex h-8 w-8 items-center justify-center text-stone-700 hover:text-stone-900"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold text-stone-900 tabular-nums">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.key, 1)}
                          aria-label="Aumentar quantidade"
                          className="inline-flex h-8 w-8 items-center justify-center text-stone-700 hover:text-stone-900"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-stone-900 tabular-nums">
                        {formatBRL(entry.unitPrice * entry.quantity)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              <form id="checkout-form" onSubmit={handleCheckout} className="space-y-4">
                <div>
                  <span className="block text-xs font-medium text-stone-700 mb-1.5">
                    Como deseja receber?
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFulfillment('entrega')}
                      className={`min-h-[40px] rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        fulfillment === 'entrega'
                          ? 'border-stone-900 bg-stone-900 text-white'
                          : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                      }`}
                    >
                      Entrega Rápida
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment('retirada')}
                      className={`min-h-[40px] rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        fulfillment === 'retirada'
                          ? 'border-stone-900 bg-stone-900 text-white'
                          : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                      }`}
                    >
                      Retirar no Local
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="cart-name" className="block text-xs font-medium text-stone-700 mb-1">
                    Seu nome
                  </label>
                  <input
                    id="cart-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Nome completo"
                    className="h-10 w-full rounded-lg border border-stone-200 bg-white px-3 text-sm text-stone-900 focus:border-[#C93B46] focus:outline-none focus:ring-2 focus:ring-[#C93B46]/20"
                  />
                </div>

                {fulfillment === 'entrega' && (
                  <div>
                    <label htmlFor="cart-address" className="block text-xs font-medium text-stone-700 mb-1">
                      Endereço de entrega (Arapongas - PR)
                    </label>
                    <input
                      id="cart-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Rua, número, bairro e ponto de referência"
                      className="h-10 w-full rounded-lg border border-stone-200 bg-white px-3 text-sm text-stone-900 focus:border-[#C93B46] focus:outline-none focus:ring-2 focus:ring-[#C93B46]/20"
                    />
                  </div>
                )}

                <div>
                  <span className="block text-xs font-medium text-stone-700 mb-1.5">
                    Pagamento na entrega / retirada
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Pix', 'Cartão', 'Dinheiro'] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPayment(method)}
                        className={`min-h-[38px] rounded-lg border px-2 py-1.5 text-xs font-semibold transition-colors ${
                          payment === method
                            ? 'border-[#C93B46] bg-[#C93B46]/10 text-[#9E2430]'
                            : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-medium text-[#C93B46]">
                    {errorMsg}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {entries.length > 0 && !confirmedOrderCode && (
          <div className="border-t border-stone-200 bg-white p-5">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatBRL(subtotal)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>{fulfillment === 'entrega' ? 'Taxa de entrega' : 'Retirada no Del Condor'}</span>
                <span className="tabular-nums">
                  {deliveryFee > 0 ? formatBRL(deliveryFee) : 'Grátis'}
                </span>
              </div>
              <div className="flex justify-between border-t border-stone-100 pt-2 text-base font-bold text-stone-900">
                <span>Total</span>
                <span className="tabular-nums">{formatBRL(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#C93B46] px-5 py-3 text-sm font-semibold text-white hover:bg-[#AE2E39] transition-colors"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Finalizar Pedido</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
