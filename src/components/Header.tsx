import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Brand } from './Brand'
import { WhatsAppIcon } from './WhatsAppIcon'
import { trackEvent } from '../lib/tracking'
import { whatsappUrl } from '../lib/constants'

const links = [
  ['Início', '#inicio'], ['Sobre', '#sobre'], ['Serviços', '#servicos'],
  ['Portfólio', '#portfolio'], ['Contato', '#contato'],
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'py-2' : 'py-4'}`}>
      <div className={`container-shell rounded-2xl border px-4 transition-all sm:px-6 ${scrolled ? 'border-slate-200/80 bg-white/95 shadow-[0_10px_35px_rgba(13,45,85,.12)] backdrop-blur-xl' : 'border-white/70 bg-white/85 shadow-sm backdrop-blur-lg'}`}>
        <div className="flex h-[4.5rem] items-center justify-between">
          <Brand />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
            {links.map(([label, href]) => <a key={href} href={href} className="nav-link">{label}</a>)}
          </nav>
          <a href={whatsappUrl()} target="_blank" rel="noreferrer" onClick={() => trackEvent('whatsapp_click', { location: 'header' })} className="btn-primary hidden lg:inline-flex">
            <WhatsAppIcon className="size-5" /> Falar com Consultor
          </a>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Fechar menu' : 'Abrir menu'} className="focus-ring grid size-11 place-items-center rounded-xl border border-slate-200 text-[#071d49] lg:hidden">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav id="mobile-menu" className="border-t border-slate-100 pb-5 pt-3 lg:hidden" aria-label="Navegação para dispositivos móveis">
            {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 font-semibold text-slate-700 hover:bg-blue-50">{label}</a>)}
            <a href={whatsappUrl()} target="_blank" rel="noreferrer" onClick={() => trackEvent('whatsapp_click', { location: 'mobile_menu' })} className="btn-primary mt-2 w-full"><WhatsAppIcon className="size-5" /> Falar com Consultor</a>
          </nav>
        )}
      </div>
    </header>
  )
}
