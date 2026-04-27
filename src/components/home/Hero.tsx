import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Sparkles, Star, ArrowRight } from 'lucide-react'
import { COMPANY } from '@/lib/constants'
import type { SiteSettings } from '@/lib/types'

export default function Hero({ settings }: { settings: SiteSettings }) {
  const logo = settings.logo_url

  return (
    <section className="relative min-h-[92vh] md:min-h-[100vh] aurora-bg noise-overlay flex items-center overflow-hidden">
      {/* Floating decorative orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-10 w-2 h-2 bg-lavender-400 rounded-full animate-float opacity-60" />
        <div className="absolute top-1/3 right-20 w-3 h-3 bg-rose-400 rounded-full animate-float-slow opacity-50" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-1/4 left-1/4 w-2 h-2 bg-lilac-400 rounded-full animate-float opacity-70" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-lavender-500 rounded-full animate-pulse-soft" />
      </div>

      <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left order-2 lg:order-1 animate-fade-up">
            {/* Top eyebrow */}
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 glass rounded-full text-xs md:text-sm font-medium text-lavender-700 shadow-soft">
              <Sparkles size={14} className="text-rose-500" />
              <span>Kayseri'nin Güzellik Adresi</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-medium leading-[1.05] mb-6 text-lavender-900">
              Güzelliğinizi
              <br />
              <span className="text-gradient italic">yeniden keşfedin</span>
            </h1>

            <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              Lazer epilasyon, cilt bakımı, bölgesel incelme ve nail art için
              uzman kadromuz ve son teknoloji cihazlarımızla
              <span className="text-lavender-700 font-medium"> sizi bekliyoruz</span>.
            </p>

            {/* Rating badge */}
            <div className="flex items-center justify-center lg:justify-start gap-3 mb-8">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className="fill-rose-400 text-rose-400" />
                ))}
              </div>
              <span className="text-sm font-semibold text-lavender-800">4.8</span>
              <span className="text-sm text-gray-500">·</span>
              <span className="text-sm text-gray-600">{COMPANY.reviewCount} Google yorumu</span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <Link
                href="/randevu"
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 bg-gradient-quvars text-white text-base font-semibold rounded-full shadow-soft-lg hover:shadow-glow transition-all btn-glow w-full sm:w-auto"
              >
                <Calendar size={18} />
                <span>Hemen Randevu Al</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/hizmetler"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 glass text-lavender-800 text-base font-semibold rounded-full hover:bg-white/90 transition-all w-full sm:w-auto"
              >
                <span>Hizmetlerimiz</span>
              </Link>
            </div>

            {/* Trust strip */}
            <div className="mt-10 grid grid-cols-3 gap-2 max-w-md mx-auto lg:mx-0">
              {[
                { num: '5+', label: 'Yıl Tecrübe' },
                { num: '2.000+', label: 'Mutlu Müşteri' },
                { num: '15+', label: 'Hizmet Çeşidi' },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-xl md:text-2xl font-heading font-semibold text-gradient">{s.num}</div>
                  <div className="text-[10px] md:text-xs text-gray-500 uppercase tracking-wider mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Logo showcase with cinematic depth */}
          <div className="order-1 lg:order-2 flex justify-center animate-scale-in">
            <div className="relative w-[280px] sm:w-[360px] md:w-[440px] lg:w-[500px] aspect-square">
              {/* Outer rotating ring */}
              <div className="absolute inset-0 rounded-full border border-lavender-300/40 animate-spin" style={{ animationDuration: '40s' }}>
                <div className="absolute top-0 left-1/2 w-2 h-2 -translate-x-1/2 -translate-y-1/2 bg-rose-400 rounded-full shadow-glow-pink" />
              </div>
              {/* Middle ring */}
              <div className="absolute inset-6 rounded-full border-2 border-dashed border-lavender-200/60 animate-spin" style={{ animationDuration: '60s', animationDirection: 'reverse' }} />

              {/* Inner glow disk */}
              <div className="absolute inset-12 rounded-full bg-gradient-to-br from-lavender-200/50 via-white/40 to-rose-200/50 backdrop-blur-md shadow-glow" />

              {/* Logo container */}
              <div className="absolute inset-16 rounded-full bg-white/80 backdrop-blur-2xl shadow-soft-lg flex items-center justify-center overflow-hidden border border-white/60">
                {logo ? (
                  <Image
                    src={logo}
                    alt={COMPANY.name}
                    fill
                    className="object-contain p-6"
                    sizes="(max-width: 768px) 280px, 500px"
                    priority
                  />
                ) : (
                  <div className="text-center p-8">
                    <Sparkles size={40} className="text-lavender-500 mx-auto mb-3" />
                    <div className="text-3xl md:text-4xl font-heading font-semibold text-gradient">Quvars</div>
                    <div className="text-xs tracking-[0.3em] text-lavender-600 uppercase mt-1">Beauty Studio</div>
                  </div>
                )}
              </div>

              {/* Floating little badges */}
              <div className="absolute -top-2 -right-2 md:top-4 md:-right-4 glass rounded-2xl px-4 py-2 shadow-soft animate-float">
                <div className="flex items-center gap-2">
                  <Sparkles size={14} className="text-rose-500" />
                  <span className="text-xs font-semibold text-lavender-800">Premium</span>
                </div>
              </div>
              <div className="absolute -bottom-2 -left-2 md:bottom-6 md:-left-4 glass rounded-2xl px-4 py-2 shadow-soft animate-float" style={{ animationDelay: '2s' }}>
                <div className="flex items-center gap-2">
                  <Star size={14} className="fill-rose-400 text-rose-400" />
                  <span className="text-xs font-semibold text-lavender-800">4.8 / 5</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-lavender-700 animate-pulse-soft">
          <span className="text-xs uppercase tracking-[0.3em]">Keşfet</span>
          <div className="w-px h-8 bg-gradient-to-b from-lavender-500 to-transparent" />
        </div>
      </div>
    </section>
  )
}
