import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CartCheckoutDrawer } from '../components/merch/CartCheckoutDrawer';
import { MerchCatalog } from '../components/merch/MerchCatalog';
import { MerchCustomizerSection } from '../components/merch/MerchCustomizerSection';
import { MerchFooter } from '../components/merch/MerchFooter';
import { MerchHeader } from '../components/merch/MerchHeader';
import { MerchHero } from '../components/merch/MerchHero';
import { CUSTOMIZABLE_3D_PRODUCTS } from '../data/merchData';

const STORAGE_KEY = 'destinione_merch_cart_v1';

export function MerchPage() {
  const [selectedForCustomizer, setSelectedForCustomizer] = useState(CUSTOMIZABLE_3D_PRODUCTS[2]);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  const addItemToCart = (newItem) => {
    const cartKey = `${newItem.productId}__${newItem.colorId}__${newItem.size}__${newItem.placement}__${newItem.fontStyleId}__${newItem.customText}`;
    setCartItems((prev) => {
      const existing = prev.find((it) => it.cartKey === cartKey);
      if (existing) {
        return prev.map((it) =>
          it.cartKey === cartKey ? { ...it, quantity: it.quantity + newItem.quantity } : it
        );
      }
      return [...prev, { ...newItem, cartKey }];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (cartKey, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((it) => it.cartKey !== cartKey));
      return;
    }
    setCartItems((prev) =>
      prev.map((it) => (it.cartKey === cartKey ? { ...it, quantity: nextQty } : it))
    );
  };

  const handleRemoveItem = (cartKey) => {
    setCartItems((prev) => prev.filter((it) => it.cartKey !== cartKey));
  };

  const handleCustomizeFromCard = (product) => {
    setSelectedForCustomizer(product);
    const el = document.getElementById('customizer-studio');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const totalCount = cartItems.reduce((sum, it) => sum + it.quantity, 0);
  const totalSubtotal = cartItems.reduce((sum, it) => sum + it.unitPrice * it.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="merch-dot-pattern min-h-screen text-[#1C1512]">
        <MerchHeader
          totalCount={totalCount}
          totalSubtotal={totalSubtotal}
          onOpenCart={() => setCartOpen(true)}
        />

        <main>
          <MerchHero />

          <MerchCatalog
            onCustomizeProduct={handleCustomizeFromCard}
            onQuickAdd={addItemToCart}
          />

          <MerchCustomizerSection
            key={selectedForCustomizer.id}
            selectedProduct={selectedForCustomizer}
            onSelectProduct={setSelectedForCustomizer}
            onAddToCart={addItemToCart}
          />
        </main>

        <MerchFooter />

        <CartCheckoutDrawer
          isOpen={cartOpen}
          items={cartItems}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={() => setCartItems([])}
          onClose={() => setCartOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
