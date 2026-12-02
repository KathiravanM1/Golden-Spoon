import { Navbar } from './components/Navbar/Navbar'
import { Hero } from './components/Hero/Hero'
import { OurStoryPreview } from './components/OurStoryPreview/OurStoryPreview'
import { OurStoryPage } from './components/OurStoryPage/OurStoryPage'
import { RecipesBand } from './components/RecipesBand/RecipesBand'
import { MenuSection } from './components/MenuSection/MenuSection'
import { SignatureBand } from './components/SignatureBand/SignatureBand'
import { ReviewsBand } from './components/ReviewsBand/ReviewsBand'
import { HoursBand } from './components/HoursBand/HoursBand'
import { Contacts } from './components/Contacts/Contacts'
import { MapEmbed } from './components/MapEmbed/MapEmbed'
import { CopyrightBar } from './components/CopyrightBar/CopyrightBar'
import { FullMenuPage } from './components/MenuSection/FullMenuPage'

export default function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'
  if (currentPath === '/full-menu') return <FullMenuPage />
  if (currentPath === '/about-us') return <OurStoryPage />

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <RecipesBand />
        <MenuSection />
        <SignatureBand />
        <ReviewsBand />
        <OurStoryPreview />
        <HoursBand />
      </main>
      <Contacts />
      {/* <MapEmbed /> */}
      <CopyrightBar />
    </>
  )
}
