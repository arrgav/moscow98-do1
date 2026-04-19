import About from './sections/About';
import Advantages from './sections/Advantages';
import Contacts from './sections/Contacts';
import EnrollmentForm from './sections/EnrollmentForm';
import FAQ from './sections/FAQ';
import Gallery from './sections/Gallery';
import Groups from './sections/Groups';
import Header from './sections/Header';
import Hero from './sections/Hero';
import Routine from './sections/Routine';
import Sports from './sections/Sports';
import Staff from './sections/Staff';
import StickyCTA from './sections/StickyCTA';
import InteractiveBackground from './components/InteractiveBackground';

export default function App() {
  return (
    <div className="relative min-h-screen bg-white">
      <InteractiveBackground />
      <Header />
      <main>
        <Hero />
        <About />
        <Advantages />
        <Groups />
        <Gallery />
        <Routine />
        <Staff />
        <Sports />
        <FAQ />
        <EnrollmentForm />
        <Contacts />
      </main>
      <StickyCTA />
    </div>
  );
}
