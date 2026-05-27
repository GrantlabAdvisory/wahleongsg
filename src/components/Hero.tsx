import { ArrowRight, ChevronDown } from 'lucide-react'

function HeroVisual() {
  return (
    <div
      className="relative min-h-[360px] overflow-hidden rounded-lg border border-[#eadfca] bg-[#24170f] p-6 shadow-2xl shadow-[#3c281a]/20"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(232,195,105,0.28),transparent_32%),linear-gradient(145deg,rgba(255,255,255,0.08),transparent_52%)]" />
      <div className="absolute -right-16 top-12 h-48 w-48 rotate-45 border border-[#d8b35f]/60" />
      <div className="absolute bottom-8 left-8 h-28 w-28 rotate-45 border border-[#8f672b]/70" />

      <div className="relative z-10 flex h-full flex-col justify-between gap-8">
        <div className="ml-auto h-16 w-32 rounded-md border border-[#d8b35f]/50 bg-[#fffaf0]/10" />

        <div className="grid gap-4">
          <div className="h-3 w-28 rounded-full bg-[#e6c36e]" />
          <div className="h-3 w-44 rounded-full bg-white/70" />
          <div className="h-3 w-36 rounded-full bg-white/35" />
        </div>

        <div className="grid grid-cols-[1.4fr_0.8fr] gap-4">
          <div className="rounded-lg border border-[#d8b35f]/45 bg-[#fffaf0] p-5 shadow-2xl">
            <div className="mb-8 h-9 w-16 rounded-md bg-[#c89b3f]" />
            <div className="mb-3 h-2.5 w-36 rounded-full bg-[#3c281a]/75" />
            <div className="h-2.5 w-24 rounded-full bg-[#3c281a]/35" />
          </div>
          <div className="flex flex-col justify-end gap-3">
            <div className="h-14 rounded-lg border border-[#d8b35f]/45 bg-[#d8b35f]/30" />
            <div className="h-20 rounded-lg border border-white/20 bg-white/10" />
          </div>
        </div>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#fffaf0_0%,#f8f1e3_100%)]"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1fr_0.88fr] lg:px-8 lg:py-28">
        <div>
          <p className="mb-5 inline-flex rounded-md border border-[#d8b35f]/50 bg-white px-4 py-2 text-sm font-semibold text-[#76521f] shadow-sm">
            General Business Advertising
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-[#24170f] sm:text-5xl lg:text-6xl">
            Professional Business Solutions You Can Trust
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#614737]">
            WAH LEONG COMPANY (PRIVATE) LIMITED provides reliable,
            straightforward business support with a focus on clarity, efficiency,
            and long-term trust.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#3c281a] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#3c281a]/15 transition hover:bg-[#2d1d13] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b8872c]"
            >
              Get Started
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#caa24d] bg-white px-6 py-3.5 text-sm font-semibold text-[#3c281a] transition hover:bg-[#f5ecd9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b8872c]"
            >
              Learn More
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  )
}

export default Hero
