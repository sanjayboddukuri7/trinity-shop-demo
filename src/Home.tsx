import { useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, Clock, Filter, Heart, MapPin, MessageCircle, Search, ShoppingBag, Smartphone, Star, Store, Tag, X,
} from 'lucide-react';
import { SHOPS, inr, type Shop, type Theme } from './shops';
import { ProductImage } from './ProductImage';
import { Reveal, START_PROJECT_URL, TrinityCredit, scrollToId, trinityWhatsapp, useTheme } from './shared';

const TRINITY_THEME: Theme = {
  bg: '#120E0A', text: '#FFFFFF', muted: '#A69C8C', accent: '#E8A33D', accentText: '#1B1407', card: '#1C1712', line: '#2E281F', soft: '#241D16',
  display: '"Playfair Display", Georgia, serif', dark: true,
};

export function Home() {
  useTheme(TRINITY_THEME);
  useEffect(() => {
    document.title = 'Trinity Shop (Prototype) — shop and local store websites by Trinity Tech';
  }, []);

  return (
    <div>
      <div role="note" className="bg-gradient-to-r from-[#b8741a] via-[#e8a33d] to-[#f6d28a] text-[#1b1407] text-[12.5px]">
        <div className="wrap py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
          <span className="rounded-full bg-[#1b1407] text-gold-light px-2 py-0.5 text-[10.5px] font-bold tracking-[0.14em]">PROTOTYPE</span>
          <span>Sample shop websites by Trinity Tech. The shops, products and prices are made up.</span>
        </div>
      </div>
      <header className="wrap h-16 flex items-center justify-between gap-4">
        <a href="#/" className="flex items-center gap-2.5">
          <img src="/mark.png" alt="" className="w-10 h-8 object-contain drop-shadow-[0_0_10px_rgba(232,163,61,0.45)]" />
          <span className="leading-none">
            <span className="block font-brand font-bold tracking-[0.12em] text-[15px]">TRINITY SHOP <span className="font-sans tracking-normal text-gold text-[13px]">(Prototype)</span></span>
            <span className="block text-[11px] text-white/50 mt-1">by Trinity Tech</span>
          </span>
        </a>
        <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="btn-gold h-10 hidden sm:inline-flex">Get your shop online <ArrowUpRight className="w-4 h-4" /></a>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_85%_20%,rgba(232,163,61,0.16),transparent_70%)]" />
        <div className="wrap relative pt-10 sm:pt-16 pb-20 grid lg:grid-cols-[1.05fr_0.95fr] gap-14 items-center">
          <div>
            <span className="inline-flex rounded-full bg-white/10 text-gold-light px-3 py-1 text-xs font-semibold">What is a shop website?</span>
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="mt-5 font-serif text-[42px] sm:text-[60px] leading-[1.05] font-bold">
              Your shop stays open<br />
              <span className="bg-gradient-to-r from-[#e8a33d] to-[#f6d28a] bg-clip-text text-transparent">after the shutter closes.</span>
            </motion.h1>
            <p className="mt-6 text-lg text-white/70 max-w-xl">
              A shop website is <b className="text-white">your store's catalogue online</b>: products, prices, offers and location. Customers
              browse from home, add to cart and order. The order reaches you on WhatsApp, and they pay on delivery, by UPI or at the store.
            </p>
            <p className="mt-3 text-white/60 max-w-xl">Explore <b className="text-white">{SHOPS.length} sample shops</b>: a clothing boutique, a grocery store, a mobile shop and a furniture showroom.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => scrollToId('models')} className="btn-gold">See the {SHOPS.length} shops <ArrowDown className="w-4 h-4" /></button>
              <a href={trinityWhatsapp('the shop websites')} target="_blank" rel="noreferrer" className="btn bg-white/10 text-white hover:bg-white/15"><MessageCircle className="w-4 h-4" /> Ask Trinity Tech</a>
            </div>
          </div>
          <OrderCard />
        </div>
      </section>

      <section className="bg-[#F7F4EE] text-[#17140F] py-20 sm:py-24">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold">Stop answering "what's the price?" fifty times a day.</h2>
            <p className="mt-4 text-lg text-[#3B362E]">Posting photos on WhatsApp status works, until customers start asking the same questions. A website answers them for you.</p>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            <Reveal>
              <div className="h-full rounded-3xl bg-white border border-[#E7E0D3] p-7">
                <span className="w-11 h-11 rounded-2xl bg-[#F1ECE2] text-[#6F685C] grid place-items-center"><Smartphone className="w-5 h-5" /></span>
                <h3 className="mt-5 font-serif text-2xl font-bold">Only WhatsApp status & Instagram</h3>
                <ul className="mt-5 space-y-2.5 text-[15px]">
                  {['Photos disappear in 24 hours', 'Every customer asks price and size', 'No way to search or filter', 'Orders scattered across chats'].map(x => (
                    <li key={x} className="flex gap-2.5"><X className="w-4 h-4 mt-1 text-[#C0897E] shrink-0" />{x}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl bg-[#17140F] text-white p-7 shadow-[0_20px_60px_-15px_rgba(232,163,61,0.45)]">
                <span className="w-11 h-11 rounded-2xl bg-[#E8A33D] text-[#1b1407] grid place-items-center"><Store className="w-5 h-5" /></span>
                <h3 className="mt-5 font-serif text-2xl font-bold">Your shop website</h3>
                <ul className="mt-5 space-y-2.5 text-[15px]">
                  {['Every product with price, sizes and stock', 'Search, categories and filters', 'Cart that sends a neat order to WhatsApp', 'Store location, timings and offers', 'Found on Google by nearby customers'].map(x => (
                    <li key={x} className="flex gap-2.5"><Check className="w-4 h-4 mt-1 text-[#E8A33D] shrink-0" />{x}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="models" className="py-20 sm:py-28">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-12">
            <span className="inline-flex rounded-full bg-white/10 text-gold-light px-3 py-1 text-xs font-semibold">Shop models</span>
            <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold mt-4">Four shops, four ways to sell.</h2>
            <p className="mt-4 text-white/60 text-lg">Each shop has a full catalogue, product pages, cart and checkout, plus one special feature for its kind of products.</p>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-5">
            {SHOPS.map((s, i) => <ModelCard key={s.slug} shop={s} index={i} />)}
          </div>
          <Reveal className="mt-6">
            <a href={START_PROJECT_URL} target="_blank" rel="noreferrer"
              className="group flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl border-2 border-dashed border-white/20 p-6 hover:border-gold transition-colors">
              <div>
                <div className="font-serif text-xl font-bold">A different kind of shop?</div>
                <p className="text-sm text-white/60 mt-1">Jewellery, footwear, toys, pharmacy, stationery, hardware, gifts… we set up the catalogue that fits your products.</p>
              </div>
              <span className="text-sm font-semibold text-gold-light group-hover:underline inline-flex items-center gap-1">Start a project <ArrowUpRight className="w-4 h-4" /></span>
            </a>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F7F4EE] text-[#17140F] py-20">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="font-serif text-3xl sm:text-[40px] leading-tight font-bold">Every shop website includes</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              { icon: Tag, t: 'Product catalogue', d: 'Photos, prices, discounts and details.' },
              { icon: Filter, t: 'Categories & filters', d: 'Search, sort by price and top rated.' },
              { icon: ShoppingBag, t: 'Cart & checkout', d: 'Delivery or store pickup, UPI or cash.' },
              { icon: MessageCircle, t: 'Orders on WhatsApp', d: 'A neat order message, ready to confirm.' },
              { icon: Heart, t: 'Wishlist & compare', d: 'Customers shortlist before they buy.' },
              { icon: Star, t: 'Ratings & reviews', d: 'Trust from real customers.' },
              { icon: MapPin, t: 'Store location', d: 'Timings and directions on Google Maps.' },
              { icon: Search, t: 'Found on Google', d: '"Saree shop near me" searches.' },
            ].map(x => (
              <div key={x.t} className="rounded-3xl bg-white border border-[#E7E0D3] p-5">
                <x.icon className="w-5 h-5 text-[#B9771E]" />
                <h3 className="mt-3 font-semibold">{x.t}</h3>
                <p className="mt-1 text-sm text-[#3B362E]">{x.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-[#3B362E] max-w-2xl mx-auto">
            On a real shop website you add products, change prices and mark items out of stock yourself. Online payments by UPI and card can be added. In this prototype nothing is sent or charged.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="wrap">
          <Reveal>
            <div className="rounded-[36px] bg-gradient-to-br from-[#26211A] to-[#120E0A] border border-white/10 px-6 py-14 sm:p-16 text-center">
              <Store className="w-10 h-10 mx-auto text-gold" />
              <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold mt-5">Ready to take your shop online?</h2>
              <p className="mt-4 text-white/60 text-lg max-w-xl mx-auto">Share your product photos and price list. Trinity Tech builds the shop, and you start taking orders.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="btn-gold">Start a project <ArrowRight className="w-4 h-4" /></a>
                <a href={trinityWhatsapp('the shop websites')} target="_blank" rel="noreferrer" className="btn bg-[#25D366] text-[#062b14]"><MessageCircle className="w-4 h-4" /> WhatsApp us</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="wrap py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/50">
          <p><b className="text-white">Trinity Shop (Prototype)</b> is a prototype by Trinity Tech. Product photos from Unsplash.</p>
          <TrinityCredit />
        </div>
      </footer>
    </div>
  );
}

function ModelCard({ shop, index }: { shop: Shop; index: number }) {
  const t = shop.theme;
  const picks = shop.products.slice(0, 3);
  return (
    <Reveal delay={(index % 2) * 0.06} className="h-full">
      <a href={`#/${shop.slug}`} className="group h-full rounded-3xl overflow-hidden flex flex-col hover:-translate-y-1 transition-transform shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]" style={{ background: t.bg, color: t.text }}>
        <div className="p-6 pb-0">
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: t.accent }}>Model {index + 1} · {shop.kind}</div>
          <div className="mt-1 text-3xl font-bold" style={{ fontFamily: t.display }}>{shop.name}</div>
          <div className="text-sm" style={{ color: t.muted }}>{shop.tagline}</div>
        </div>
        <div className="grid grid-cols-3 gap-2 px-6 mt-5">
          {picks.map(p => (
            <div key={p.id} className="rounded-2xl overflow-hidden" style={{ border: `1px solid ${t.line}`, background: t.card }}>
              <ProductImage p={p} w={300} className="aspect-square" />
              <div className="p-2"><div className="text-[11px] font-semibold truncate">{p.name}</div><div className="text-[11px]" style={{ color: t.muted }}>{inr(p.variants?.[0]?.price ?? p.price)}</div></div>
            </div>
          ))}
        </div>
        <div className="p-6 flex-1 flex flex-col">
          <p className="text-sm" style={{ color: t.muted }}><b style={{ color: t.text }}>Special:</b> {shop.special}</p>
          <p className="mt-1.5 text-sm flex-1" style={{ color: t.muted }}><b style={{ color: t.text }}>For:</b> {shop.usedBy}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: t.accent }}>
            Open this shop <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </a>
    </Reveal>
  );
}

/** A cart turning into a WhatsApp order message. */
function OrderCard() {
  const lines = [['2 × Tomato (1 kg)', 80], ['1 × Sona masoori rice (5 kg)', 349], ['1 × Toor dal (1 kg)', 169]] as const;
  const total = lines.reduce((s, [, p]) => s + p, 0);
  return (
    <div className="relative mx-auto w-full max-w-md" aria-label="A customer's cart becoming an order message for the shop on WhatsApp">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="rounded-3xl bg-white text-[#17140F] p-5 shadow-[0_30px_80px_-20px_rgba(232,163,61,0.5)]">
        <div className="flex items-center justify-between text-sm font-semibold"><span className="flex items-center gap-2"><ShoppingBag className="w-4 h-4 text-[#B9771E]" /> Customer's cart</span><span className="text-xs text-[#6F685C] flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 10:42 pm</span></div>
        <ul className="mt-3 space-y-1.5 text-sm">{lines.map(([l, p]) => <li key={l} className="flex justify-between"><span>{l}</span><span className="tabular-nums">{inr(p)}</span></li>)}</ul>
        <div className="mt-3 pt-3 border-t border-[#E7E0D3] flex justify-between font-bold"><span>Total</span><span className="tabular-nums">{inr(total)}</span></div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 12, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.8 }}
        className="relative -mt-3 ml-8 sm:ml-14 rounded-2xl rounded-tr-sm bg-[#DCF8C6] text-[#111B21] p-4 text-sm shadow-xl">
        <div className="text-xs font-semibold text-[#075E54] mb-1">New order on your WhatsApp</div>
        <p className="leading-relaxed">Order FRE-7K2Q from Ramya · 3 items · <b>{inr(total)}</b> · UPI on delivery · Today, 7 – 9 pm</p>
        <div className="text-right text-[11px] text-[#667781] mt-1">10:42 pm ✓✓</div>
      </motion.div>
    </div>
  );
}
