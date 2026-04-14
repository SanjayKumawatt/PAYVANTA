import React from 'react'
import Hero from '../Components/Hero'
import FeaturesStrip from '../Components/FeaturesStrip'
import SolutionsPreview from '../Components/SolutionsPreview'
import EcosystemSection from '../Components/EcoSystem'
import StatsSection from '../Components/StateSection'
import FooterCTA from '../Components/CTA'

const Home = () => {
  return (
    <div>
        <Hero/>
        <FeaturesStrip/>
        <SolutionsPreview/>
        <EcosystemSection/>
        <StatsSection/>
        <FooterCTA/>
    </div>
  )
}

export default Home