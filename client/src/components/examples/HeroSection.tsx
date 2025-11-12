import HeroSection from '../HeroSection'

export default function HeroSectionExample() {
  return (
    <HeroSection 
      onGetQuoteClick={() => console.log('Get quote clicked')} 
      onExploreClick={() => console.log('Explore clicked')} 
    />
  )
}
