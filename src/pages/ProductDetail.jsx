import { useEffect, useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { Plus, Minus, CheckCircle2, ArrowLeft } from 'lucide-react'
import { apiFetch } from '../utils/api'
import ProductImage from '../components/ProductImage'
import ProductCard from '../components/ProductCard'
import { formatPrice } from '../utils/format'
import { useCart } from '../context/CartContext'

export default function ProductDetail() {
  const { id } = useParams()
  const { addItem } = useCart()
  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [notFound, setNotFound] = useState(false)
  const [qty, setQty] = useState(1)
  const [justAdded, setJustAdded] = useState(false)

  useEffect(() => {
    setProduct(null)
    setNotFound(false)
    setQty(1)
    apiFetch(`/api/products/${id}`)
      .then(({ product }) => {
        setProduct(product)
        return apiFetch(`/api/products?category=${product.category}`)
      })
      .then(({ products }) => setRelated(products.filter((p) => p.id !== id).slice(0, 3)))
      .catch(() => setNotFound(true))
  }, [id])

  if (notFound) return <Navigate to="/shop" replace />
  if (!product) return <div className="max-w-7xl mx-auto px-4 py-24 text-center text-slate-400">Loading...</div>

  function handleAdd() {
    addItem({ id: product.id, name: product.name, price: product.price, category: product.category, imageUrl: product.image }, qty)
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 2000)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/shop" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-700 mb-6">
        <ArrowLeft size={16} /> Back to Shop
      </Link>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="bg-slate-50 rounded-xl border border-slate-200 p-10 flex items-center justify-center">
          <ProductImage id={product.id} name={product.name} imageUrl={product.image} size="lg" className="max-w-xs" />
        </div>

        <div>
          {product.badge && (
            <span className="inline-block mb-3 text-xs font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">
              {product.badge}
            </span>
          )}
          <h1 className="font-heading font-bold text-3xl text-slate-900">{product.name}</h1>
          <p className="mt-3 text-slate-600 leading-relaxed">{product.description}</p>
          <p className="font-mono font-bold text-3xl text-slate-900 mt-6">{formatPrice(product.price)}</p>
          <p className="text-sm text-slate-500 mt-1">{product.stock} in stock</p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {Object.entries(product.specs).map(([key, value]) => (
              <div key={key} className="rounded-lg border border-slate-200 bg-white px-3 py-2">
                <p className="text-xs text-slate-400 uppercase tracking-wide">{key}</p>
                <p className="font-mono text-sm text-slate-900">{value}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center border border-slate-300 rounded-md">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-10 h-11 flex items-center justify-center hover:bg-slate-100"
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>
              <span className="w-10 text-center font-mono">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="w-10 h-11 flex items-center justify-center hover:bg-slate-100"
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>
            <button
              onClick={handleAdd}
              className="flex-1 py-3 rounded-md bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-colors"
            >
              Add to Cart
            </button>
          </div>

          {justAdded && (
            <p className="mt-3 flex items-center gap-2 text-green-600 text-sm font-medium">
              <CheckCircle2 size={16} /> Added to cart
            </p>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="font-heading font-bold text-xl text-slate-900 mb-6">You might also like</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
