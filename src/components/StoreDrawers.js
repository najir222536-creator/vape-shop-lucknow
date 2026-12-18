"use client";

import Image from "next/image";
import { FiHeart, FiShoppingCart, FiX, FiPlus, FiMinus } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { useStore } from "@/context/StoreContext";
import { absoluteUrl } from "@/lib/site";

export default function StoreDrawers() {
  const {
    cart,
    wishlist,
    cartCount,
    wishlistCount,
    cartTotal,
    cartOpen,
    setCartOpen,
    wishlistOpen,
    setWishlistOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleWishlist,
    getWhatsAppUrl,
  } = useStore();

  const buildWhatsAppOrderMessage = () => {
    const lines = cart.map((item, idx) => {
      const itemUrl = item.slug ? absoluteUrl(`/product/${item.slug}`) : "";
      return `${idx + 1}. ${item.name} x${item.quantity} - ₹${(
        item.price * item.quantity
      ).toLocaleString("en-IN")}${itemUrl ? `\nLink: ${itemUrl}` : ""}`;
    });
    return `Hi Vape Shop Lucknow, I want to place an order:\n\n${lines.join(
      "\n\n"
    )}\n\nTotal: ₹${cartTotal.toLocaleString("en-IN")}`;
  };

  const whatsappOrderMessage = buildWhatsAppOrderMessage();

  if (!cartOpen && !wishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#05172a]/55 backdrop-blur-[2px] transition-opacity"
        onClick={() => {
          setCartOpen(false);
          setWishlistOpen(false);
        }}
        aria-hidden="true"
      />

      {/* Wishlist Drawer */}
      {wishlistOpen && (
        <aside
          aria-label="Wishlist"
          className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl border-l border-zinc-200 flex flex-col"
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-200 bg-white">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#bb030d] text-white flex items-center justify-center shadow-xs">
                <FiHeart className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-base font-bold text-[#05172a]">
                  Your Wishlist ({wishlistCount})
                </h2>
                <p className="text-xs text-zinc-500">Saved vapes &amp; flavors</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setWishlistOpen(false)}
              aria-label="Close wishlist"
              className="w-8 h-8 rounded-full border border-zinc-200 bg-white flex items-center justify-center text-[#05172a] hover:border-[#bb030d] hover:text-[#bb030d] cursor-pointer"
            >
              <FiX className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-white">
            {wishlist.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-sm font-semibold text-[#05172a]">
                  Your wishlist is empty
                </p>
                <p className="text-xs text-zinc-500 mt-1">
                  Tap the heart icon on any product to save it here.
                </p>
              </div>
            ) : (
              wishlist.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-2xl border border-zinc-200 bg-zinc-50/70"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {item.image && (
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white border border-zinc-200 shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase text-[#bb030d]">
                        {item.category}
                      </p>
                      <h3 className="text-sm font-semibold text-[#05172a] truncate">
                        {item.name}
                      </h3>
                      <p className="text-sm font-bold text-[#05172a] mt-0.5">
                        ₹{item.price.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(item);
                        setWishlistOpen(false);
                        setCartOpen(true);
                      }}
                      className="px-3 py-1.5 rounded-full bg-[#bb030d] text-white text-xs font-semibold hover:bg-[#8f020a] transition-colors cursor-pointer"
                    >
                      Move to Cart
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(item)}
                      aria-label={`Remove ${item.name} from wishlist`}
                      className="w-7 h-7 rounded-full border border-zinc-200 bg-white flex items-center justify-center text-zinc-400 hover:text-[#bb030d] hover:border-[#bb030d] cursor-pointer"
                    >
                      <FiX className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </aside>
      )}

      {/* Cart Drawer */}
      {cartOpen && (
        <aside
          aria-label="Shopping Cart"
          className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl border-l border-zinc-200 flex flex-col"
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-200 bg-white">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#bb030d] text-white flex items-center justify-center shadow-xs">
                <FiShoppingCart className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-base font-bold text-[#05172a]">
                  Your Cart ({cartCount})
                </h2>
                <p className="text-xs text-zinc-500">
                  30–45 min delivery in Lucknow
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setCartOpen(false)}
              aria-label="Close cart"
              className="w-8 h-8 rounded-full border border-zinc-200 bg-white flex items-center justify-center text-[#05172a] hover:border-[#bb030d] hover:text-[#bb030d] cursor-pointer"
            >
              <FiX className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-white">
            {cart.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-sm font-semibold text-[#05172a]">
                  Your cart is empty
                </p>
                <p className="text-xs text-zinc-500 mt-1">
                  Add authentic vapes or e-liquids to order in Lucknow.
                </p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-2xl border border-zinc-200 bg-zinc-50/70"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {item.image && (
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white border border-zinc-200 shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase text-[#bb030d]">
                        {item.category}
                      </p>
                      <h3 className="text-sm font-semibold text-[#05172a] truncate">
                        {item.name}
                      </h3>
                      <p className="text-sm font-bold text-[#05172a] mt-0.5">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="flex items-center rounded-full border border-zinc-200 bg-white">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-7 h-7 flex items-center justify-center text-[#05172a] hover:text-[#bb030d] cursor-pointer"
                      >
                        <FiMinus className="w-3 h-3" aria-hidden="true" />
                      </button>
                      <span className="px-2 text-xs font-bold text-[#05172a]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-7 h-7 flex items-center justify-center text-[#05172a] hover:text-[#bb030d] cursor-pointer"
                      >
                        <FiPlus className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.name} from cart`}
                      className="w-7 h-7 rounded-full border border-zinc-200 bg-white flex items-center justify-center text-zinc-400 hover:text-[#bb030d] hover:border-[#bb030d] cursor-pointer"
                    >
                      <FiX className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="p-5 border-t border-zinc-200 bg-white space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-600">Subtotal</span>
                <span className="text-lg font-bold text-[#05172a]">
                  ₹{cartTotal.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={clearCart}
                  className="px-4 h-11 rounded-full border border-zinc-200 text-xs font-semibold text-[#05172a] hover:border-[#bb030d] hover:text-[#bb030d] cursor-pointer"
                >
                  Clear
                </button>
                <a
                  href={getWhatsAppUrl(whatsappOrderMessage)}
                  data-whatsapp-link=""
                  data-whatsapp-text={whatsappOrderMessage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-11 rounded-full bg-[#bb030d] text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-[#8f020a] shadow-md transition-all"
                >
                  <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
                  <span>Order via WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </aside>
      )}
    </div>
  );
}
