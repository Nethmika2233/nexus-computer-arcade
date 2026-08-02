import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import ProductImage from './ProductImage'
import { formatPrice } from '../utils/format'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { addItem } = useCart()

  return (
    <div className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex flex-col">
      <Link to={`/shop/${product.id}`} className="p-6 bg-slate-50 flex items-center justify-center">
        <ProductImage id={product.id} name={product.name} imageUrl={product.image} size="lg" className="max-w-[140px] transition-transform duration-200 group-hover:scale-105" />
      </Link>
      <div className="p-4 flex flex-col flex-1">
        {product.badge && (
          <span className="self-start mb-2 text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
            {product.badge}
          </span>
        )}
        <Link to={`/shop/${product.id}`} className="font-heading font-semibold text-slate-900 hover:text-blue-700 transition-colors line-clamp-2">
          {product.name}
        </Link>
        <p className="text-sm text-slate-500 mt-1 line-clamp-2">{product.description}</p>
        <div className="mt-auto pt-4 flex items-center justify-between">
          <span className="font-mono font-semibold text-lg text-slate-900">{formatPrice(product.price)}</span>
          <button
            onClick={() => addItem({ id: product.id, name: product.name, price: product.price, category: product.category, imageUrl: product.image }, 1)}
            className="p-2 rounded-md bg-slate-900 hover:bg-orange-500 text-white transition-colors"
            aria-label={`Add ${product.name} to cart`}
          >
            <Plus size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
