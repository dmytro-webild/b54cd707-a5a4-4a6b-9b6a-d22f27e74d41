import HeroArchWordmark from "@/components/sections/hero/HeroArchWordmark";
import AboutBlurStatementVideo from "@/components/sections/about/AboutBlurStatementVideo";
import GalleryArchTrack from "@/components/sections/gallery/GalleryArchTrack";
import MetricsArchBars from "@/components/sections/metrics/MetricsArchBars";
import TestimonialStackPortraits from "@/components/sections/testimonial/TestimonialStackPortraits";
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
          label="LEXIM I LIRË & FALAS • PA ABONIM"
          title="Zbuloni libra digjitalë për të gjithë"
          description="Çdokush mund të lexojë të gjithë librat tanë digjitalë lirisht dhe pa pagesë, pa pasur nevojë për asnjë abonim apo regjistrim."
          rotatingWords={[
            "libra",
            "dije",
            "histori"
          ]}
          rotateIn="middle"
          primaryButton={{
            text: "Lexo Librat Tani",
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
              imageAlt: "Room interior design"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/teenager-studying-exam_1098-2294.jpg",
              imageAlt: "Teenager studying for the exam"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/cozy-lively-home-interior-design_23-2151119026.jpg",
              imageAlt: "Cozy and lively home interior design"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/stack-various-books-table_1252-701.jpg",
              imageAlt: "Stack of various books on a table"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/pile-old-books-with-vintage-style_23-2147852289.jpg",
              imageAlt: "Pile of old books with vintage style"
            }
          ]}
          introDelay={1.5}
        />
      </div>

      <div id="about" data-webild-section="AboutBlurStatementVideo" data-webild-section-id="AboutBlurStatementVideo-1" data-section="about">
        <AboutBlurStatementVideo
          title="Biblioteka Digjitale Abdyl Bajraktari ofron akses të plotë dhe të lirë në çdo libër — pa asnjë kusht apo abonim."
          imageSrc="https://storage.googleapis.com/webild/users/user_3NR8KsG4i0c21TU53TWGD4EuYYQ/uploaded-1797205301608-1kiinjgr.jpg"
          imageAlt="Bibliotekë e madhe me rafte druri, shkallë dhe dritë natyrale"
          curveText="Hyni në bibliotekën e madhe digjitale"
          curveLabel="Qasje e Lirë në Librari"
          playLabel="Luaj videon"
          pauseLabel="Pusho videon"
        />
      </div>

      <div id="gallery" data-webild-section="GalleryArchTrack" data-webild-section-id="GalleryArchTrack-1" data-section="gallery" data-scene data-gallery>
        <GalleryArchTrack
          title="Librat Tanë Digjitalë (Pa Abonim)"
          label="( HYNI NË BIBLIOTEKË )"
          items={[
            {
              title: "Klasikët Shqiptarë",
              date: "Lexim i Lirë • Pa Abonim",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-beautiful-rpg-still-life-items_23-2149282431.jpg",
              imageAlt: "Top view on beautiful rpg still life items",
              href: "#gallery"
            },
            {
              title: "Letërsi për Fëmijë",
              date: "Lexim i Lirë • Pa Abonim",
              imageSrc: "https://img.b2bpic.net/free-photo/book_74190-1537.jpg",
              imageAlt: "Book",
              href: "#gallery"
            },
            {
              title: "Shkencë & Digjital",
              date: "Lexim i Lirë • Pa Abonim",
              imageSrc: "https://img.b2bpic.net/free-photo/stack-books-black-wooden-table_93675-135431.jpg",
              imageAlt: "Stack of books on black wooden table",
              href: "#gallery"
            },
            {
              title: "Letërsi Botërore",
              date: "Lexim i Lirë • Pa Abonim",
              imageSrc: "https://img.b2bpic.net/free-photo/different-books-arrangement-still-life_23-2149891303.jpg",
              imageAlt: "Different books arrangement still life",
              href: "#gallery"
            },
            {
              title: "Poezi dhe Art",
              date: "Lexim i Lirë • Pa Abonim",
              imageSrc: "https://img.b2bpic.net/free-photo/ancient-book-collection-old-cellar-shelves-generated-by-ai_188544-42329.jpg",
              imageAlt: "Ancient book collection in old cellar shelves generated by AI",
              href: "#gallery"
            },
            {
              title: "Biografi & Histori",
              date: "Lexim i Lirë • Pa Abonim",
              imageSrc: "https://img.b2bpic.net/free-photo/books-forming-bridge_23-2147690529.jpg",
              imageAlt: "Books forming bridge",
              href: "#gallery"
            }
          ]}
        />
      </div>

      <div id="metrics-arch-bars" data-webild-section="MetricsArchBars" data-webild-section-id="MetricsArchBars-1" data-section="metrics-arch-bars">
        <MetricsArchBars
          title="Fillim i Ri me Synime të Mëdha"
          label="Statistikat Tona"
          items={[
            {
              value: 0,
              suffix: "",
              label: "Lexues deri tani (Fillim i ri)"
            },
            {
              value: 1200,
              suffix: "+",
              label: "Libra digjitalë falas në fond"
            },
            {
              value: 50,
              suffix: "+",
              label: "Zhanre të hapura për çdokënd"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialStackPortraits" data-webild-section-id="TestimonialStackPortraits-1" data-section="testimonial">
        <TestimonialStackPortraits
          label="Dëshmitë"
          items={[
            {
              quote: "Platforma digjitale me lehtëson leximin e romaneve të letërsisë shqipe nga shtëpia apo gjatë udhëtimeve, pa pasur nevojë për abonim.",
              name: "Klea Hysa",
              role: "Nxënëse, Klasa 9-A",
              imageSrc: "https://img.b2bpic.net/free-photo/girl-with-book-looking-camera_1301-1354.jpg"
            },
            {
              quote: "Qasja e menjëhershme dhe e lirë te librat shkencorë më ndihmoi shumë me detyrat e shkollës pa asnjë pengesë.",
              name: "Klajdi Leka",
              role: "Nxënës, Klasa 8-B",
              imageSrc: "https://img.b2bpic.net/free-photo/profile-portrait-hardworking-concentrated-male-student-with-hair-knot-working-course-paper_343059-114.jpg"
            },
            {
              quote: "Librat për fëmijë janë shumë të lehtë për t'u shfletuar dhe absolutisht falas për çdokënd.",
              name: "Rina Basha",
              role: "Nxënëse, Klasa 7-C",
              imageSrc: "https://img.b2bpic.net/free-photo/guy-with-book-making-thumb-up-gesture_23-2147679277.jpg"
            },
            {
              quote: "Është e mrekullueshme që kemi qindra tituj shqip dhe të huaj të gjithë të hapur pa asnjë pagesë.",
              name: "Dritan Dervishi",
              role: "Nxënës, Klasa 9-B",
              imageSrc: "https://img.b2bpic.net/free-photo/black-man-two-girls-reading-book_613910-16763.jpg"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqBlurAccordion" data-webild-section-id="FaqBlurAccordion-1" data-section="faq">
        <FaqBlurAccordion
          title="Pyetje të shpeshta"
          description="Gjeni përgjigjet për leximin e lirë, qasjen e menjëhershme pa abonim dhe shërbimet e bibliotekës sonë."
          items={[
            {
              title: "A duhet të abonohem apo regjistrohem për të lexuar?",
              description: "Jo, absolutisht! Të gjithë librat tanë digjitalë mund të lexohen nga çdokush lirisht, pa pasur nevojë për asnjë abonim, regjistrim apo pagesë."
            },
            {
              title: "Si mund të qasem në libra?",
              description: "Mjafton të zgjidhni titullin që dëshironi te katalogu dhe ai hapet menjëherë për lexim falas në shfletuesin tuaj."
            },
            {
              title: "A ka ndonjë kosto apo tarifë fshehur?",
              description: "Jo, të gjitha shërbimet dhe librat e bibliotekës digjitale janë 100% falas për të gjithë nxënësit dhe lexuesit."
            },
            {
              title: "Ku ndodhet kodi QR?",
              description: "Kodi QR gjendet në faqen tonë për verifikim të shpejtë dhe qasje direkte me telefon nga çdo vend."
            },
            {
              title: "A mund të lexoj nga çdo pajisje?",
              description: "Po, platforma është e hapur për çdokënd, 24/7, në telefon, tabletë apo kompjuter pa kufizime."
            },
            {
              title: "Çfarë zhanresh janë të disponueshme?",
              description: "Ofrojmë mbi 50 zhanre të ndryshme letrare, nga klasikët shqiptarë, letërsia botërore, librat për fëmijë deri te shkenca."
            },
            {
              title: "Si mund të kërkoj një titull specifik?",
              description: "Mund të dërgoni një kërkesë përmes formës së kontaktit në faqe dhe stafi ynë do t'ju ndihmojë ta gjeni."
            }
          ]}
        />
      </div>

      <div id="contact-arch-window" data-webild-section="ContactArchWindow" data-webild-section-id="ContactArchWindow-1" data-section="contact-arch-window">
        <ContactArchWindow
          title="Na Kontaktoni për Çdo Pyetje"
          description="Keni pyetje apo sugjerime për librat e rinj falas në bibliotekën tonë digjitale? Dërgoni një mesazh dhe ne do t'ju përgjigjemi."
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
