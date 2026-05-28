import Hero from '@/components/sections/Hero'
import MintSection from '@/components/sections/MintSection'
import Collection from '@/components/sections/Collection'
import Roadmap from '@/components/sections/Roadmap'
import About from '@/components/sections/About'
import Team from '@/components/sections/Team'
import FAQSection from '@/components/sections/FAQ'

export default function Home() {
  return (
    <>
      <Hero />
      <MintSection />
      <Collection />
      <Roadmap />
      <About />
      <Team />
      <FAQSection />
    </>
  )
}
