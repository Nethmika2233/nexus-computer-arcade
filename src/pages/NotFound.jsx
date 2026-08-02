import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <div className="hex-clip w-20 h-20 bg-slate-900 mx-auto mb-6 flex items-center justify-center">
        <span className="font-heading font-bold text-white text-3xl">?</span>
      </div>
      <h1 className="font-heading font-bold text-3xl text-slate-900">Page not found</h1>
      <p className="text-slate-500 mt-2">The page you're looking for doesn't exist.</p>
      <Link to="/" className="inline-block mt-6 px-6 py-3 rounded-md bg-orange-500 hover:bg-orange-600 text-white font-semibold">
        Back to Home
      </Link>
    </div>
  )
}
