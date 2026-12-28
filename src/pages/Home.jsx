import Nav from '../components/Nav';
import HeroSlider from '../components/HeroSlider';
import StorySection from '../components/StorySection';
import JourneyPreview from '../components/JourneyPreview';
import CraftPreview from '../components/CraftPreview';
import VillagePreview from '../components/VillagePreview';
import TeaPreview from '../components/TeaPreview';
import LocationPreview from '../components/LocationPreview';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <HeroSlider />
        <StorySection />
        <JourneyPreview />
        <CraftPreview />
        <VillagePreview />
        <TeaPreview />
        <LocationPreview />
      </main>
      <Footer />
    </>
  );
}
