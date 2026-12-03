import HeroSection from "../../components/service/HeroSection/HeroSection";
import ServiceHeader from "../../components/service/ServiceHeader/ServiceHeader";
import Footer from "../../components/shared/Footer/Footer";
import ContactBar from "../../components/service/ContactBar/ContactBar";
import heroImage from "../../assets/imagesForServices/BüroreinigungAugsburg.png";
import CallbackForm from "../../components/service/CallbackForm/CallbackForm";
import OurServices from "../../components/service/OurServices/OurServices";
import Process from "../../components/service/Process/Process";
import Reviews from "../../components/service/Reviews/Reviews";
import ServiceArea from "../../components/service/ServiceArea/ServiceArea";
import Faq from "../../components/service/Faq/Faq";
import { bueroreinigungFaq } from "../../data/faq";
import { bueroreinigungReviews } from "../../data/reviews";
import icon1 from "../../assets/iconsForServices/BüroreinigungIcons/icon-fensterreinigung1.svg";
import icon2 from "../../assets/iconsForServices/BüroreinigungIcons/icon-glasfronten2.svg";
import icon3 from "../../assets/iconsForServices/BüroreinigungIcons/icon-wintergarten3.svg";
import icon4 from "../../assets/iconsForServices/BüroreinigungIcons/icon-fensterbank4.svg";
import Stats from "../../components/service/Stats/Stats";
import statsImage from "../../assets/statsImages/Büroreinigung.png";

function BueroreinigungPage() {
  return (
    <>
      <ServiceHeader />
      <main>
        <HeroSection
          title="Büroreinigung Augsburg"
          tagline="saubere Arbeitsplätze zum festen Monatspreis"
          text="Für Büros, Agenturen und Verwaltungen in Augsburg und Umgebung – vor oder nach Ihren Arbeitszeiten"
          image={{
            src: heroImage,
            alt: "Büroreinigung in Augsburg: Schreibtisch im Büro wird mit einem gelben Mikrofasertuch gereinigt",
            width: 1536,
            height: 1024,
            mirror: true,
          }}
        />
        <CallbackForm />
        <OurServices
          title="Unsere Leistungen in der Büroreinigung"
          subtitle="Ein sauberes Büro sorgt für gesunde Mitarbeiter und einen guten ersten Eindruck."
          icons={[
            { src: icon1, width: 96, height: 96, descriptionServices: "Arbeitsplätze, Schreibtische und Böden" },
            { src: icon2, width: 96, height: 96, descriptionServices: "Empfang, Flure und Besprechungsräume" },
            { src: icon3, width: 96, height: 96, descriptionServices: "Küchen, Teeküchen und Sanitärbereiche" },
            { src: icon4, width: 96, height: 96, descriptionServices: "Müllentsorgung und Auffüllen von Verbrauchsmaterial" },
          ]}
          bookingTitle="Wann Sie uns buchen können"
          bookingText="Täglich, wöchentlich oder nach Bedarf – vor oder nach Ihren Arbeitszeiten"
          description={
            <>
              PutzZilla ist Ihr Ansprechpartner für professionelle Büroreinigung in Augsburg: Wir reinigen{" "}
              <strong>Arbeitsplätze, Küchen und Sanitärräume</strong> gründlich und zuverlässig – ob{" "}
              <strong>Büro, Agentur, Kanzlei, Praxis oder Verwaltung</strong>. Sie erhalten ein klares
              Angebot zum festen Monatspreis ohne versteckte Kosten.
            </>
          }
        />
        <Process
          title="Wie läuft der Prozess ab?"
          steps={[
            {
              title: "Kostenlose Besichtigung Ihrer Büroräume",
              text: "Wir schauen uns Ihre Räume vor Ort an und besprechen, was, wie oft und zu welchen Zeiten gereinigt werden soll. Die Besichtigung ist kostenlos und unverbindlich.",
            },
            {
              title: "Reinigungsplan & fester Monatspreis",
              text: "Sie erhalten einen klaren Reinigungsplan und ein Festpreisangebot ohne versteckte Kosten – täglich, wöchentlich oder nach Bedarf.",
            },
            {
              title: "Zuverlässige Büroreinigung durch ein festes Team",
              text: "Ein festes Team reinigt Arbeitsplätze, Küchen und Sanitärräume gründlich – vor oder nach Ihren Arbeitszeiten, ohne Ihren Betrieb zu stören.",
            },
            {
              title: "Regelmäßige Qualitätskontrolle",
              text: "Wir prüfen die Ergebnisse regelmäßig und passen den Plan an Ihre Wünsche an. So bleibt Ihr Büro dauerhaft sauber.",
            },
          ]}
        />
        <Reviews title="Kundenstimmen" reviews={bueroreinigungReviews} />
        <Stats
          titleStart="Schon über"
          highlight="200.000 m²"
          titleEnd="gereinigt"
          text="So viel Platz brauchen rund 44 Boeing 747 Jumbo-Jets."
          note="Seit über 11 Jahren in Augsburg und Umgebung"
          badge=""
          image={{
            src: statsImage,
            alt: "Luftaufnahme: Boeing 747 Jumbo-Jets auf einem Flughafen-Vorfeld – 44 davon entsprechen 200.000 m²",
            width: 1024,
            height: 1024,
          }}
        />
        <ServiceArea
          title="Unser Einsatzgebiet: Augsburg und Umgebung"
          paragraphs={[
            "Büroreinigung bieten wir im gesamten Stadtgebiet an: Innenstadt, Oberhausen, Lechhausen, Hochzoll, Haunstetten, Göggingen, Pfersee, Kriegshaber, Univiertel und im Textilviertel.",
            "Ebenso betreuen wir Büros in Gersthofen, Neusäß, Stadtbergen, Friedberg, Königsbrunn, Bobingen, Diedorf, Mering und im Landkreis Augsburg.",
          ]}
        />
        <Faq
          title="Häufige Fragen"
          subtitle="Fragen, die uns Kunden am häufigsten stellen"
          items={bueroreinigungFaq}
        />
      </main>
      <Footer />
      <ContactBar />
    </>
  );
}

export default BueroreinigungPage;
