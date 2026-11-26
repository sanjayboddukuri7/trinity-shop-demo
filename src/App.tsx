import { getShop } from './shops';
import { useRoute } from './shared';
import { Home } from './Home';
import { ProductPage, StorePage } from './Store';

export default function App() {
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
