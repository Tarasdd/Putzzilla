import CallbackForm from "../../components/service/CallbackForm/CallbackForm";
import HeroSection from "../../components/service/HeroSection/HeroSection";
import ServiceHeader from "../../components/service/ServiceHeader/ServiceHeader";
import Footer from "../../components/shared/Footer/Footer";
import ContactBar from "../../components/service/ContactBar/ContactBar";
import OurServices from "../../components/service/OurServices/OurServices";
import Process from "../../components/service/Process/Process";
import Reviews from "../../components/service/Reviews/Reviews";
import ServiceArea from "../../components/service/ServiceArea/ServiceArea";
import Faq from "../../components/service/Faq/Faq";
import { fensterreinigungFaq } from "../../data/faq";
import Stats from "../../components/service/Stats/Stats";
import statsImage from "../../assets/statsImages/Fenster.png";
import { fensterreinigungReviews } from "../../data/reviews";
import icon1 from "../../assets/iconsForServices/BüroreinigungIcons/icon-fensterreinigung1.svg";
import icon2 from "../../assets/iconsForServices/BüroreinigungIcons/icon-glasfronten2.svg";
import icon3 from "../../assets/iconsForServices/BüroreinigungIcons/icon-wintergarten3.svg";
import icon4 from "../../assets/iconsForServices/BüroreinigungIcons/icon-fensterbank4.svg";
import heroImage from "../../assets/imagesForServices/FensterreinigungAugsburg.png";

function FensterreinigungPage() {
  return (
    <>
      <ServiceHeader />
      <main>
        <HeroSection
          title="Fensterreinigung Augsburg"
          tagline="streifenfrei, zuverlässig, zum Festpreis"
          text="Fenster, Glasfronten, Wintergärten und Rahmen – für Privat und Gewerbe in Augsburg und Umgebung"
          image={{
            src: heroImage,
            alt: "Fensterreinigung in Augsburg: Glasscheibe wird mit einem gelben Abzieher streifenfrei gereinigt",
            width: 1536,
            height: 1024,
            mirror: true,
          }}
        />
        <CallbackForm />
        <OurServices
          title="Unsere Leistungen in der Glasreinigung"
          subtitle="Saubere Fenster machen jeden Raum heller und jedes Gebäude gepflegter."
          icons={[
            { src: icon1, width: 96, height: 96, descriptionServices: "Fenster- und Rahmenreinigung innen und außen" },
            { src: icon2, width: 96, height: 96, descriptionServices: "Glasfronten, Schaufenster und Eingangsbereiche" },
            { src: icon3, width: 96, height: 96, descriptionServices: "Wintergärten, Glasdächer und Balkonverglasungen" },
            { src: icon4, width: 96, height: 96, descriptionServices: "Fensterbänke, Dichtungen und Rollladenkästen" },
          ]}
          bookingTitle="Wann Sie uns buchen können"
          bookingText="Einmalig, im festen Turnus oder nach Renovierung und Umzug"
          description={
            <>
              PutzZilla ist Ihr Ansprechpartner für professionelle Fensterreinigung in Augsburg: Wir reinigen{" "}
              <strong>Glas, Rahmen und Fensterbänke</strong> gründlich und streifenfrei – ob{" "}
              <strong>Wohnung, Einfamilienhaus, Büro, Praxis oder Ladenlokal</strong>. Sie erhalten ein klares
              Angebot ohne versteckte Kosten.
            </>
          }
        />
        <Process
          title="Wie läuft der Prozess ab?"
          steps={[
            {
              title: "Kostenlose Besichtigung Ihrer Fenster",
              text: "Wir schauen uns Ihre Fenster, Glasflächen und Rahmen vor Ort an – oder Sie schicken uns Fotos und die Anzahl der Fenster. Die Besichtigung ist kostenlos und unverbindlich.",
            },
            {
              title: "Termin & Festpreisangebot für die Fensterreinigung",
              text: "Sie erhalten ein klares Festpreisangebot ohne versteckte Kosten und wählen Ihren Wunschtermin – einmalig oder im festen Turnus.",
            },
            {
              title: "Professionelle Fensterreinigung mit professionellem Equipment",
              text: "Wir reinigen Glas, Rahmen und Fensterbänke gründlich und materialschonend mit professionellem Equipment und passenden Reinigungsmitteln.",
            },
            {
              title: "Streifenfreie Sauberkeit",
              text: "Zum Abschluss kontrollieren wir jede Scheibe. Erst wenn alles klar und streifenfrei ist, sind wir fertig.",
            },
          ]}
        />
        <Reviews title="Kundenstimmen" reviews={fensterreinigungReviews} />
        <Stats
          titleStart="Schon über"
          highlight="200.000 m²"
          titleEnd="gereinigt"
          text="Das entspricht der Fläche von über 130.000 Fenstern (à 1,5 m²)."
          note="Seit über 11 Jahren in Augsburg und Umgebung"
          badge="×130.000"
          image={{
            src: statsImage,
            alt: "Gereinigte Glasfassade eines Bürogebäudes in Augsburg",
            width: 1024,
            height: 1024,
          }}
        />
        <ServiceArea
          title="Unser Einsatzgebiet: Augsburg und Umgebung"
          paragraphs={[
            "Wir reinigen Ihre Fenster in allen Stadtteilen Augsburgs – von der Innenstadt, dem Antonsviertel und der Jakobervorstadt über Oberhausen, Lechhausen, Hochzoll und Haunstetten bis Göggingen, Pfersee, Kriegshaber, Bergheim, Inningen und das Univiertel.",
            "Auch im Umland sind wir für Sie da: Königsbrunn, Friedberg, Gersthofen, Neusäß, Stadtbergen, Bobingen, Diedorf, Mering, Kissing, Schwabmünchen und Umgebung.",
          ]}
        />
        <Faq
          title="Häufige Fragen"
          subtitle="Fragen, die uns Kunden am häufigsten stellen"
          items={fensterreinigungFaq}
        />
      </main>
      <Footer />
      <ContactBar />
    </>
  );
}

export default FensterreinigungPage;
