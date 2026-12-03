import AppointmentSection from "../../components/home/AppointmentSection/AppointmentSection";
import CallRequestForm from "../../components/shared/CallRequestForm/CallRequestForm";
import ClientsSection from "../../components/home/ClientsSection/ClientsSection";
import ContactForm from "../../components/shared/ContactForm/ContactForm";
import ConvincedSection from "../../components/home/ConvincedSection/ConvincedSection";
import DevicesSection from "../../components/home/DevicesSection/DeviceSection";
import Footer from "../../components/shared/Footer/Footer";
import Header from "../../components/home/Header/Header";
import HeroSection from "../../components/home/HeroSection/HeroSection";
import OurServicesSection from "../../components/home/OurServicesSection/OurServicesSection";
import VipBenefits from "../../components/home/VipBenefits/VipBenefits";
import VIPSection from "../../components/home/VIPSection/VIPSection";

function MainPage() {

  return (
    <>
      <Header />
      <HeroSection />
      <DevicesSection />
      <OurServicesSection />
      <AppointmentSection />
      <ContactForm />
      <VIPSection />
      <VipBenefits />
      <ClientsSection />
      <CallRequestForm />
      <ConvincedSection />
      <Footer />
    </>
  )
}

export default MainPage;