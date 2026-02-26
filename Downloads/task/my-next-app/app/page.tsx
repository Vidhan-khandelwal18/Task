import HeroSection from './components/HeroSection';
import AppNavbar from './components/Navbar';
import ProductShowcase from './components/ProductShowcase';
import NewArrivals from './components/NewArrivals';
import AboutSection from './components/AboutSection';
import FavouriteProducts from './components/FavouriteProducts';
import RemoteSection from './components/RemoteSection';
import PriorityCustomer from './components/PriorityCustomer';
import BladelessSeries from './components/BladelessSeries';
import DesignerWallFans from './components/DesignerWallFans';
import CraftedSection from './components/CraftedSection';
import MediaCoverage from './components/MediaCoverage';
import ShopTheFeed from './components/ShopTheFeed';
import TestimonialsSection from './components/TestimonialsSection';
import ShopNowSection from './components/ShopNowSection';
import ExploarCollection from './components/ExploarCollection';
import CatalogueSection from './components/CatalogueSection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f0e8]">
      <HeroSection />
      <AppNavbar />
      <ProductShowcase />
      <AboutSection />
      <NewArrivals />
      <FavouriteProducts />
      <RemoteSection />
      <PriorityCustomer />
      <BladelessSeries />
      <ShopNowSection />
      <DesignerWallFans />
      <MediaCoverage />
      <ShopTheFeed />
      <TestimonialsSection />
      <CraftedSection />
      <CatalogueSection />
      <ExploarCollection />
      <Footer />
    </main>
  );
}
