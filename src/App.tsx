import HeroSection from './components/HeroSection'
import PropagandaMarqueeSection from './components/PropagandaMarqueeSection'
import ManifestoSection from './components/ManifestoSection'
import CorruptionServicesSection from './components/CorruptionServicesSection'
import ScamProjectsSection from './components/ScamProjectsSection'
import FooterSection from './components/FooterSection'
import CursorGlow from './components/CursorGlow'

function App() {
  return (
    <>
      <CursorGlow />
      <main
        style={{
          background: '#050505',
          overflowX: 'clip',
          fontFamily: "'Kanit', sans-serif",
        }}
      >
        <HeroSection />
        <PropagandaMarqueeSection />
        <ManifestoSection />
        <CorruptionServicesSection />
        <ScamProjectsSection />
        <FooterSection />
      </main>
    </>
  )
}

export default App
