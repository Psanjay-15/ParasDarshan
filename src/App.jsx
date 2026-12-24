import { useEffect } from 'react'
import Footer from './components/layout/Footer'
import Header from './components/layout/Header'
import { startSmoothScroll } from './lib/smoothScroll'
import ChatProvider from './providers/ChatProvider'
import TransitionProvider from './providers/TransitionProvider'
import Amenities from './sections/Amenities/Amenities'
import Building from './sections/Building/Building'
import Compliance from './sections/Compliance/Compliance'
import Enquire from './sections/Enquire/Enquire'
import Gallery from './sections/Gallery/Gallery'
import Hero from './sections/Hero/Hero'
import Interiors from './sections/Interiors/Interiors'
import Location from './sections/Location/Location'
import Overview from './sections/Overview/Overview'
import Residences from './sections/Residences/Residences'

export default function App() {
  useEffect(() => startSmoothScroll(), [])

  return (
    <TransitionProvider>
      <ChatProvider>
        <Header />
        <main>
          <Hero />
          <Overview />
          <Building />
          <Residences />
          <Interiors />
          <Amenities />
          <Gallery />
          <Location />
          <Compliance />
          <Enquire />
        </main>
        <Footer />
      </ChatProvider>
    </TransitionProvider>
  )
}
