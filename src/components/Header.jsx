import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { ShoppingCart, Menu, X, User, LogOut, LayoutDashboard } from 'lucide-react'
import Logo from './Logo'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/build', label: 'Custom Build' },
  { to: '/services', label: 'Services' },
  { to: '/trade-in', label: 'Trade-In' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { itemCount, openCart } = useCart()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Logo dark />

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive ? 'text-orange-400 bg-slate-800' : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {user ? (
              <div className="hidden sm:flex items-center gap-2">
                {(user.role === 'seller' || user.role === 'admin') && (
                  <NavLink
                    to={user.role === 'admin' ? '/admin' : '/seller'}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium text-orange-400 hover:bg-slate-800 transition-colors"
                  >
                    <LayoutDashboard size={16} /> Dashboard
                  </NavLink>
                )}
                <span className="flex items-center gap-1.5 text-sm text-slate-300">
                  <User size={16} /> {user.name.split(' ')[0]}
                </span>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-md text-slate-200 hover:text-white hover:bg-slate-800 transition-colors"
                  aria-label="Log out"
                  title="Log out"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <NavLink
                to="/login"
                className="hidden sm:inline-block px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
              >
                Sign In
              </NavLink>
            )}
            <button
              onClick={openCart}
              className="relative p-2 rounded-md text-slate-200 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Open cart"
            >
              <ShoppingCart size={22} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-md text-slate-200 hover:text-white hover:bg-slate-800"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <nav className="lg:hidden border-t border-slate-800 bg-slate-900 px-4 py-3 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-md text-sm font-medium ${
                  isActive ? 'text-orange-400 bg-slate-800' : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="border-t border-slate-800 mt-1 pt-2">
            {user ? (
              <>
                {(user.role === 'seller' || user.role === 'admin') && (
                  <NavLink
                    to={user.role === 'admin' ? '/admin' : '/seller'}
                    onClick={() => setMenuOpen(false)}
                    className="px-3 py-2.5 rounded-md text-sm font-medium text-orange-400 hover:bg-slate-800 flex items-center gap-2"
                  >
                    <LayoutDashboard size={16} /> Dashboard
                  </NavLink>
                )}
                <button
                  onClick={() => {
                    handleLogout()
                    setMenuOpen(false)
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 flex items-center gap-2"
                >
                  <LogOut size={16} /> Log out ({user.name.split(' ')[0]})
                </button>
              </>
            ) : (
              <NavLink
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-2.5 rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800"
              >
                Sign In
              </NavLink>
            )}
          </div>
        </nav>
      )}
    </header>
  )
}
