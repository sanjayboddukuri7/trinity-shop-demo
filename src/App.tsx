import { PrototypeEnding, landOnModel, useRoute as useHashRoute, useSmoothScroll } from './trinity/kit';
import { SHOPS as LIST } from './shops';
import { getShop } from './shops';
import { useRoute } from './shared';
import { Home } from './Home';
import { ProductPage, StorePage } from './Store';

function Pages() {
  const [slug, view, id] = useRoute();
  const shop = slug ? getShop(slug) : undefined;
  if (!shop) return <Home />;
  if (view === 'p') {
    const p = shop.products.find(x => x.id === id);
    if (p) return <ProductPage key={`${slug}-${id}`} shop={shop} p={p} />;
  }
  if (view === 'wishlist' && shop.extra === 'variants') return <StorePage key={`${slug}-wish`} shop={shop} wishlistOnly />;
  const category = view === 'c' && id ? decodeURIComponent(id) : undefined;
  return <StorePage key={slug} shop={shop} category={category} />;
}

/** Every page ends with the other models of this prototype, then every other Trinity Tech prototype. */
landOnModel(LIST.map((m) => m.slug));

export default function App() {
  useSmoothScroll();
  const [slug] = useHashRoute();
  const cur = LIST.find((m) => m.slug === slug);
  return (
    <>
      <Pages />
      <PrototypeEnding proto="shop" current={cur?.slug} models={cur ? LIST.map((m) => ({ slug: m.slug, name: m.name, kind: m.kind, image: m.hero.photo ? `https://images.unsplash.com/photo-${m.hero.photo.id}?auto=format&fit=crop&w=600&q=75` : undefined })) : []} />
    </>
  );
}
