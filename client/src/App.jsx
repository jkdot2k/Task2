import ComparisonSection from "./components/ComparisonSection";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Navbar from "./components/Navbar"; // adjust path if needed
import PowerhouseSection from "./components/PowerhouseSection";
import SalesSolutions from "./components/SalesSolutions";
import SupportedLeadCRM from "./components/SupportedLeadCRM";
import Testimonials from "./components/Testimonials";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <Navbar />
      <Hero />
      <Features/>
      <ComparisonSection />
      <HowItWorks />
      <Testimonials/>
      <SalesSolutions/>
      <SupportedLeadCRM/>
      <PowerhouseSection/>
      <Footer/>
    </div>
  );
}

export default App;
