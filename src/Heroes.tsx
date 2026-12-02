import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowRight, Clock, Plus, Search, ShieldCheck, Truck } from 'lucide-react';
import { inr, photoUrl, type Product, type Shop } from './shops';
import { ProductImage } from './ProductImage';
import { reducedMotion } from './trinity/kit';

/* Each shop gets its own hero. */

const ease = [0.16, 1, 0.3, 1] as const;
const pUrl = (shop: Shop, p: Product) => `#/${shop.slug}/p/${p.id}`;

function Words({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.06em]" aria-hidden>
          <motion.span className="inline-block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.05 * i, ease }}>{w}&nbsp;</motion.span>
        </span>
      ))}
    </span>
  );
}

export function ShopHero({ shop, onCta, onSearch }: { shop: Shop; onCta: () => void; onSearch: (q: string) => void }) {
  if (shop.slug === 'grocery') return <GroceryHero shop={shop} onSearch={onSearch} />;
  if (shop.slug === 'mobiles') return <MobileHero shop={shop} onCta={onCta} />;
  if (shop.slug === 'furniture') return <FurnitureHero shop={shop} onCta={onCta} />;
  return <BoutiqueHero shop={shop} onCta={onCta} />;
}

/** Boutique: editorial serif with three arched product photos that drift apart on scroll. */
function BoutiqueHero({ shop, onCta }: { shop: Shop; onCta: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const rm = reducedMotion();
  const ys = [useTransform(scrollYProgress, [0, 1], [0, rm ? 0 : -80]), useTransform(scrollYProgress, [0, 1], [0, rm ? 0 : 40]), useTransform(scrollYProgress, [0, 1], [0, rm ? 0 : -140])];
  const picks = shop.products.filter(p => p.photo).slice(0, 3);
  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="wrap pt-12 sm:pt-16 pb-16 grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-center">
        <div>
          <p className="text-xs tracking-[0.35em] uppercase text-accent">New festive edit · {shop.store.city}</p>
          <h1 className="mt-5 font-display text-[50px] sm:text-[82px] leading-[0.95] italic"><Words text={shop.hero.title} /></h1>
          <p className="mt-5 text-lg text-muted max-w-md">{shop.hero.text}</p>
          <button onClick={onCta} className="mt-8 group inline-flex items-center gap-3 border-b-2 border-fg pb-1 font-semibold tracking-wide">{shop.hero.cta} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></button>
        </div>
        <div className="grid grid-cols-3 gap-3 sm:gap-5 items-end h-[420px] sm:h-[560px]">
          {picks.map((p, i) => (
            <motion.a key={p.id} href={pUrl(shop, p)} style={{ y: ys[i] }} initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.12, duration: 1, ease }}
              className={'group block rounded-t-full overflow-hidden ' + (i === 1 ? 'h-full' : 'h-[78%]')}>
              <img src={photoUrl(p.photo!.id, 700)} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.2s]" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Grocery: a big search bar, a delivery slot chip and produce bobbing in circles. */
function GroceryHero({ shop, onSearch }: { shop: Shop; onSearch: (q: string) => void }) {
  const [q, setQ] = useState('');
  const items = shop.products.filter(p => p.photo).slice(0, 6);
  const slot = new Date().getHours() < 17 ? 'Today, 6 – 8 pm' : 'Tomorrow, 8 – 10 am';
  return (
    <section className="relative overflow-hidden bg-accent text-on-accent">
      <div className="wrap pt-12 sm:pt-16 pb-16 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-sm"><Clock className="w-4 h-4" /> Next delivery slot: <b>{slot}</b></span>
          <h1 className="mt-5 font-display text-[46px] sm:text-[76px] leading-[0.98] font-bold"><Words text={shop.hero.title} /></h1>
          <p className="mt-5 text-lg opacity-85 max-w-lg">{shop.hero.text}</p>
          <form onSubmit={e => { e.preventDefault(); onSearch(q); }} className="mt-8 flex items-center gap-2 rounded-full bg-white text-black p-1.5 pl-5 max-w-lg shadow-2xl">
            <Search className="w-5 h-5 text-black/40" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search tomatoes, rice, dal…" aria-label="Search products" className="flex-1 min-w-0 bg-transparent outline-none h-11" />
            <button className="h-11 px-5 rounded-full bg-black text-white font-semibold">Search</button>
          </form>
          <div className="mt-6 flex flex-wrap gap-5 text-sm opacity-90"><span className="inline-flex items-center gap-1.5"><Truck className="w-4 h-4" /> Free above ₹299</span><span className="inline-flex items-center gap-1.5"><ShieldCheck className="w-4 h-4" /> Fresh or free replacement</span></div>
        </div>
        <div className="relative h-[380px] sm:h-[480px]" aria-hidden>
          {items.map((p, i) => (
            <motion.a key={p.id} href={pUrl(shop, p)} tabIndex={-1} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1, y: reducedMotion() ? 0 : [0, -10, 0] }}
              transition={{ delay: 0.3 + i * 0.1, type: 'spring', stiffness: 120, y: { duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut' } }}
              className={'absolute rounded-full overflow-hidden border-[6px] border-white shadow-xl ' + ['w-44 h-44 left-[30%] top-[28%]', 'w-28 h-28 left-[2%] top-[6%]', 'w-32 h-32 right-[4%] top-[2%]', 'w-24 h-24 left-[6%] bottom-[8%]', 'w-36 h-36 right-[2%] bottom-[6%]', 'w-20 h-20 left-[58%] bottom-[0%]'][i]}>
              <img src={photoUrl(p.photo!.id, 400)} alt="" className="w-full h-full object-cover" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Mobiles: dark, phones that tilt with the mouse, and a strip of specs. */
function MobileHero({ shop, onCta }: { shop: Shop; onCta: () => void }) {
  const phones = shop.products.filter(p => p.category === 'Phones').slice(0, 3);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 120, damping: 14 });
  const sry = useSpring(ry, { stiffness: 120, damping: 14 });
  return (
    <section className="relative overflow-hidden bg-[#0A0D14] text-white"
      onPointerMove={e => { if (reducedMotion()) return; const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * 16); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 16); }}>
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[900px] h-[500px] rounded-full bg-accent/30 blur-[140px]" aria-hidden />
      <div className="relative wrap pt-14 sm:pt-20 pb-16 text-center">
        <p className="text-sm text-white/60">{shop.name} · {shop.store.city}</p>
        <h1 className="mt-4 font-display text-[44px] sm:text-[78px] leading-[0.98] font-bold tracking-tight max-w-4xl mx-auto"><Words text={shop.hero.title} /></h1>
        <p className="mt-5 text-lg text-white/70 max-w-xl mx-auto">{shop.hero.text}</p>
        <button onClick={onCta} className="mt-8 h-12 px-7 rounded-full bg-white text-black font-semibold inline-flex items-center gap-2">{shop.hero.cta} <ArrowRight className="w-4 h-4" /></button>
        <motion.div style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000 }} className="mt-14 flex justify-center items-end gap-4 sm:gap-8">
          {phones.map((p, i) => (
            <motion.a key={p.id} href={pUrl(shop, p)} initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: i === 1 ? -30 : 0 }} transition={{ delay: 0.3 + i * 0.12, duration: 1, ease }} className="group block w-28 sm:w-48 text-left">
              <ProductImage p={p} className="aspect-[3/4] rounded-[28px] group-hover:-translate-y-2 transition-transform" />
              <div className="mt-3 text-sm font-semibold">{p.name}</div>
              <div className="text-xs text-white/60">from {inr(p.price)}</div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/** Furniture: a room photo with hotspots that open small product cards. */
function FurnitureHero({ shop, onCta }: { shop: Shop; onCta: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, reducedMotion() ? 1 : 1.12]);
  const spots = shop.products.slice(0, 3);
  const pos = [['22%', '62%'], ['55%', '70%'], ['78%', '40%']];
  const [on, setOn] = useState<number | null>(0);
  return (
    <section ref={ref} className="relative h-[86vh] min-h-[560px] overflow-hidden text-white">
      <motion.img style={{ scale }} src={photoUrl(shop.hero.photo!.id, 2000)} alt="Bedroom with wooden furniture" className="absolute inset-0 w-full h-full object-cover" fetchPriority="high" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
      <div className="relative wrap h-full flex flex-col justify-center">
        <h1 className="font-display text-[48px] sm:text-[84px] leading-[0.95] max-w-2xl"><Words text={shop.hero.title} /></h1>
        <p className="mt-5 text-lg text-white/85 max-w-md">{shop.hero.text}</p>
        <button onClick={onCta} className="mt-8 w-fit h-12 px-7 rounded-full bg-white text-black font-semibold inline-flex items-center gap-2">{shop.hero.cta} <ArrowRight className="w-4 h-4" /></button>
        <p className="mt-6 text-sm text-white/70">Tap the + on the photo to see what's in the room.</p>
      </div>
      {spots.map((p, i) => (
        <div key={p.id} className="absolute hidden sm:block" style={{ left: pos[i][0], top: pos[i][1] }}>
          <button onClick={() => setOn(on === i ? null : i)} aria-expanded={on === i} aria-label={`Show ${p.name}`} className="relative w-10 h-10 rounded-full bg-white text-black grid place-items-center shadow-xl">
            <span className="absolute inset-0 rounded-full bg-white animate-ping opacity-40" />
            <motion.span animate={{ rotate: on === i ? 45 : 0 }}><Plus className="w-5 h-5" /></motion.span>
          </button>
          <AnimatePresence>
            {on === i && (
              <motion.a href={pUrl(shop, p)} initial={{ opacity: 0, y: 10, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                className="absolute left-12 top-0 w-56 rounded-2xl bg-white text-black p-3 shadow-2xl flex gap-3">
                <ProductImage p={p} w={200} className="w-16 h-16 rounded-xl shrink-0" />
                <span><span className="block text-sm font-semibold leading-tight">{p.name}</span><span className="block text-sm text-black/60 mt-1">{inr(p.price)}</span><span className="block text-xs font-semibold mt-1 underline">View</span></span>
              </motion.a>
            )}
          </AnimatePresence>
        </div>
      ))}
    </section>
  );
}
