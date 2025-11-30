import React from 'react'
import Hero from '../components/Home/Hero'
import WhyChooseUs from '../components/Home/WhyChooseUs'
import Benefits from '../components/Home/Benefits'
import Approach from '../components/Home/Approach'
import ProductFeature from '../components/Home/ProductFeature'
import RealTimeInsights from '../components/Home/RealTimeInsights'
import CustomizablePlans from '../components/Home/CustomizablePlans'
import Pricing from '../components/Home/Pricing'
import GuaranteeCTA from '../components/Home/GuaranteeCTA'
import Comparison from '../components/Home/Comparison'
import FAQ from '../components/Home/FAQ'
import ClientReviews from '../components/Home/ClientReviews'
import KeyTakeaways from '../components/Home/KeyTakeaways'
import CTASection from '../components/Home/CTASection'

function HeroPages() {
  return (
    <div>
        <Hero/>
        <WhyChooseUs/>
        <Benefits/>
        <Approach/>
        <ProductFeature/>
        <RealTimeInsights/>
        <CustomizablePlans/>
        <Pricing/>
        <GuaranteeCTA/>
        <Comparison/>
        <FAQ/>
        <ClientReviews/>
        <KeyTakeaways/>
        <CTASection/>
    </div>
  )
}

export default HeroPages