import { About } from "./components/About";
import { Achievements } from "./components/Achievements";
import { BackToTop } from "./components/BackToTop";
import { CareerGoals } from "./components/CareerGoals";
import { Contact } from "./components/Contact";
import { Education } from "./components/Education";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Loader } from "./components/Loader";
import { Navbar } from "./components/Navbar";
import { Overview } from "./components/Overview";
import { PersonalLife } from "./components/PersonalLife";

export default function Home() {
  return (
    <>
      <Loader />
      <Navbar />
      <main id="main">
        <Hero />
        <Overview />
        <About />
        <Education />
        <Achievements />
        <CareerGoals />
        <PersonalLife />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
