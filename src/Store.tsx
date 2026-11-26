import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft, ArrowRight, CalendarCheck, Check, ChevronRight, Clock, GitCompareArrows, Heart, MapPin, MessageCircle, Phone, Plus, Ruler, Search, ShoppingBag, Star, Store as StoreIcon, X,
} from 'lucide-react';
import { SHOPS, creditUrl, inr, lowestPrice, type Product, type Shop } from './shops';
import { CartDrawer, QtyStepper, useCart, type CartApi } from './Cart';
import { ProductImage } from './ProductImage';
import { PrototypeBar, Reveal, START_PROJECT_URL, TrinityCredit, scrollToId, useStored, useTheme } from './shared';

const neighbours = (s: Shop) => {
  const i = SHOPS.findIndex(x => x.slug === s.slug);
  return { index: i, prev: SHOPS[i - 1], next: SHOPS[i + 1] };
};
const off = (price: number, mrp?: number) => (mrp && mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0);
const askUrl = (shop: Shop, p: Product, option = '') =>
  `https://wa.me/?text=${encodeURIComponent(`Hi ${shop.name}, is "${p.name}"${option ? ` (${option})` : ''} available? Price ${inr(p.price)}.`)}`;

function Stars({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs"><Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /><b>{rating.toFixed(1)}</b><span className="text-muted">({reviews})</span></span>
  );
}

function Price({ price, mrp, big = false }: { price: number; mrp?: number; big?: boolean }) {
  const pct = off(price, mrp);
  return (
    <span className="inline-flex items-baseline flex-wrap gap-x-2">
      <span className={`font-bold tabular-nums ${big ? 'text-3xl' : ''}`}>{inr(price)}</span>
      {pct > 0 && <><span className="text-sm text-muted line-through tabular-nums">{inr(mrp!)}</span><span className="text-sm font-semibold text-green-700">{pct}% off</span></>}
    </span>
  );
}

/* ================================================================ layout */

function Header({ shop, cart, onCart, wishCount }: { shop: Shop; cart: CartApi; onCart: () => void; wishCount?: number }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line" style={{ background: shop.theme.bg }}>
      <div className="wrap h-16 flex items-center justify-between gap-4">
        <a href={`#/${shop.slug}`} className="font-display text-2xl font-bold leading-none whitespace-nowrap">{shop.name}</a>
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
          {shop.categories.map(c => <a key={c} href={`#/${shop.slug}/c/${encodeURIComponent(c)}`} className="px-3 h-9 inline-flex items-center rounded-full hover:bg-soft">{c}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          {wishCount !== undefined && (
            <a href={`#/${shop.slug}/wishlist`} className="relative w-10 h-10 rounded-full border border-line grid place-items-center hover:bg-soft" aria-label={`Wishlist, ${wishCount} items`}>
              <Heart className="w-4 h-4" />{wishCount > 0 && <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-accent text-on-accent text-[11px] font-bold grid place-items-center">{wishCount}</span>}
            </a>
          )}
          <button onClick={onCart} className="btn-accent h-10 px-4" aria-label={`Cart, ${cart.count} items`}>
            <ShoppingBag className="w-4 h-4" /><span className="hidden sm:inline">Cart</span>{cart.count > 0 && <span className="rounded-full bg-white/25 px-1.5 text-xs">{cart.count}</span>}
          </button>
        </div>
      </div>
      <nav className="md:hidden border-t border-line wrap py-2 flex gap-2 overflow-x-auto" aria-label="Categories">
        {shop.categories.map(c => <a key={c} href={`#/${shop.slug}/c/${encodeURIComponent(c)}`} className="chip shrink-0 h-8">{c}</a>)}
      </nav>
    </header>
  );
}

function Footer({ shop }: { shop: Shop }) {
  const photos = [...new Map([shop.hero.photo, ...shop.products.map(p => p.photo)].filter(Boolean).map(p => [p!.by, p!])).values()];
  return (
    <footer className="border-t border-line mt-10">
      <div className="wrap py-10 grid md:grid-cols-[1fr_1.2fr] gap-8">
        <div>
          <div className="font-display text-2xl font-bold">{shop.name}</div>
          <p className="mt-2 text-sm text-muted max-w-sm">{shop.tagline}</p>
          <p className="mt-4 text-xs text-muted">A sample shop website by Trinity Tech. The shop, products, prices{shop.extra === 'compare' ? ', brands' : ''} and reviews are made up.</p>
        </div>
        <div className="text-xs text-muted">
          {photos.length > 0 ? (
            <>
              <div className="font-semibold text-fg mb-2">Photos from Unsplash</div>
              <p className="leading-relaxed">{photos.map((p, i) => <span key={p.by}>{i > 0 && ', '}<a href={creditUrl(p.by)} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-fg">@{p.by}</a></span>)}</p>
            </>
          ) : <p>Product images are illustrations drawn in code. Brand names are made up.</p>}
        </div>
      </div>
      <div className="border-t border-line">
        <div className="wrap py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="font-semibold text-fg hover:underline underline-offset-2">Want a shop website like this? Start a project →</a>
          <TrinityCredit dark={!!shop.theme.dark} />
        </div>
      </div>
    </footer>
  );
}

function Frame({ shop, children, cart, wish }: { shop: Shop; children: (openCart: () => void) => ReactNode; cart: CartApi; wish?: string[] }) {
  const { index, prev, next } = neighbours(shop);
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen">
      <PrototypeBar shop={shop} index={index} total={SHOPS.length} prev={prev} next={next} />
      <div className="bg-fg text-bg text-center text-[13px] py-2 px-4">{shop.offer}</div>
      <Header shop={shop} cart={cart} onCart={() => setOpen(true)} wishCount={wish?.length} />
      {children(() => setOpen(true))}
      <Footer shop={shop} />
      <CartDrawer shop={shop} cart={cart} open={open} onClose={() => setOpen(false)} />
    </div>
  );
}

/* ================================================================ product card */

function ProductCard({ shop, p, cart, wish, toggleWish, compare, toggleCompare }: {
  shop: Shop; p: Product; cart: CartApi; wish?: string[]; toggleWish?: (id: string) => void; compare?: string[]; toggleCompare?: (id: string) => void;
}) {
  const [v, setV] = useState(0);
  const variant = p.variants?.[v];
  const price = variant?.price ?? p.price;
  const mrp = variant ? variant.mrp : p.mrp;
  const quick = shop.extra === 'grocery';
  const key = `${p.id}|${variant?.label ?? ''}`;
  const q = cart.qtyOf(key);
  const loved = wish?.includes(p.id);

  return (
    <div className="group relative h-full rounded-3xl border border-line bg-card overflow-hidden flex flex-col">
      <a href={`#/${shop.slug}/p/${p.id}`} className="block">
        <ProductImage p={p} w={500} className={`${quick ? 'aspect-square' : shop.extra === 'variants' ? 'aspect-[4/5]' : 'aspect-square'} group-hover:opacity-95`} />
      </a>
      {p.tag && <span className="absolute left-3 top-3 rounded-full bg-accent text-on-accent px-2.5 py-1 text-[11px] font-bold">{p.tag}</span>}
      {toggleWish && (
        <button onClick={() => toggleWish(p.id)} aria-pressed={loved} aria-label={loved ? `Remove ${p.name} from wishlist` : `Add ${p.name} to wishlist`}
          className="absolute right-3 top-3 w-9 h-9 rounded-full bg-white/90 grid place-items-center shadow"><Heart className={`w-4 h-4 ${loved ? 'fill-accent text-accent' : 'text-gray-700'}`} /></button>
      )}
      <div className="p-4 flex-1 flex flex-col">
        <a href={`#/${shop.slug}/p/${p.id}`} className="font-semibold leading-snug hover:text-accent">{p.name}</a>
        <div className="mt-1"><Stars rating={p.rating} reviews={p.reviews} /></div>
        {quick && p.variants && p.variants.length > 1 ? (
          <label className="mt-2">
            <span className="sr-only">Pack size for {p.name}</span>
            <select value={v} onChange={e => setV(Number(e.target.value))} className="w-full h-9 rounded-lg border border-line bg-card px-2 text-sm">
              {p.variants.map((x, i) => <option key={x.label} value={i}>{x.label} · {inr(x.price)}</option>)}
            </select>
          </label>
        ) : quick && variant ? <div className="mt-2 text-sm text-muted h-9 flex items-center">{variant.label}</div> : null}
        <div className="mt-2 flex-1 flex items-end justify-between gap-2">
          <div>{!quick && p.variants && p.variants.length > 1 && <div className="text-[11px] text-muted">From</div>}<Price price={quick ? price : lowestPrice(p)} mrp={quick ? mrp : p.mrp} /></div>
          {quick && (q
            ? <QtyStepper q={q} set={n => cart.setQty(key, n)} label={p.name} small />
            : <button onClick={() => cart.add({ id: p.id, name: p.name, option: variant?.label ?? '', price })} className="h-8 px-4 rounded-full border border-accent text-accent text-sm font-bold inline-flex items-center gap-1 hover:bg-soft"><Plus className="w-3.5 h-3.5" />Add</button>)}
        </div>
        {toggleCompare && p.specs && (
          <label className="mt-3 inline-flex items-center gap-2 text-sm cursor-pointer select-none">
            <input type="checkbox" checked={compare?.includes(p.id) ?? false} onChange={() => toggleCompare(p.id)} className="w-4 h-4 accent-[var(--accent)]" /> Compare
          </label>
        )}
      </div>
    </div>
  );
}

/* ================================================================ store page */

export function StorePage({ shop, category, wishlistOnly = false }: { shop: Shop; category?: string; wishlistOnly?: boolean }) {
  useTheme(shop.theme);
  const cart = useCart(shop);
  const [wish, setWish] = useStored<string[]>(`wish:${shop.slug}`, []);
  const [compare, setCompare] = useStored<string[]>(`compare:${shop.slug}`, []);
  const [compareOpen, setCompareOpen] = useState(false);
  const [compareMsg, setCompareMsg] = useState('');
  const [cat, setCat] = useState(category && shop.categories.includes(category) ? category : 'All');
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('popular');
  useEffect(() => { setCat(category && shop.categories.includes(category) ? category : 'All'); }, [category, shop]);
  useEffect(() => { document.title = `${shop.name} · Trinity Shop (Prototype)`; }, [shop]);
  useEffect(() => { if (category || wishlistOnly) setTimeout(() => scrollToId('products'), 60); }, [category, wishlistOnly]);

  const toggleWish = shop.extra === 'variants' ? (id: string) => setWish(wish.includes(id) ? wish.filter(x => x !== id) : [...wish, id]) : undefined;
  const toggleCompare = shop.extra === 'compare' ? (id: string) => {
    if (compare.includes(id)) { setCompare(compare.filter(x => x !== id)); setCompareMsg(''); return; }
    if (compare.length >= 3) { setCompareMsg('You can compare up to 3 phones. Remove one first.'); return; }
    setCompareMsg(''); setCompare([...compare, id]);
  } : undefined;

  const term = q.trim().toLowerCase();
  const list = useMemo(() => {
    const l = shop.products.filter(p => (!wishlistOnly || wish.includes(p.id)) && (cat === 'All' || p.category === cat) && (!term || `${p.name} ${p.desc} ${p.category}`.toLowerCase().includes(term)));
    if (sort === 'low') l.sort((a, b) => lowestPrice(a) - lowestPrice(b));
    if (sort === 'high') l.sort((a, b) => lowestPrice(b) - lowestPrice(a));
    if (sort === 'rating') l.sort((a, b) => b.rating - a.rating);
    return l;
  }, [shop, cat, term, sort, wishlistOnly, wish]);

  const pickCat = (c: string) => { setCat(c); window.history.replaceState(null, '', c === 'All' ? `#/${shop.slug}` : `#/${shop.slug}/c/${encodeURIComponent(c)}`); };
  const heroCta = () => scrollToId('products');

  return (
    <Frame shop={shop} cart={cart} wish={toggleWish ? wish : undefined}>
      {() => (
        <main>
          {/* hero */}
          {shop.hero.photo ? (
            <section className="relative min-h-[480px] sm:min-h-[540px] flex items-end overflow-hidden">
              <img src={`https://images.unsplash.com/photo-${shop.hero.photo.id}?auto=format&fit=crop&w=1800&q=75`} alt="" className="absolute inset-0 w-full h-full object-cover" fetchPriority="high" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
              <div className="wrap relative pb-14 sm:pb-20 pt-24 text-white">
                <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="font-display text-[44px] sm:text-[68px] leading-[1.03] font-bold max-w-3xl">{shop.hero.title}</motion.h1>
                <p className="mt-5 text-lg text-white/85 max-w-xl">{shop.hero.text}</p>
                <button onClick={heroCta} className="btn-accent h-12 px-6 mt-8">{shop.hero.cta} <ArrowRight className="w-4 h-4" /></button>
              </div>
            </section>
          ) : (
            <section className="relative overflow-hidden bg-soft">
              <div className="wrap py-14 sm:py-20 grid lg:grid-cols-2 gap-10 items-center">
                <div>
                  <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="font-display text-[42px] sm:text-[62px] leading-[1.03] font-bold">{shop.hero.title}</motion.h1>
                  <p className="mt-5 text-lg text-muted max-w-xl">{shop.hero.text}</p>
                  <button onClick={heroCta} className="btn-accent h-12 px-6 mt-8">{shop.hero.cta} <ArrowRight className="w-4 h-4" /></button>
                </div>
                <div className="grid grid-cols-3 gap-3" aria-hidden>
                  {shop.products.filter(p => p.category === 'Phones').slice(0, 3).map((p, i) => (
                    <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: i === 1 ? -20 : 0 }} transition={{ delay: 0.15 * i }}>
                      <ProductImage p={p} className="aspect-[3/4] rounded-3xl border border-line" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* perks */}
          <section className="border-b border-line">
            <div className="wrap py-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
              {shop.perks.map(p => (
                <div key={p.t} className="flex items-center gap-3"><span className="w-9 h-9 rounded-full bg-soft text-accent grid place-items-center shrink-0"><Check className="w-4 h-4" /></span><div><div className="text-sm font-semibold">{p.t}</div><div className="text-xs text-muted">{p.d}</div></div></div>
              ))}
            </div>
          </section>

          {/* categories */}
          {!wishlistOnly && (
            <section className="wrap pt-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold">Shop by category</h2>
              <div className={`mt-6 grid grid-cols-2 ${shop.categories.length > 3 ? 'md:grid-cols-5' : 'md:grid-cols-3'} gap-3`}>
                {shop.categories.map(c => {
                  const first = shop.products.find(p => p.category === c)!;
                  return (
                    <button key={c} onClick={() => { pickCat(c); scrollToId('products'); }} className="group relative rounded-3xl overflow-hidden border border-line text-left">
                      <ProductImage p={first} w={500} className="aspect-[4/3] group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/70 to-transparent text-white font-semibold">{c} <span className="text-white/70 text-xs font-normal">· {shop.products.filter(p => p.category === c).length}</span></div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* products */}
          <section id="products" className="wrap pt-14 scroll-mt-28">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <h2 className="font-display text-3xl sm:text-4xl font-bold">{wishlistOnly ? 'Your wishlist' : cat === 'All' ? 'All products' : cat}</h2>
              <div className="flex flex-wrap gap-2 items-center">
                {!wishlistOnly && (
                  <div className="flex gap-2 overflow-x-auto" role="tablist" aria-label="Filter by category">
                    {['All', ...shop.categories].map(c => (
                      <button key={c} role="tab" aria-selected={cat === c} onClick={() => pickCat(c)} className={`shrink-0 h-9 px-4 rounded-full text-sm font-medium border ${cat === c ? 'bg-accent text-on-accent border-transparent' : 'border-line hover:bg-soft'}`}>{c}</button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="mt-4 flex flex-col sm:flex-row gap-3">
              <label className="relative flex-1">
                <span className="sr-only">Search products</span>
                <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                <input value={q} onChange={e => setQ(e.target.value)} placeholder={`Search ${shop.name}…`} className="field h-11 pl-10 rounded-full" />
              </label>
              <label className="sm:w-56">
                <span className="sr-only">Sort</span>
                <select value={sort} onChange={e => setSort(e.target.value)} className="field h-11 rounded-full">
                  <option value="popular">Sort: Popular</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option>
                </select>
              </label>
            </div>
            <p className="mt-3 text-sm text-muted" aria-live="polite">{list.length} {list.length === 1 ? 'product' : 'products'}</p>
            {list.length ? (
              <div className={`mt-4 grid grid-cols-2 ${shop.extra === 'grocery' ? 'md:grid-cols-4 lg:grid-cols-5' : 'md:grid-cols-3 lg:grid-cols-4'} gap-3 sm:gap-4`}>
                {list.map(p => <ProductCard key={p.id} shop={shop} p={p} cart={cart} wish={wish} toggleWish={toggleWish} compare={compare} toggleCompare={toggleCompare} />)}
              </div>
            ) : (
              <div className="mt-4 rounded-3xl border border-dashed border-line p-10 text-center text-muted">
                {wishlistOnly ? <>Your wishlist is empty. Tap the <Heart className="inline w-4 h-4" /> on any product.</> : 'No products match.'}
                <div><a href={`#/${shop.slug}`} onClick={() => { setQ(''); pickCat('All'); }} className="underline underline-offset-2 text-fg mt-2 inline-block">See all products</a></div>
              </div>
            )}
          </section>

          {shop.extra === 'furniture' && <VisitBooking shop={shop} />}

          {/* reviews */}
          <section className="wrap pt-20">
            <h2 className="font-display text-3xl sm:text-4xl font-bold">Happy customers</h2>
            <div className="mt-6 grid md:grid-cols-3 gap-4">
              {shop.reviews.map(r => (
                <Reveal key={r.name}>
                  <figure className="h-full rounded-3xl bg-card border border-line p-6">
                    <div className="flex gap-0.5 text-amber-500" role="img" aria-label={`${r.stars} out of 5 stars`}>{Array.from({ length: 5 }, (_, k) => <Star key={k} className={`w-4 h-4 ${k < r.stars ? 'fill-current' : 'opacity-30'}`} />)}</div>
                    <blockquote className="mt-3">“{r.text}”</blockquote>
                    <figcaption className="mt-3 text-sm font-semibold">{r.name}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </section>

          {/* visit */}
          <section className="wrap pt-20">
            <div className="rounded-[32px] bg-soft p-6 sm:p-10 grid md:grid-cols-2 gap-6 items-center">
              <div>
                <div className="eyebrow">Visit the store</div>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold">{shop.store.area}, {shop.store.city}</h2>
                <div className="mt-4 space-y-2 text-[15px]">
                  <div className="flex gap-2"><Clock className="w-4 h-4 mt-1 text-accent" />{shop.store.hours}</div>
                  <div className="flex gap-2"><Phone className="w-4 h-4 mt-1 text-accent" />{shop.store.phone} <span className="text-muted">(sample)</span></div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 md:justify-end">
                <a href={`https://www.google.com/maps/search/${encodeURIComponent(`${shop.store.area}, ${shop.store.city}`)}`} target="_blank" rel="noreferrer" className="btn-accent h-12 px-6"><MapPin className="w-4 h-4" /> Get directions</a>
              </div>
            </div>
          </section>

          {/* compare bar + modal */}
          {toggleCompare && compare.length > 0 && (
            <div className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:right-6 sm:left-auto sm:w-[420px] z-40 rounded-2xl bg-fg text-bg shadow-2xl p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm min-w-0"><b>{compare.length}</b> of 3 selected<div className="text-xs opacity-70 truncate">{compare.map(id => shop.products.find(p => p.id === id)?.name).join(', ')}</div></div>
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => { setCompare([]); setCompareMsg(''); }} className="h-10 px-2 rounded-full text-sm opacity-80 hover:opacity-100">Clear</button>
                  <button onClick={() => setCompareOpen(true)} disabled={compare.length < 2} className="btn-accent h-10 px-4 disabled:opacity-50"><GitCompareArrows className="w-4 h-4" /> Compare</button>
                </div>
              </div>
              {compareMsg && <p className="mt-2 text-xs text-amber-300" role="alert">{compareMsg}</p>}
              {compare.length < 2 && <p className="mt-2 text-xs opacity-70">Pick one more phone to compare.</p>}
            </div>
          )}
          <CompareModal shop={shop} ids={compare} open={compareOpen} onClose={() => setCompareOpen(false)} />
        </main>
      )}
    </Frame>
  );
}

/* ================================================================ compare (mobile shop) */

function CompareModal({ shop, ids, open, onClose }: { shop: Shop; ids: string[]; open: boolean; onClose: () => void }) {
  const items = ids.map(id => shop.products.find(p => p.id === id)!).filter(Boolean);
  const rows = items[0]?.specs ? Object.keys(items[0].specs) : [];
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] bg-black/50 grid place-items-center p-3 sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div role="dialog" aria-modal="true" aria-label="Compare phones" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} onClick={e => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-auto rounded-3xl bg-card">
            <div className="sticky top-0 bg-card border-b border-line px-5 h-14 flex items-center justify-between z-10">
              <div className="font-display text-xl font-bold">Compare phones</div>
              <button onClick={onClose} aria-label="Close" className="w-10 h-10 rounded-full hover:bg-soft grid place-items-center"><X className="w-5 h-5" /></button>
            </div>
            <table className="w-full text-sm min-w-[560px]">
              <thead>
                <tr>
                  <th className="w-32 sm:w-40" />
                  {items.map(p => (
                    <th key={p.id} className="p-3 text-left align-top font-normal">
                      <ProductImage p={p} className="aspect-square rounded-2xl" />
                      <a href={`#/${shop.slug}/p/${p.id}`} onClick={onClose} className="mt-2 block font-semibold hover:text-accent">{p.name}</a>
                      <div className="mt-1"><Price price={lowestPrice(p)} mrp={p.mrp} /></div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[...rows, 'Storage', 'Rating'].map(r => (
                  <tr key={r} className="border-t border-line">
                    <th scope="row" className="p-3 text-left text-muted font-medium align-top">{r}</th>
                    {items.map(p => (
                      <td key={p.id} className="p-3 align-top">
                        {r === 'Storage' ? p.variants?.map(v => v.label).join(' / ') : r === 'Rating' ? `${p.rating.toFixed(1)} ★ (${p.reviews})` : p.specs?.[r]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ================================================================ furniture: showroom visit + will it fit */

function VisitBooking({ shop }: { shop: Shop }) {
  const tomorrow = useMemo(() => { const d = new Date(); d.setDate(d.getDate() + 1); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }, []);
  const [f, setF] = useState({ name: '', phone: '', date: tomorrow, time: '11:00 am', interest: shop.categories[0] });
  const [error, setError] = useState('');
  const [done, setDone] = useStored<string>(`visit:${shop.slug}`, '');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (f.name.trim().length < 2) return setError('Please enter your name.');
    if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, '').slice(-10))) return setError('Please enter a 10-digit mobile number.');
    if (!f.date || f.date < tomorrow) return setError('Please pick tomorrow or a later date.');
    setError('');
    setDone(`${f.name.trim()} · ${new Date(f.date + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}, ${f.time} · ${f.interest}`);
  };
  return (
    <section id="visit" className="wrap pt-20 scroll-mt-28">
      <div className="rounded-[32px] bg-accent text-on-accent p-6 sm:p-10 grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <StoreIcon className="w-8 h-8" />
          <h2 className="mt-3 font-display text-4xl font-bold leading-tight">Book a showroom visit</h2>
          <p className="mt-3 opacity-85 text-lg">Sit on the sofas, feel the fabrics and see the wood finish. Book a time and a designer will have your favourites ready.</p>
        </div>
        {done ? (
          <div className="rounded-2xl bg-white text-[#2A211A] p-6" role="status">
            <div className="font-semibold text-lg flex items-center gap-2"><CalendarCheck className="w-5 h-5 text-[#7C4A2D]" /> Visit booked</div>
            <p className="mt-1 text-sm text-[#6B5E52]">{done}</p>
            <p className="mt-2 text-xs text-[#6B5E52]">Prototype: saved only in this browser.</p>
            <button onClick={() => setDone('')} className="mt-3 text-sm underline underline-offset-2 text-[#6B5E52]">Book another visit</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="rounded-2xl bg-white text-[#2A211A] p-5 grid sm:grid-cols-2 gap-3">
            <input aria-label="Your name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} placeholder="Your name" className="h-12 rounded-xl border border-[#E7DDD2] px-4 outline-none focus:border-[#7C4A2D]" />
            <input aria-label="Mobile number" inputMode="tel" value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} placeholder="Mobile number" className="h-12 rounded-xl border border-[#E7DDD2] px-4 outline-none focus:border-[#7C4A2D]" />
            <input aria-label="Visit date" type="date" min={tomorrow} value={f.date} onChange={e => setF({ ...f, date: e.target.value })} className="h-12 rounded-xl border border-[#E7DDD2] px-4 outline-none focus:border-[#7C4A2D] bg-white" />
            <select aria-label="Visit time" value={f.time} onChange={e => setF({ ...f, time: e.target.value })} className="h-12 rounded-xl border border-[#E7DDD2] px-3 bg-white">
              {['11:00 am', '12:30 pm', '3:00 pm', '5:00 pm', '7:00 pm'].map(t => <option key={t}>{t}</option>)}
            </select>
            <select aria-label="Interested in" value={f.interest} onChange={e => setF({ ...f, interest: e.target.value })} className="sm:col-span-2 h-12 rounded-xl border border-[#E7DDD2] px-3 bg-white">
              {shop.categories.map(c => <option key={c}>{c}</option>)}
            </select>
            {error && <p className="sm:col-span-2 text-sm text-red-700" role="alert">{error}</p>}
            <button className="sm:col-span-2 btn h-12 bg-[#7C4A2D] text-white hover:opacity-90"><CalendarCheck className="w-4 h-4" /> Book my visit</button>
          </form>
        )}
      </div>
    </section>
  );
}

function FitChecker({ p }: { p: Product }) {
  const d = p.dims!;
  const [space, setSpace] = useState({ w: '', d: '' });
  const W = Number(space.w), D = Number(space.d);
  const ready = W > 0 && D > 0;
  const fits = ready && W >= d.w && D >= d.d;
  const tight = fits && (W - d.w < 30 || D - d.d < 30);
  return (
    <div className="rounded-2xl border border-line bg-card p-5">
      <div className="font-semibold flex items-center gap-2"><Ruler className="w-4 h-4 text-accent" /> Will it fit?</div>
      <p className="text-sm text-muted mt-1">Measure the floor space you have, in centimetres.</p>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <label className="text-sm">Space width (cm)<input inputMode="numeric" value={space.w} onChange={e => setSpace({ ...space, w: e.target.value.replace(/\D/g, '') })} placeholder={`e.g. ${d.w + 40}`} className="field h-11 mt-1" /></label>
        <label className="text-sm">Space depth (cm)<input inputMode="numeric" value={space.d} onChange={e => setSpace({ ...space, d: e.target.value.replace(/\D/g, '') })} placeholder={`e.g. ${d.d + 60}`} className="field h-11 mt-1" /></label>
      </div>
      <div className="mt-3 text-sm" aria-live="polite">
        {!ready ? <span className="text-muted">This piece needs {d.w} × {d.d} cm of floor space.</span>
          : !fits ? <span className="text-red-600 font-semibold">Too big: it needs {d.w} × {d.d} cm. You are short by {[W < d.w ? `${d.w - W} cm in width` : '', D < d.d ? `${d.d - D} cm in depth` : ''].filter(Boolean).join(' and ')}.</span>
            : tight ? <span className="text-amber-700 font-semibold">It fits, but it is tight. Leave about 30 cm around furniture to walk past.</span>
              : <span className="text-green-700 font-semibold">It fits, with {W - d.w} cm spare in width and {D - d.d} cm in depth.</span>}
      </div>
    </div>
  );
}

function Emi({ price }: { price: number }) {
  const [m, setM] = useState(6);
  return (
    <div className="rounded-2xl border border-line bg-card p-5">
      <div className="font-semibold">EMI options</div>
      <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="EMI months">
        {[3, 6, 9, 12].map(x => <button key={x} role="radio" aria-checked={m === x} onClick={() => setM(x)} className={`h-10 px-4 rounded-full border text-sm font-semibold ${m === x ? 'bg-accent text-on-accent border-transparent' : 'border-line hover:bg-soft'}`}>{x} months</button>)}
      </div>
      <div className="mt-3 text-sm" aria-live="polite"><b className="text-xl tabular-nums">{inr(Math.ceil(price / m))}</b> / month for {m} months{m <= 6 ? <span className="text-green-700 font-semibold"> · no-cost EMI</span> : <span className="text-muted"> · bank interest may apply</span>}</div>
      <p className="mt-1 text-xs text-muted">On major credit cards. Example only.</p>
    </div>
  );
}

/* ================================================================ product page */

export function ProductPage({ shop, p }: { shop: Shop; p: Product }) {
  useTheme(shop.theme);
  const cart = useCart(shop);
  const [wish, setWish] = useStored<string[]>(`wish:${shop.slug}`, []);
  const [v, setV] = useState(0);
  const [size, setSize] = useState(p.sizes?.length === 1 ? p.sizes[0] : '');
  const [color, setColor] = useState(p.colors?.[0]?.name ?? '');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState('');
  const [guide, setGuide] = useState(false);
  useEffect(() => { document.title = `${p.name} · ${shop.name}`; }, [shop, p]);

  const variant = p.variants?.[v];
  const price = variant?.price ?? p.price;
  const mrp = variant ? variant.mrp : p.mrp;
  const option = [variant?.label, p.sizes && p.sizes.length > 1 ? size && `Size ${size}` : '', p.colors && p.colors.length > 1 ? color : ''].filter(Boolean).join(', ');
  const related = shop.products.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);
  const loved = wish.includes(p.id);

  const add = () => {
    if (p.sizes && p.sizes.length > 1 && !size) { setError('Please choose a size.'); return; }
    setError('');
    cart.add({ id: p.id, name: p.name, option, price }, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  return (
    <Frame shop={shop} cart={cart} wish={shop.extra === 'variants' ? wish : undefined}>
      {openCart => (
        <main className="wrap pt-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-muted">
            <a href={`#/${shop.slug}`} className="hover:text-fg inline-flex items-center gap-1"><ArrowLeft className="w-4 h-4" /> {shop.name}</a>
            <ChevronRight className="w-3.5 h-3.5" />
            <a href={`#/${shop.slug}/c/${encodeURIComponent(p.category)}`} className="hover:text-fg">{p.category}</a>
          </nav>

          <div className="mt-6 grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            <div className="lg:sticky lg:top-24">
              <ProductImage p={p} w={1000} eager className={`rounded-[28px] border border-line ${shop.extra === 'variants' ? 'aspect-[4/5]' : 'aspect-square'}`} />
              {p.photo && <p className="mt-2 text-xs text-muted">Photo: <a href={creditUrl(p.photo.by)} target="_blank" rel="noreferrer" className="underline underline-offset-2">@{p.photo.by}</a> on Unsplash</p>}
            </div>

            <div>
              {p.tag && <span className="inline-flex rounded-full bg-accent text-on-accent px-3 py-1 text-xs font-bold">{p.tag}</span>}
              <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold leading-tight">{p.name}</h1>
              <div className="mt-2"><Stars rating={p.rating} reviews={p.reviews} /></div>
              <div className="mt-4"><Price price={price} mrp={mrp} big /></div>
              <p className="text-xs text-muted mt-1">Inclusive of all taxes</p>
              <p className="mt-4 text-lg text-muted">{p.desc}</p>

              {p.variants && p.variants.length > 1 && (
                <div className="mt-6">
                  <div className="font-semibold mb-2">{shop.extra === 'compare' ? 'Storage' : 'Pack size'}</div>
                  <div className="flex flex-wrap gap-2">
                    {p.variants.map((x, i) => <button key={x.label} onClick={() => setV(i)} aria-pressed={v === i} className={`h-11 px-4 rounded-xl border text-sm font-semibold ${v === i ? 'border-accent text-accent ring-1 ring-accent bg-card' : 'border-line hover:bg-soft'}`}>{x.label} · {inr(x.price)}</button>)}
                  </div>
                </div>
              )}
              {p.colors && p.colors.length > 0 && (
                <div className="mt-6">
                  <div className="font-semibold mb-2">Colour: <span className="font-normal text-muted">{color}</span></div>
                  <div className="flex flex-wrap gap-3">
                    {p.colors.map(c => <button key={c.name} onClick={() => setColor(c.name)} aria-label={c.name} aria-pressed={color === c.name} className={`w-10 h-10 rounded-full border-2 grid place-items-center ${color === c.name ? 'border-accent' : 'border-line'}`}><span className="w-7 h-7 rounded-full border border-black/10" style={{ background: c.hex }} /></button>)}
                  </div>
                </div>
              )}
              {p.sizes && p.sizes.length > 1 && (
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-2"><span className="font-semibold">Size</span><button onClick={() => setGuide(true)} className="text-sm text-accent underline underline-offset-2 inline-flex items-center gap-1"><Ruler className="w-3.5 h-3.5" /> Size guide</button></div>
                  <div className="flex flex-wrap gap-2">
                    {p.sizes.map(s => <button key={s} onClick={() => { setSize(s); setError(''); }} aria-pressed={size === s} className={`w-14 h-11 rounded-xl border text-sm font-semibold ${size === s ? 'bg-accent text-on-accent border-transparent' : 'border-line hover:bg-soft'}`}>{s}</button>)}
                  </div>
                </div>
              )}
              {p.sizes?.length === 1 && <p className="mt-6 text-sm"><b>Size:</b> {p.sizes[0]}</p>}

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-full border border-line h-12">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity" className="w-11 h-full grid place-items-center text-lg">−</button>
                  <span className="w-8 text-center font-bold tabular-nums" aria-live="polite">{qty}</span>
                  <button onClick={() => setQty(Math.min(10, qty + 1))} aria-label="Increase quantity" className="w-11 h-full grid place-items-center text-lg">+</button>
                </div>
                <button onClick={add} className="btn-accent h-12 px-6 flex-1 sm:flex-none">{added ? <><Check className="w-4 h-4" /> Added to cart</> : <><ShoppingBag className="w-4 h-4" /> Add to cart</>}</button>
                {shop.extra === 'variants' && (
                  <button onClick={() => setWish(loved ? wish.filter(x => x !== p.id) : [...wish, p.id])} aria-pressed={loved} className="w-12 h-12 rounded-full border border-line grid place-items-center" aria-label={loved ? 'Remove from wishlist' : 'Add to wishlist'}><Heart className={`w-5 h-5 ${loved ? 'fill-accent text-accent' : ''}`} /></button>
                )}
              </div>
              {error && <p className="mt-2 text-sm text-red-600" role="alert">{error}</p>}
              {added && <button onClick={openCart} className="mt-3 text-sm font-semibold text-accent underline underline-offset-2">View cart & checkout →</button>}
              <a href={askUrl(shop, p, option)} target="_blank" rel="noreferrer" className="mt-4 btn h-11 bg-[#25D366] text-[#062b14] w-full sm:w-auto"><MessageCircle className="w-4 h-4" /> Ask about this on WhatsApp</a>

              <div className="mt-8 space-y-4">
                {shop.extra === 'compare' && p.price >= 10000 && <Emi price={price} />}
                {p.dims && <FitChecker key={p.id} p={p} />}
                {p.specs && (
                  <div className="rounded-2xl border border-line bg-card overflow-hidden">
                    <div className="px-5 py-3 font-semibold border-b border-line">Specifications</div>
                    <dl className="divide-y divide-line text-sm">{Object.entries(p.specs).map(([k, val]) => <div key={k} className="px-5 py-2.5 grid grid-cols-[130px_1fr] gap-3"><dt className="text-muted">{k}</dt><dd>{val}</dd></div>)}</dl>
                  </div>
                )}
                <div className="rounded-2xl border border-line bg-card p-5">
                  <div className="font-semibold">Details</div>
                  <ul className="mt-2 space-y-1.5 text-sm">
                    {p.dims && <li className="flex gap-2"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0" />Size: {p.dims.w} W × {p.dims.d} D × {p.dims.h} H cm</li>}
                    {p.details.map(d => <li key={d} className="flex gap-2"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0" />{d}</li>)}
                  </ul>
                </div>
                <p className="text-sm text-muted">{shop.perks.slice(0, 2).map(x => `${x.t}: ${x.d.toLowerCase()}`).join(' · ')}</p>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <section className="mt-20">
              <h2 className="font-display text-3xl font-bold">You may also like</h2>
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                {related.map(x => <ProductCard key={x.id} shop={shop} p={x} cart={cart} />)}
              </div>
            </section>
          )}

          <AnimatePresence>
            {guide && (
              <motion.div className="fixed inset-0 z-[70] bg-black/50 grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setGuide(false)}>
                <motion.div role="dialog" aria-modal="true" aria-label="Size guide" initial={{ y: 20 }} animate={{ y: 0 }} onClick={e => e.stopPropagation()} className="w-full max-w-md rounded-3xl bg-card p-6">
                  <div className="flex items-center justify-between"><div className="font-display text-2xl font-bold">Size guide</div><button onClick={() => setGuide(false)} aria-label="Close" className="w-9 h-9 rounded-full hover:bg-soft grid place-items-center"><X className="w-5 h-5" /></button></div>
                  <p className="text-sm text-muted mt-1">Body measurements in inches.</p>
                  <table className="mt-4 w-full text-sm text-center">
                    <thead><tr className="bg-soft">{['Size', 'Bust', 'Waist', 'Hip'].map(h => <th key={h} className="py-2">{h}</th>)}</tr></thead>
                    <tbody>{[['XS', 32, 26, 35], ['S', 34, 28, 37], ['M', 36, 30, 39], ['L', 38, 32, 41], ['XL', 40, 34, 43], ['XXL', 42, 36, 45]].map(r => <tr key={r[0]} className="border-t border-line">{r.map((c, i) => <td key={i} className={`py-2 ${i === 0 ? 'font-semibold' : ''}`}>{c}</td>)}</tr>)}</tbody>
                  </table>
                  <p className="mt-3 text-xs text-muted">Between sizes? Choose the larger one, or ask us on WhatsApp.</p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      )}
    </Frame>
  );
}
