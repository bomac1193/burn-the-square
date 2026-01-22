import {
  Hero,
  Problem,
  DemoSection,
  HowItWorks,
  ForDevelopers,
  ForArtists,
  Manifesto,
  Footer,
} from '@/components/landing'

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Hero />
      <Problem />
      <DemoSection />
      <HowItWorks />
      <ForDevelopers />
      <ForArtists />
      <Manifesto />
      <Footer />
    </main>
  )
}
