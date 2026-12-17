import HeroArchWordmark from "@/components/sections/hero/HeroArchWordmark";
import AboutBlurStatementVideo from "@/components/sections/about/AboutBlurStatementVideo";
import GalleryArchTrack from "@/components/sections/gallery/GalleryArchTrack";
import FaqBlurAccordion from "@/components/sections/faq/FaqBlurAccordion";
import ContactArchWindow from "@/components/sections/contact/ContactArchWindow";
import LoaderArchRise from "@/components/loaders/LoaderArchRise";

export default function HomePage() {
  return (
    <>
      <LoaderArchRise
        label="Biblioteka Digjitale • Pa Abonim • Falas për të Gjithë"
      />

      <div id="hero" data-webild-section="HeroArchWordmark" data-webild-section-id="HeroArchWordmark-1" data-section="hero" data-scene>
        <HeroArchWordmark
          label="BIBLIOTEKË FALAS • PA ABONIM"
          title="Zbuloni libra digjitalë për të gjithë"
          description="Biblioteka digjitale e shkollës Abdyl Bajraktari, me letërsi shqipe dhe të huaj për fëmijë dhe adoleshentë, në të gjitha zhanret. Falas për këdo, pa abonim. Kërkoni librin që ju duhet dhe ne ju përgjigjemi."
          rotatingWords={[
            "libra",
            "dije",
            "histori"
          ]}
          rotateIn="middle"
          primaryButton={{
            text: "Shiko Zhanret",
            href: "#gallery"
          }}
          secondaryButton={{
            text: "Pyetje & Informacione",
            href: "#faq"
          }}
          videoSrc="https://videos.pexels.com/video-files/11833936/11833936-hd_1280_720_30fps.mp4"
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NR8KsG4i0c21TU53TWGD4EuYYQ/uploaded-1797204949929-dvcqzzwc.jpg?_wi=1",
              imageAlt: "Biblioteka klasike me rafte druri dhe dritë natyrale"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/room-interior-design_23-2148899444.jpg",
              imageAlt: "Dhomë leximi me libra"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/teenager-studying-exam_1098-2294.jpg",
              imageAlt: "Nxënës duke lexuar"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/cozy-lively-home-interior-design_23-2151119026.jpg",
              imageAlt: "Kënd i ngrohtë leximi"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/stack-various-books-table_1252-701.jpg?_wi=1",
              imageAlt: "Libra të ndryshëm mbi tavolinë"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/pile-old-books-with-vintage-style_23-2147852289.jpg?_wi=1",
              imageAlt: "Libra të vjetër"
            }
          ]}
          introDelay={1.5}
        />
      </div>

      <div id="about" data-webild-section="AboutBlurStatementVideo" data-webild-section-id="AboutBlurStatementVideo-1" data-section="about">
        <AboutBlurStatementVideo
          title="Biblioteka Digjitale Abdyl Bajraktari është e hapur për këdo, pa asnjë kusht dhe pa abonim."
          curveText="Hyni në bibliotekën e madhe digjitale"
          curveLabel="Qasje e Lirë në Bibliotekë"
          playLabel="Luaj videon"
          pauseLabel="Pusho videon"
        />
      </div>

      <div id="gallery" data-webild-section="GalleryArchTrack" data-webild-section-id="GalleryArchTrack-1" data-section="gallery" data-scene data-gallery>
        <GalleryArchTrack
          title="Zhanret e Bibliotekës"
          label="( KËRKONI NJË LIBËR )"
          items={[
            {
              title: "Klasikët Shqiptarë",
              date: "Falas • Pa abonim",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-beautiful-rpg-still-life-items_23-2149282431.jpg",
              imageAlt: "Libër i hapur mbi tavolinë",
              href: "#contact-arch-window"
            },
            {
              title: "Letërsi për Fëmijë",
              date: "Falas • Pa abonim",
              imageSrc: "https://img.b2bpic.net/free-photo/book_74190-1537.jpg",
              imageAlt: "Libër",
              href: "#contact-arch-window"
            },
            {
              title: "Shkencë & Digjital",
              date: "Falas • Pa abonim",
              imageSrc: "https://img.b2bpic.net/free-photo/stack-various-books-table_1252-701.jpg?_wi=2",
              imageAlt: "Libra të ndryshëm mbi tavolinë",
              href: "#contact-arch-window"
            },
            {
              title: "Letërsi Botërore",
              date: "Falas • Pa abonim",
              imageSrc: "https://img.b2bpic.net/free-photo/different-books-arrangement-still-life_23-2149891303.jpg",
              imageAlt: "Libra të renditur",
              href: "#contact-arch-window"
            },
            {
              title: "Poezi dhe Art",
              date: "Falas • Pa abonim",
              imageSrc: "https://img.b2bpic.net/free-photo/ancient-book-collection-old-cellar-shelves-generated-by-ai_188544-42329.jpg",
              imageAlt: "Rafte me libra të vjetër",
              href: "#contact-arch-window"
            },
            {
              title: "Biografi & Histori",
              date: "Falas • Pa abonim",
              imageSrc: "https://img.b2bpic.net/free-photo/pile-old-books-with-vintage-style_23-2147852289.jpg?_wi=2",
              imageAlt: "Libra të vjetër",
              href: "#contact-arch-window"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqBlurAccordion" data-webild-section-id="FaqBlurAccordion-1" data-section="faq">
        <FaqBlurAccordion
          title="Pyetje të shpeshta"
          description="Gjeni përgjigjet për bibliotekën, qasjen pa abonim dhe kërkesat për libra."
          items={[
            {
              title: "A duhet të abonohem apo të paguaj?",
              description: "Jo. Biblioteka është për këdo, pa abonim dhe pa pagesë."
            },
            {
              title: "A mund të lexoj libra direkt në faqe?",
              description: "Katalogu digjital po përgatitet. Deri atëherë, kërkoni librin që ju duhet përmes formës dhe ne ju përgjigjemi."
            },
            {
              title: "Si mund të kërkoj një libër?",
              description: "Zgjidhni zhanrin te katalogu ose na shkruani përmes formës së kontaktit dhe ju ndihmojmë ta gjeni."
            },
            {
              title: "A ka ndonjë kosto apo tarifë të fshehur?",
              description: "Jo, biblioteka digjitale është falas për të gjithë nxënësit dhe lexuesit."
            },
            {
              title: "Ku ndodhet kodi QR?",
              description: "Kodi QR është në fund të faqes. Skanojeni me telefon për ta hapur faqen menjëherë."
            },
            {
              title: "A hapet faqja nga çdo pajisje?",
              description: "Po, faqja hapet në telefon, tabletë dhe kompjuter."
            },
            {
              title: "Çfarë zhanresh ka biblioteka?",
              description: "Letërsi shqipe dhe të huaj për fëmijë dhe adoleshentë, në të gjitha zhanret."
            },
            {
              title: "Si mund të sugjeroj një titull?",
              description: "Dërgoni një kërkesë përmes formës së kontaktit në faqe."
            }
          ]}
        />
      </div>

      <div id="contact-arch-window" data-webild-section="ContactArchWindow" data-webild-section-id="ContactArchWindow-1" data-section="contact-arch-window">
        <ContactArchWindow
          title="Na Kontaktoni për Çdo Pyetje"
          description="Keni pyetje apo doni të kërkoni një libër? Dërgoni një mesazh dhe ne do t'ju përgjigjemi."
          projectTypes={[
            "Letërsi Shqipe",
            "Letërsi e Huaj",
            "Librat për Fëmijë",
            "Sugjerim Libri"
          ]}
          submitText="Dërgo Mesazhin"
          successTitle="Mesazhi u dërgua me sukses"
          successDescription="Faleminderit! Do t'ju përgjigjemi sa më shpejt të jetë e mundur."
          sendingText="Duke dërguar..."
          errorText="Mesazhi nuk u dërgua, provoni përsëri"
          fields={{
            name: "Emri dhe Mbiemri",
            email: "Adresa Email",
            projectType: "Kategoria ose Zhanri",
            message: "Mesazhi juaj"
          }}
        />
      </div>
    </>
  );
}
