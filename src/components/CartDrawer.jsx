import { useNavigate } from 'react-router-dom'
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import ProductImage from './ProductImage'

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQty, removeItem, subtotal } = useCart()
  const navigate = useNavigate()

  function goToCheckout() {
    closeCart()
    navigate('/checkout')
  }

  return (
    <>
      <div
        className={`fixed inset-0 bg-slate-900/60 z-50 transition-opacity ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeCart}
      />
      <aside
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!isOpen}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
          <h2 className="font-heading font-semibold text-lg text-slate-900">Your Cart</h2>
          <button onClick={closeCart} className="p-1.5 rounded-md hover:bg-slate-100" aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin px-5 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 gap-3">
              <ShoppingBag size={40} strokeWidth={1.5} />
              <p className="text-sm">Your cart is empty.</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3">
                  <ProductImage id={item.id} name={item.name} imageUrl={item.imageUrl} className="shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">{item.name}</p>
                    {item.meta && <p className="text-xs text-slate-500 truncate">{item.meta}</p>}
                    <p className="font-mono text-sm text-blue-700 mt-0.5">{formatPrice(item.price)}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <button
                        onClick={() => updateQty(item.id, item.qty - 1)}
                        className="w-6 h-6 flex items-center justify-center rounded border border-slate-300 hover:bg-slate-100"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-sm w-5 text-center font-mono">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.id, item.qty + 1)}
                        className="w-6 h-6 flex items-center justify-center rounded border border-slate-300 hover:bg-slate-100"
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} />
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="ml-auto text-slate-400 hover:text-red-500"
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-slate-200 px-5 py-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Subtotal</span>
              <span className="font-mono font-semibold text-slate-900">{formatPrice(subtotal)}</span>
            </div>
            <button
              onClick={goToCheckout}
              className="w-full py-3 rounded-md bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm transition-colors"
            >
              Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
