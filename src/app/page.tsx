import SiteLayout from '@/components/layout/SiteLayout'
import Hero from '@/components/home/Hero'
import WelcomeSection from '@/components/home/WelcomeSection'
import { getSettings } from '@/lib/settings'

export default async function HomePage() {
  const settings = await getSettings()

  return (
    <SiteLayout>
      <Hero settings={settings} />
      <WelcomeSection />
      {/* TODO (sonraki mesaj): ServicesGrid, SpecialistsSection, CampaignBanner,
          GallerySection, BlogSection, TestimonialsCarousel, InstagramFeed, FaqSection, MapSection */}
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-lavender-600 italic">
          Diğer bölümler (hizmetler, uzmanlar, blog, sss, instagram akışı, harita) bir sonraki adımda eklenecek.
        </p>
      </div>
    </SiteLayout>
  )
}

// Anasayfa içeriği canlı admin değişikliklerini ~60 saniyede yansıtır
export const revalidate = 60
