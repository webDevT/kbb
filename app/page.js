import Header from "./components/layout/header/header";
import HeroSection from "./components/sections/HeroSection";
import RightToolSection from "./components/sections/RightToolSection";
import Footer from "./components/layout/Footer/Footer";

export default function Home() {
  return (
    <>
    <Header />
      <HeroSection />
      <RightToolSection />
      <Footer />
    </>
  );
}
