import { useState } from 'react'
import { MapPin, Mail, Phone, CheckCircle2 } from 'lucide-react'
import PageHero from '../components/PageHero'
import { FacebookIcon, InstagramIcon, XIcon, YoutubeIcon } from '../components/SocialIcons'
import { isValidEmail } from '../utils/validation'

const initialForm = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function validate() {
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Please enter your full name.'
    if (!isValidEmail(form.email)) next.email = 'Please enter a valid email address.'
    if (form.subject.trim().length < 3) next.subject = 'Please enter a subject (at least 3 characters).'
    if (form.message.trim().length < 10) next.message = 'Please enter a message (at least 10 characters).'
    return next
  }

  function handleSubmit(e) {
    e.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    setSent(true)
    setForm(initialForm)
    setErrors({})
  }

  return (
    <div>
      <PageHero eyebrow="Contact" title="Get in touch" subtitle="Questions about a build, order, or repair? Reach out and we'll get back to you." />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-3">
          {sent ? (
            <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
              <CheckCircle2 className="mx-auto text-green-600 mb-3" size={40} />
              <h2 className="font-heading font-semibold text-xl text-slate-900">Message sent</h2>
              <p className="text-slate-600 mt-2">Thanks for reaching out — our team will reply within one business day.</p>
              <button onClick={() => setSent(false)} className="mt-5 px-5 py-2.5 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium">
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                  <input value={form.name} onChange={(e) => updateField('name', e.target.value)} className={`w-full px-3 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.name ? 'border-red-400' : 'border-slate-300'}`} />
                  {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                  <input type="email" value={form.email} onChange={(e) => updateField('email', e.target.value)} className={`w-full px-3 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.email ? 'border-red-400' : 'border-slate-300'}`} />
                  {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                <input value={form.subject} onChange={(e) => updateField('subject', e.target.value)} className={`w-full px-3 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.subject ? 'border-red-400' : 'border-slate-300'}`} />
                {errors.subject && <p className="text-xs text-red-600 mt-1">{errors.subject}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                <textarea rows={5} value={form.message} onChange={(e) => updateField('message', e.target.value)} className={`w-full px-3 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.message ? 'border-red-400' : 'border-slate-300'}`} />
                {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
              </div>
              <button type="submit" className="w-full py-3 rounded-md bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-colors">
                Send Message
              </button>
            </form>
          )}
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 circuit-bg rounded-xl p-6 text-white relative overflow-hidden">
            <div className="absolute -right-6 -top-6 w-24 h-24 hex-clip bg-blue-600/20" />
            <h3 className="font-heading font-semibold mb-4">Visit Us</h3>
            <div className="space-y-3 text-sm text-slate-300">
              <p className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 text-blue-400 shrink-0" /> 142 Galle Road, Colombo 03, Western Province, Sri Lanka</p>
              <p className="flex items-center gap-2"><Phone size={16} className="text-blue-400 shrink-0" /> +94 11 234 5678</p>
              <p className="flex items-center gap-2"><Mail size={16} className="text-blue-400 shrink-0" /> hello@nexuscomputerarcade.example</p>
            </div>
            <div className="mt-5 pt-5 border-t border-white/10">
              <iframe
                title="Nexus Computer Arcade location map"
                src="https://maps.google.com/maps?q=142%20Galle%20Road%2C%20Colombo%2003%2C%20Sri%20Lanka&output=embed"
                className="w-full h-48 rounded-lg border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="font-heading font-semibold text-slate-900 mb-4">Follow Us</h3>
            <div className="flex gap-3">
              <a href="https://facebook.com/nexuscomputerarcade" target="_blank" rel="noreferrer" aria-label="Facebook" className="p-2.5 rounded-md bg-slate-100 hover:bg-blue-600 hover:text-white transition-colors">
                <FacebookIcon width={18} height={18} />
              </a>
              <a href="https://instagram.com/nexuscomputerarcade" target="_blank" rel="noreferrer" aria-label="Instagram" className="p-2.5 rounded-md bg-slate-100 hover:bg-orange-500 hover:text-white transition-colors">
                <InstagramIcon width={18} height={18} />
              </a>
              <a href="https://x.com/nexuscomputerlk" target="_blank" rel="noreferrer" aria-label="Twitter / X" className="p-2.5 rounded-md bg-slate-100 hover:bg-blue-600 hover:text-white transition-colors">
                <XIcon width={18} height={18} />
              </a>
              <a href="https://youtube.com/@nexuscomputerarcade" target="_blank" rel="noreferrer" aria-label="YouTube" className="p-2.5 rounded-md bg-slate-100 hover:bg-orange-500 hover:text-white transition-colors">
                <YoutubeIcon width={18} height={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
