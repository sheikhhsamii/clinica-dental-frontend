import { Sparkles } from 'lucide-react'

export default function Loading() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f8fcfc] px-6 text-center">
      <div className="flex flex-col items-center">
        <span className="grid size-14 place-items-center rounded-2xl bg-[#087e8b] text-white shadow-[0_12px_28px_rgba(8,126,139,0.2)]">
          <Sparkles className="size-6 animate-pulse" />
        </span>
        <p className="mt-6 text-sm font-semibold tracking-tight text-[#173042]">Preparing your care experience</p>
        <div className="mt-4 h-1 w-32 overflow-hidden rounded-full bg-[#dcefed]"><div className="h-full w-1/2 animate-[loading_1.2s_ease-in-out_infinite] rounded-full bg-[#087e8b]" /></div>
        <p className="mt-3 text-xs text-slate-500">Clinica Dental of Texas</p>
      </div>
    </main>
  )
}
