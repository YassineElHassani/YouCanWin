import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import Experience from './components/Experience'
import Backoffice from './components/Backoffice'
import OfferSection from './components/OfferSection'
import Metrics from './components/Metrics'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'

function App() {
  return (
    <div className="font-sans overflow-x-hidden text-gray-800">
      <CustomCursor />
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Experience />
      <Backoffice />
      <OfferSection />
      <Metrics />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
