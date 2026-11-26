import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, MessageCircle, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { inr, type Shop } from './shops';
import { useStored } from './shared';

export type Line = { key: string; id: string; name: string; option: string; price: number; qty: number };

export function useCart(shop: Shop) {
  const [lines, setLines] = useStored<Line[]>(`cart:${shop.slug}`, []);
  const add = (l: Omit<Line, 'qty' | 'key'>, qty = 1) => {
    const key = `${l.id}|${l.option}`;
    const found = lines.find(x => x.key === key);
    setLines(found ? lines.map(x => (x.key === key ? { ...x, qty: x.qty + qty } : x)) : [...lines, { ...l, key, qty }]);
  };
  const setQty = (key: string, qty: number) => setLines(qty <= 0 ? lines.filter(x => x.key !== key) : lines.map(x => (x.key === key ? { ...x, qty } : x)));
  const qtyOf = (key: string) => lines.find(x => x.key === key)?.qty ?? 0;
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const subtotal = lines.reduce((s, l) => s + l.qty * l.price, 0);
  return { lines, add, setQty, qtyOf, count, subtotal, clear: () => setLines([]) };
}
export type CartApi = ReturnType<typeof useCart>;

export function QtyStepper({ q, set, label, small = false }: { q: number; set: (n: number) => void; label: string; small?: boolean }) {
  return (
    <div className={`inline-flex items-center rounded-full border border-accent text-accent ${small ? 'h-8' : 'h-10'}`}>
      <button type="button" onClick={() => set(q - 1)} aria-label={`Remove one ${label}`} className="w-8 h-full grid place-items-center">{q === 1 ? <Trash2 className="w-3.5 h-3.5" /> : <Minus className="w-3.5 h-3.5" />}</button>
      <span className="min-w-[1.6ch] text-center font-bold text-sm tabular-nums" aria-live="polite">{q}</span>
      <button type="button" onClick={() => set(q + 1)} aria-label={`Add one more ${label}`} className="w-8 h-full grid place-items-center"><Plus className="w-3.5 h-3.5" /></button>
    </div>
  );
}

const PHONE = /^[6-9]\d{9}$/;

function slots() {
  const h = new Date().getHours();
  const today = [['Today, 5 – 7 pm', 15], ['Today, 7 – 9 pm', 17]].filter(([, cut]) => h < (cut as number)).map(([l]) => l as string);
  return [...today, 'Tomorrow, 7 – 9 am', 'Tomorrow, 9 – 11 am', 'Tomorrow, 5 – 7 pm'];
}

export function CartDrawer({ shop, cart, open, onClose }: { shop: Shop; cart: CartApi; open: boolean; onClose: () => void }) {
  const [step, setStep] = useState<'cart' | 'details' | 'done'>('cart');
  const [mode, setMode] = useState<'delivery' | 'pickup'>('delivery');
  const slotList = useMemo(slots, [open]);
  const [f, setF] = useState({ name: '', phone: '', address: '', pay: 'UPI on delivery', slot: '' });
  const [error, setError] = useState('');
  const [order, setOrder] = useState<{ id: string; text: string; total: number } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);
  useEffect(() => { if (open && step === 'done' && cart.count > 0) setStep('cart'); }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (open) window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);

  const { freeAbove, fee } = shop.delivery;
  const deliveryFee = mode === 'pickup' || cart.subtotal === 0 || cart.subtotal >= freeAbove ? 0 : fee;
  const total = cart.subtotal + deliveryFee;
  const toFree = Math.max(0, freeAbove - cart.subtotal);
  const isGrocery = shop.extra === 'grocery';

  const place = (e: FormEvent) => {
    e.preventDefault();
    if (f.name.trim().length < 2) return setError('Please enter your name.');
    if (!PHONE.test(f.phone.replace(/\D/g, '').slice(-10))) return setError('Please enter a 10-digit mobile number.');
    if (mode === 'delivery' && f.address.trim().length < 8) return setError('Please enter your full delivery address.');
    if (isGrocery && mode === 'delivery' && !f.slot) return setError('Please pick a delivery slot.');
    setError('');
    const id = `${shop.name.split(' ')[0].slice(0, 3).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const text = [
      `New order ${id} from ${f.name.trim()} (${f.phone.trim()})`,
      ...cart.lines.map(l => `• ${l.qty} × ${l.name}${l.option ? ` (${l.option})` : ''} = ${inr(l.qty * l.price)}`),
      `Total: ${inr(total)} · ${f.pay}`,
      mode === 'delivery' ? `Deliver to: ${f.address.trim()}${f.slot ? ` · ${f.slot}` : ''}` : 'Store pickup',
    ].join('\n');
    setOrder({ id, text, total });
    cart.clear();
    setStep('done');
  };

  const copy = async () => { try { await navigator.clipboard.writeText(order?.text ?? ''); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { /* blocked */ } };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] bg-black/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.aside role="dialog" aria-modal="true" aria-label="Your cart" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            onClick={e => e.stopPropagation()} className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-bg flex flex-col">
            <div className="h-16 px-5 border-b border-line flex items-center justify-between shrink-0">
              <div className="font-display text-xl font-bold flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-accent" /> {step === 'details' ? 'Checkout' : step === 'done' ? 'Order placed' : `Your cart (${cart.count})`}
              </div>
              <button onClick={onClose} aria-label="Close cart" className="w-10 h-10 rounded-full hover:bg-soft grid place-items-center"><X className="w-5 h-5" /></button>
            </div>

            <div className="flex-1 overflow-y-auto">
              {step === 'done' && order ? (
                <div className="p-6" role="status">
                  <span className="w-14 h-14 rounded-full bg-accent text-on-accent grid place-items-center"><Check className="w-7 h-7" /></span>
                  <h3 className="mt-4 font-display text-3xl font-bold">Thank you!</h3>
                  <p className="mt-1 text-muted">Order <b className="text-fg">{order.id}</b> · {inr(order.total)}. {shop.name} will confirm on WhatsApp shortly.</p>
                  <div className="mt-5 rounded-2xl border border-line bg-card p-4">
                    <div className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">The shop receives this on WhatsApp</div>
                    <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">{order.text}</pre>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button onClick={copy} className="btn-line h-10"><Copy className="w-4 h-4" /> {copied ? 'Copied' : 'Copy message'}</button>
                    <a href={`https://wa.me/?text=${encodeURIComponent(order.text)}`} target="_blank" rel="noreferrer" className="btn h-10 bg-[#25D366] text-[#062b14]"><MessageCircle className="w-4 h-4" /> Try in WhatsApp</a>
                  </div>
                  <p className="mt-4 text-xs text-muted">Prototype: nothing is sent and no payment is taken. "Try in WhatsApp" lets you pick any chat; on a real site it goes straight to the shop's number. Online UPI and card payments can be added too.</p>
                  <button onClick={() => { setStep('cart'); onClose(); }} className="btn-accent w-full mt-6">Continue shopping</button>
                </div>
              ) : cart.lines.length === 0 ? (
                <div className="p-10 text-center">
                  <ShoppingBag className="w-10 h-10 mx-auto text-muted" />
                  <p className="mt-3 font-semibold">Your cart is empty</p>
                  <button onClick={onClose} className="btn-accent mt-5">Start shopping</button>
                </div>
              ) : step === 'cart' ? (
                <div className="p-5 space-y-4">
                  {freeAbove > 0 && (
                    <div className="rounded-2xl bg-soft p-4">
                      <div className="text-sm font-medium flex items-center gap-2"><Truck className="w-4 h-4 text-accent" />
                        {toFree > 0 ? <>Add <b>{inr(toFree)}</b> more for free delivery</> : <b>You get free delivery!</b>}
                      </div>
                      <div className="mt-2 h-2 rounded-full bg-card overflow-hidden"><div className="h-full bg-accent rounded-full transition-[width] duration-500" style={{ width: `${Math.min(100, (cart.subtotal / freeAbove) * 100)}%` }} /></div>
                    </div>
                  )}
                  <ul className="divide-y divide-line">
                    {cart.lines.map(l => (
                      <li key={l.key} className="py-3 flex items-center gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="font-medium leading-snug">{l.name}</div>
                          {l.option && <div className="text-xs text-muted">{l.option}</div>}
                          <div className="text-sm font-semibold mt-0.5 tabular-nums">{inr(l.price * l.qty)}</div>
                        </div>
                        <QtyStepper q={l.qty} set={n => cart.setQty(l.key, n)} label={l.name} small />
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <form id="checkout" onSubmit={place} noValidate className="p-5 space-y-4">
                  {shop.delivery.pickup && (
                    <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Delivery or store pickup">
                      {(['delivery', 'pickup'] as const).map(m => (
                        <button type="button" key={m} role="radio" aria-checked={mode === m} onClick={() => setMode(m)}
                          className={`h-11 rounded-xl border text-sm font-semibold ${mode === m ? 'border-accent text-accent bg-card' : 'border-line text-muted'}`}>{m === 'delivery' ? 'Home delivery' : 'Store pickup'}</button>
                      ))}
                    </div>
                  )}
                  <input aria-label="Your name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} placeholder="Your name" className="field" autoComplete="name" />
                  <input aria-label="Mobile number" inputMode="tel" value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} placeholder="Mobile number (WhatsApp)" className="field" autoComplete="tel" />
                  {mode === 'delivery'
                    ? <textarea aria-label="Delivery address" value={f.address} onChange={e => setF({ ...f, address: e.target.value })} placeholder="House no., street, area, pincode" rows={3} className="field h-auto py-3" autoComplete="street-address" />
                    : <p className="text-sm rounded-xl bg-soft p-3">Pick up from <b>{shop.name}, {shop.store.area}</b>. {shop.store.hours}.</p>}
                  {isGrocery && mode === 'delivery' && (
                    <div>
                      <div className="text-sm font-semibold mb-2">Delivery slot</div>
                      <div className="grid grid-cols-2 gap-2">
                        {slotList.map(s => <button type="button" key={s} aria-pressed={f.slot === s} onClick={() => setF({ ...f, slot: s })} className={`h-11 px-2 rounded-xl border text-xs font-semibold ${f.slot === s ? 'border-accent text-accent bg-card' : 'border-line text-muted'}`}>{s}</button>)}
                      </div>
                    </div>
                  )}
                  <label className="block text-sm font-semibold">Payment
                    <select value={f.pay} onChange={e => setF({ ...f, pay: e.target.value })} className="field mt-2 font-normal">
                      {(mode === 'pickup' ? ['Pay at store', 'UPI at store'] : ['UPI on delivery', 'Cash on delivery']).map(o => <option key={o}>{o}</option>)}
                    </select>
                  </label>
                  {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
                </form>
              )}
            </div>

            {step !== 'done' && cart.lines.length > 0 && (
              <div className="border-t border-line p-5 space-y-3 shrink-0 bg-card">
                <dl className="text-sm space-y-1">
                  <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd className="tabular-nums">{inr(cart.subtotal)}</dd></div>
                  <div className="flex justify-between"><dt className="text-muted">{mode === 'pickup' ? 'Store pickup' : shop.extra === 'furniture' ? 'Delivery & assembly' : 'Delivery'}</dt><dd className="tabular-nums">{deliveryFee ? inr(deliveryFee) : 'Free'}</dd></div>
                  <div className="flex justify-between text-base font-bold pt-1"><dt>Total</dt><dd className="tabular-nums">{inr(total)}</dd></div>
                </dl>
                {step === 'cart'
                  ? <button onClick={() => setStep('details')} className="btn-accent w-full h-12">Checkout</button>
                  : (
                    <div className="flex gap-2">
                      <button type="button" onClick={() => setStep('cart')} className="btn-line h-12">Back</button>
                      <button form="checkout" className="btn-accent flex-1 h-12">Place order · {inr(total)}</button>
                    </div>
                  )}
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
