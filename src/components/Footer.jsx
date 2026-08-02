import { Link } from 'react-router-dom'
import { MapPin, Mail, Phone } from 'lucide-react'
import Logo from './Logo'
import { FacebookIcon, InstagramIcon, XIcon, YoutubeIcon } from './SocialIcons'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Logo dark />
          <p className="mt-4 text-sm text-slate-400 leading-relaxed">
            Custom gaming PCs, refurbished computers, laptops and parts — built and supported for students,
            professionals, businesses and regional customers.
          </p>
          <div className="flex gap-3 mt-4">
            <a href="https://facebook.com/nexuscomputerarcade" target="_blank" rel="noreferrer" aria-label="Facebook" className="p-2 rounded-md bg-slate-800 hover:bg-blue-600 transition-colors">
              <FacebookIcon />
            </a>
            <a href="https://instagram.com/nexuscomputerarcade" target="_blank" rel="noreferrer" aria-label="Instagram" className="p-2 rounded-md bg-slate-800 hover:bg-orange-500 transition-colors">
              <InstagramIcon />
            </a>
            <a href="https://x.com/nexuscomputerlk" target="_blank" rel="noreferrer" aria-label="Twitter / X" className="p-2 rounded-md bg-slate-800 hover:bg-blue-600 transition-colors">
              <XIcon />
            </a>
            <a href="https://youtube.com/@nexuscomputerarcade" target="_blank" rel="noreferrer" aria-label="YouTube" className="p-2 rounded-md bg-slate-800 hover:bg-orange-500 transition-colors">
              <YoutubeIcon />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-heading font-semibold text-white mb-3">Shop</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/shop" className="hover:text-orange-400 transition-colors">All Products</Link></li>
            <li><Link to="/shop?category=gaming-pc" className="hover:text-orange-400 transition-colors">Gaming PCs</Link></li>
            <li><Link to="/shop?category=refurbished" className="hover:text-orange-400 transition-colors">Refurbished</Link></li>
            <li><Link to="/shop?category=laptop" className="hover:text-orange-400 transition-colors">Laptops</Link></li>
            <li><Link to="/build" className="hover:text-orange-400 transition-colors">Custom Build</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-semibold text-white mb-3">Support</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/services" className="hover:text-orange-400 transition-colors">Repairs & Upgrades</Link></li>
            <li><Link to="/services" className="hover:text-orange-400 transition-colors">SMB Support Contracts</Link></li>
            <li><Link to="/trade-in" className="hover:text-orange-400 transition-colors">Trade-In Estimator</Link></li>
            <li><Link to="/track-order" className="hover:text-orange-400 transition-colors">Track Your Order</Link></li>
            <li><Link to="/contact" className="hover:text-orange-400 transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-semibold text-white mb-3">Visit / Contact</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-blue-400" /> 142 Galle Road, Colombo 03, Western Province, Sri Lanka</li>
            <li className="flex items-center gap-2"><Phone size={16} className="shrink-0 text-blue-400" /> +94 11 234 5678</li>
            <li className="flex items-center gap-2"><Mail size={16} className="shrink-0 text-blue-400" /> hello@nexuscomputerarcade.example</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
          <span>&copy; {new Date().getFullYear()} Nexus Computer Arcade. ABN 12 345 678 901 &middot; ACN 123 456 789</span>
          <span>All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}
