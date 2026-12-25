import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Menu, X, MessageCircle, ShoppingBag } from 'lucide-react';
import {
  KITCHEN_CONFIG,
  MENU_ITEMS,
  UI_COPY,
  buildWhatsAppUrl,
  type Language,
  type MenuItem,
} from './config/kitchen';
import { CartDrawer } from './components/CartDrawer';
import { PolicyModal, type PolicyType } from './components/PolicyModal';
import { Toast } from './components/Toast';
import { HomePage, type PageRoute } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { OffersPage } from './pages/OffersPage';
import { AboutPage } from './pages/AboutPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ContactPage } from './pages/ContactPage';
import { OrdersPage } from './pages/OrdersPage';
import {
  generateOrderId,
  type KitchenOrder,
  type OrderStatus,
} from './types/order';

const CART_STORAGE_KEY = 'divya_kitchen_cart_v1';
const ORDERS_STORAGE_KEY = 'divya_kitchen_orders_v1';

const ROUTE_TITLES: Record<PageRoute, string> = {
  home: `${KITCHEN_CONFIG.name} – Fresh Cloud Kitchen in ${KITCHEN_CONFIG.city}`,
  menu: `Menu – ${KITCHEN_CONFIG.name}`,
  offers: `Offers & Combos – ${KITCHEN_CONFIG.name}`,
  orders: `Orders & Tracking – ${KITCHEN_CONFIG.name}`,
  about: `About Us & Hygiene – ${KITCHEN_CONFIG.name}`,
  reviews: `Customer Reviews – ${KITCHEN_CONFIG.name}`,
  contact: `Contact & Delivery Info – ${KITCHEN_CONFIG.name}`,
};

function parseRouteFromHash(hash: string): PageRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  switch (cleaned) {
    case 'menu':
    case 'offers':
    case 'orders':
    case 'about':
    case 'reviews':
    case 'contact':
      return cleaned;
    default:
      return 'home';
  }
}

function loadInitialOrders(): KitchenOrder[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as KitchenOrder[]) : [];
  } catch {
    return [];
  }
}

function loadInitialCart(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const clean: Record<string, number> = {};
    for (const [key, val] of Object.entries(parsed)) {
      if (typeof val === 'number' && Number.isInteger(val) && val > 0) {
        clean[key] = val;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export default function App() {
  const [page, setPage] = useState<PageRoute>(() =>
    parseRouteFromHash(window.location.hash)
  );
  const [lang, setLang] = useState<Language>('en');
  const [cart, setCart] = useState<Record<string, number>>(() => loadInitialCart());
  const [orders, setOrders] = useState<KitchenOrder[]>(() => loadInitialOrders());
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyType>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setPage(parseRouteFromHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[page];
  }, [page]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const navigate = useCallback((nextPage: PageRoute) => {
    setPage(nextPage);
    setMobileMenuOpen(false);
    const nextHash = nextPage === 'home' ? '#/' : `#/${nextPage}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2800);
  };

  const handleAddItem = (item: MenuItem) => {
    setCart((prev) => ({ ...prev, [item.id]: (prev[item.id] ?? 0) + 1 }));
    showToast(
      lang === 'en'
        ? `Added ${item.name.en} to order`
        : `${item.name.hi} कार्ट में जोड़ा गया`
    );
  };

  const handleIncrement = (itemId: string) => {
    setCart((prev) => ({ ...prev, [itemId]: (prev[itemId] ?? 0) + 1 }));
  };

  const handleDecrement = (itemId: string) => {
    setCart((prev) => {
      const nextQty = (prev[itemId] ?? 0) - 1;
      if (nextQty <= 0) {
        const { [itemId]: _removed, ...rest } = prev;
        return rest;
      }
      return { ...prev, [itemId]: nextQty };
    });
  };

  const handleRemove = (itemId: string) => {
    setCart((prev) => {
      const { [itemId]: _removed, ...rest } = prev;
      return rest;
    });
  };

  const handleClearCart = () => {
    setCart({});
  };

  const handleOrderPlaced = (order: KitchenOrder) => {
    setOrders((prev) => [order, ...prev]);
    setCart({});
    setCartOpen(false);
    navigate('orders');
  };

  const handleUpdateOrderStatus = (orderId: string, nextStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: nextStatus } : order
      )
    );
    showToast(
      lang === 'en'
        ? `Order #${orderId} updated`
        : `ऑर्डर #${orderId} का स्टेटस अपडेट हुआ`
    );
  };

  const handleDeleteOrder = (orderId: string) => {
    setOrders((prev) => prev.filter((order) => order.id !== orderId));
    showToast(
      lang === 'en' ? `Order #${orderId} removed` : `ऑर्डर #${orderId} हटाया गया`
    );
  };

  const handleReorder = (order: KitchenOrder) => {
    const nextCart: Record<string, number> = {};
    for (const line of order.items) {
      if (MENU_ITEMS.some((m) => m.id === line.id)) {
        nextCart[line.id] = line.qty;
      }
    }
    setCart((prev) => ({ ...prev, ...nextCart }));
    setCartOpen(true);
    showToast(
      lang === 'en'
        ? 'Items added back to cart'
        : 'डिशेज़ दोबारा कार्ट में जोड़ दी गईं'
    );
  };

  const handleCreateSampleOrder = () => {
    const sampleItems = [MENU_ITEMS[0], MENU_ITEMS[3]].filter(Boolean);
    const items = sampleItems.map((m, idx) => ({
      id: m.id,
      name: m.name,
      price: m.price,
      qty: idx === 0 ? 1 : 2,
      isVeg: m.isVeg,
    }));
    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const demoOrder: KitchenOrder = {
      id: generateOrderId(),
      createdAt: new Date().toISOString(),
      status: 'confirmed',
      items,
      subtotal,
      customerName: '[Sample Customer]',
      deliveryAddress: '[Sample Address, Landmark]',
      notes: 'Medium spice',
      paymentMethod: 'COD',
      isSample: true,
    };
    setOrders((prev) => [demoOrder, ...prev]);
    showToast(
      lang === 'en'
        ? `Demo order #${demoOrder.id} created — try changing its status!`
        : `डेमो ऑर्डर #${demoOrder.id} बन गया — अब स्टेटस बदलकर देखें!`
    );
  };

  const cartEntries = useMemo(() => {
    return MENU_ITEMS.filter((item) => (cart[item.id] ?? 0) > 0).map((item) => ({
      item,
      qty: cart[item.id],
    }));
  }, [cart]);

  const totalItems = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.qty, 0),
    [cartEntries]
  );

  const openWhatsAppMessage = async (message: string, fallbackNotice?: string) => {
    const url = buildWhatsAppUrl(KITCHEN_CONFIG.whatsappNumber, message);
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      // Fallback notification still guides the user
    }
    showToast(
      fallbackNotice ??
        (lang === 'en'
          ? 'WhatsApp number placeholder active — message copied!'
          : 'WhatsApp नंबर प्लेसहोल्डर है — मैसेज कॉपी हो गया!')
    );
  };

  const openExternalOrNotify = (url: string, label: string) => {
    if (url && /^https?:\/\//i.test(url)) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    showToast(
      lang === 'en'
        ? `Add your ${label} link in src/config/kitchen.ts`
        : `src/config/kitchen.ts में अपना ${label} लिंक जोड़ें`
    );
  };

  const copyContactValue = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(lang === 'en' ? `${label} copied` : `${label} कॉपी हो गया`);
    } catch {
      showToast(value);
    }
  };

  const handlePrimaryOrderAction = () => {
    if (totalItems > 0) {
      setCartOpen(true);
      return;
    }
    openWhatsAppMessage(
      `Hello ${KITCHEN_CONFIG.name}! Please share today's menu and delivery availability in ${KITCHEN_CONFIG.deliveryArea}.`
    );
  };

  // Strict 5-link desktop nav (brand wordmark navigates to Home; Reviews is in mobile nav & footer)
  const navItems: { route: PageRoute; label: string }[] = [
    { route: 'menu', label: UI_COPY.nav.menu[lang] },
    { route: 'offers', label: UI_COPY.nav.offers[lang] },
    { route: 'orders', label: UI_COPY.nav.orders[lang] },
    { route: 'about', label: UI_COPY.nav.about[lang] },
    { route: 'contact', label: UI_COPY.nav.contact[lang] },
  ];

  // Mobile nav & footer include all 7 pages explicitly
  const mobileNavItems: { route: PageRoute; label: string }[] = [
    { route: 'home', label: UI_COPY.nav.home[lang] },
    { route: 'menu', label: UI_COPY.nav.menu[lang] },
    { route: 'offers', label: UI_COPY.nav.offers[lang] },
    { route: 'orders', label: UI_COPY.nav.orders[lang] },
    { route: 'about', label: UI_COPY.nav.about[lang] },
    { route: 'reviews', label: UI_COPY.nav.reviews[lang] },
    { route: 'contact', label: UI_COPY.nav.contact[lang] },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF7F2] text-[#1C1612]">
      {/* Shared 3-Zone Header */}
      <header className="sticky top-0 z-40 border-b border-[#E5DACB] bg-[#FBF7F2]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 md:h-16">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              navigate('home');
            }}
            className="font-display text-lg font-bold tracking-tight text-[#1C1612] whitespace-nowrap shrink-0 md:text-xl"
          >
            {KITCHEN_CONFIG.name}
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 text-sm font-medium md:flex"
          >
            {navItems.map((item) => {
              const isActive = page === item.route;
              return (
                <a
                  key={item.route}
                  href={`#/${item.route}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.route);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'font-semibold text-[#C2410C] underline decoration-2 underline-offset-8'
                      : 'text-[#5C4F45] hover:text-[#1C1612] hover:underline hover:underline-offset-4'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#C2410C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#9A3412] whitespace-nowrap shrink-0 md:text-sm"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{UI_COPY.nav.orderNow[lang]}</span>
              {totalItems > 0 && (
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-white/20 px-1.5 text-[11px] font-bold tabular-nums">
                  {totalItems}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-[#1C1612] transition-colors hover:bg-[#F3ECE3] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile slide-down nav (all 6 pages) */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile"
            className="border-t border-[#E5DACB] bg-[#FBF7F2] px-4 py-2 md:hidden"
          >
            <div className="flex flex-col">
              {mobileNavItems.map((item) => {
                const isActive = page === item.route;
                return (
                  <a
                    key={item.route}
                    href={item.route === 'home' ? '#/' : `#/${item.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.route);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center border-b border-[#E5DACB]/60 text-sm last:border-b-0 ${
                      isActive ? 'font-semibold text-[#C2410C]' : 'font-medium text-[#1C1612]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Active Page Content */}
      <main className="flex-1">
        {page === 'home' && (
          <HomePage
            lang={lang}
            onChangeLang={setLang}
            cart={cart}
            onAdd={handleAddItem}
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
            onNavigate={navigate}
            onOrderWhatsApp={handlePrimaryOrderAction}
            onSendWhatsAppMessage={openWhatsAppMessage}
            onOpenExternal={openExternalOrNotify}
          />
        )}
        {page === 'menu' && (
          <MenuPage
            lang={lang}
            cart={cart}
            onAdd={handleAddItem}
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
            onOpenExternal={openExternalOrNotify}
          />
        )}
        {page === 'offers' && (
          <OffersPage
            lang={lang}
            cart={cart}
            onAdd={handleAddItem}
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
            onSendWhatsAppMessage={openWhatsAppMessage}
            onNavigate={navigate}
          />
        )}
        {page === 'orders' && (
          <OrdersPage
            lang={lang}
            orders={orders}
            onUpdateStatus={handleUpdateOrderStatus}
            onDeleteOrder={handleDeleteOrder}
            onReorder={handleReorder}
            onCreateSampleOrder={handleCreateSampleOrder}
            onBrowseMenu={() => navigate('menu')}
            onSendWhatsAppMessage={openWhatsAppMessage}
          />
        )}
        {page === 'about' && (
          <AboutPage
            lang={lang}
            onNavigate={navigate}
            onSendWhatsAppMessage={openWhatsAppMessage}
          />
        )}
        {page === 'reviews' && (
          <ReviewsPage lang={lang} onSendWhatsAppMessage={openWhatsAppMessage} />
        )}
        {page === 'contact' && (
          <ContactPage
            lang={lang}
            onSendWhatsAppMessage={openWhatsAppMessage}
            onOpenExternal={openExternalOrNotify}
            onCopy={copyContactValue}
          />
        )}
      </main>

      {/* Shared Footer with all 6 page links */}
      <footer className="border-t border-[#E5DACB] bg-[#1C1612] text-[#FBF7F2]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid gap-8 md:grid-cols-3 md:gap-12">
            <div>
              <p className="font-display text-2xl font-semibold text-white">
                {KITCHEN_CONFIG.name}
              </p>
              <p className="mt-2 text-sm text-[#D8CAB8]">
                {KITCHEN_CONFIG.tagline[lang]}
              </p>
              <p className="mt-4 text-xs text-[#B8A99A]">
                {UI_COPY.footer.fssaiLabel[lang]}: {KITCHEN_CONFIG.fssaiNumber}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#D8CAB8]">
                {lang === 'en' ? 'Pages' : 'पेज'}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                {mobileNavItems.map((item) => (
                  <a
                    key={item.route}
                    href={item.route === 'home' ? '#/' : `#/${item.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.route);
                    }}
                    className={`transition-colors hover:text-[#FDBA74] hover:underline hover:underline-offset-4 ${
                      page === item.route ? 'text-[#FDBA74] font-medium' : 'text-[#FBF7F2]'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-start md:items-end">
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <button
                  type="button"
                  onClick={() =>
                    openExternalOrNotify(KITCHEN_CONFIG.social.instagram, 'Instagram')
                  }
                  className="text-[#FBF7F2] transition-colors hover:text-[#FDBA74] hover:underline hover:underline-offset-4"
                >
                  Instagram
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openExternalOrNotify(KITCHEN_CONFIG.social.facebook, 'Facebook')
                  }
                  className="text-[#FBF7F2] transition-colors hover:text-[#FDBA74] hover:underline hover:underline-offset-4"
                >
                  Facebook
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openExternalOrNotify(KITCHEN_CONFIG.social.youtube, 'YouTube')
                  }
                  className="text-[#FBF7F2] transition-colors hover:text-[#FDBA74] hover:underline hover:underline-offset-4"
                >
                  YouTube
                </button>
              </div>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#D8CAB8]">
                <button
                  type="button"
                  onClick={() => setActivePolicy('privacy')}
                  className="hover:text-white hover:underline hover:underline-offset-4"
                >
                  {UI_COPY.footer.privacy[lang]}
                </button>
                <button
                  type="button"
                  onClick={() => setActivePolicy('refund')}
                  className="hover:text-white hover:underline hover:underline-offset-4"
                >
                  {UI_COPY.footer.refund[lang]}
                </button>
              </div>
              <p className="mt-4 text-xs text-[#B8A99A]">
                © 2026 {KITCHEN_CONFIG.name}. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <button
        type="button"
        onClick={() => {
          if (totalItems > 0) {
            setCartOpen(true);
          } else {
            openWhatsAppMessage(
              `Hello ${KITCHEN_CONFIG.name}! I would like to place an order.`
            );
          }
        }}
        aria-label={
          totalItems > 0
            ? `Open cart with ${totalItems} items to order on WhatsApp`
            : 'Chat on WhatsApp'
        }
        className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#15803D] text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#166534] active:scale-95 md:bottom-6 md:right-6 md:h-13 md:w-13"
      >
        <MessageCircle className="h-6 w-6" />
        {totalItems > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#C2410C] px-1 text-[11px] font-bold text-white tabular-nums">
            {totalItems}
          </span>
        )}
      </button>

      {/* Cart Drawer */}
      <CartDrawer
        open={cartOpen}
        lang={lang}
        entries={cartEntries}
        onClose={() => setCartOpen(false)}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onRemove={handleRemove}
        onClear={handleClearCart}
        onNotify={showToast}
        onBrowseMenu={() => navigate('menu')}
        onOrderPlaced={handleOrderPlaced}
      />

      {/* Policy Modal */}
      <PolicyModal
        policy={activePolicy}
        lang={lang}
        onClose={() => setActivePolicy(null)}
      />

      {/* Feedback Toast */}
      <Toast message={toast} />
    </div>
  );
}
