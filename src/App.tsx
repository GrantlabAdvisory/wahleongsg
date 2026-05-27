import { useEffect } from 'react'
import CustomerFeedback from './components/CustomerFeedback'
import EnquiryForm from './components/EnquiryForm'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import LoanCalculator from './components/LoanCalculator'
import OfficeGallery from './components/OfficeGallery'
import Process from './components/Process'
import Services from './components/Services'
import TrustBar from './components/TrustBar'
import WhyChooseUs from './components/WhyChooseUs'
import { company } from './config/company'

function App() {
  useEffect(() => {
    document.title = `${company.name} | Professional Business Solutions`

    const description =
      'A professional business advertising landing page for general business enquiries.'
    let metaDescription = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )

    if (!metaDescription) {
      metaDescription = document.createElement('meta')
      metaDescription.name = 'description'
      document.head.append(metaDescription)
    }

    metaDescription.content = description
  }, [])

  return (
    <div className="min-h-screen bg-[#fffaf0] text-[#2d2017]">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <LoanCalculator />
        <OfficeGallery />
        <WhyChooseUs />
        <CustomerFeedback />
        <Process />
        <EnquiryForm />
      </main>
      <Footer />
    </div>
  )
}

export default App
