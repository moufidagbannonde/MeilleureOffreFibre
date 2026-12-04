import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { OffersIntroduction } from "./sections/OffersIntroduction";
import { Benefits } from "./sections/Benefits";
import { HowItWorks } from "./sections/HowItWorks";
import { Advisor } from "./sections/Advisor";
import { Faq } from "./sections/Faq";
import { Footer } from "./sections/Footer";
import { CookieConsent } from "./components/CookieConsent";

export const App = () => {
  return (
    <div className="min-h-screen w-full bg-slate-50 text-blue-950">
      <Header />
      <Hero />
      <OffersIntroduction />
      <Benefits />
      <div className="pb-10">
        <HowItWorks />
      </div>
      <Advisor />
      <Faq />
      <Footer />
      <CookieConsent />
    </div>
  );
};

export default App;
