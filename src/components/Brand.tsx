import { Snowflake } from 'lucide-react'

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <a href="#inicio" className="group flex items-center gap-3" aria-label="TS Refrigeração e Climatização — início">
      <span className={`grid size-11 place-items-center rounded-2xl ${inverse ? 'bg-white/10' : 'bg-[#081f4d]'}`}>
        <Snowflake className="size-6 text-cyan-300 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
      </span>
      <span className="leading-none">
        <strong className={`block text-[1.05rem] font-extrabold tracking-tight ${inverse ? 'text-white' : 'text-[#081f4d]'}`}>TS Refrigeração</strong>
        <span className={`mt-1 block text-[0.68rem] font-bold uppercase tracking-[0.22em] ${inverse ? 'text-cyan-200' : 'text-[#2683aa]'}`}>&amp; Climatização</span>
      </span>
    </a>
  )
}
