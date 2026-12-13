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
          videoSrc="https://videos.pexels.com/video-files/854534/854534-hd_1280_720_50fps.mp4"
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NR8KsG4i0c21TU53TWGD4EuYYQ/uploaded-1797204949929-dvcqzzwc.jpg?_wi=1",
              imageAlt: "Biblioteka klasike me rafte druri dhe dritë natyrale"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/lello-bookstore-with-wooden-staircase-historic-center-porto-portugal_181624-43885.jpg",
              imageAlt: "Lello Bookstore with a wooden staircase in the historic center of Porto, Portugal"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/student-makes-exam-preparations-university-library-with-classmates_482257-126325.jpg",
              imageAlt: "Student makes exam preparations at the university library with classmates"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/interior-details-inside-church-lamps-stainedglass-windows_169016-21735.jpg",
              imageAlt: "Interior details inside the church lamps and stainedglass windows"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-bookshelf-minimalist-living-space_23-2151972921.jpg",
              imageAlt: "Stylish bookshelf and minimalist living space"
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
          bgImage="https://storage.googleapis.com/webild/users/user_3NR8KsG4i0c21TU53TWGD4EuYYQ/uploaded-1797205301608-1kiinjgr.jpg"
          items={[
            {
              title: "Klasikët Shqiptarë",
              date: "Lexim i Lirë • Pa Abonim",
              imageSrc: "https://img.b2bpic.net/free-photo/white-page-notebook-spiral-notepad-ampersand-symbol-pencil-dual-background_23-2147907139.jpg",
              imageAlt: "notebook and pencil on desk",
              href: "#gallery"
            },
            {
              title: "Letërsi për Fëmijë",
              date: "Lexim i Lirë • Pa Abonim",
              imageSrc: "https://img.b2bpic.net/free-photo/kids-playing-with-play-dough_23-2149572102.jpg",
              imageAlt: "Kids playing with play dough",
              href: "#gallery"
            },
            {
              title: "Shkencë & Digjital",
              date: "Lexim i Lirë • Pa Abonim",
              imageSrc: "https://img.b2bpic.net/free-photo/science-elements-lab-with-empty-notepad_23-2148697226.jpg",
              imageAlt: "Science elements in lab with empty notepad",
              href: "#gallery"
            },
            {
              title: "Letërsi Botërore",
              date: "Lexim i Lirë • Pa Abonim",
              imageSrc: "https://img.b2bpic.net/free-photo/book-drink-near-scarf-leaves_23-2147885972.jpg",
              imageAlt: "Book and drink near scarf and leaves",
              href: "#gallery"
            },
            {
              title: "Poezi dhe Art",
              date: "Lexim i Lirë • Pa Abonim",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-flower-press-with-book_23-2150443470.jpg",
              imageAlt: "Top view flower press with book",
              href: "#gallery"
            },
            {
              title: "Biografi & Histori",
              date: "Lexim i Lirë • Pa Abonim",
              imageSrc: "https://img.b2bpic.net/free-photo/two-stacks-books-put-ground_23-2147663500.jpg",
              imageAlt: "Two stacks of books put on ground",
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
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-beautiful-girl-lying-grass-with-book_1262-6244.jpg"
            },
            {
              quote: "Qasja e menjëhershme dhe e lirë te librat shkencorë më ndihmoi shumë me detyrat e shkollës pa asnjë pengesë.",
              name: "Klajdi Leka",
              role: "Nxënës, Klasa 8-B",
              imageSrc: "https://img.b2bpic.net/free-photo/boy-with-book-looking-camera_23-2148469959.jpg"
            },
            {
              quote: "Librat për fëmijë janë shumë të lehtë për t'u shfletuar dhe absolutisht falas për çdokënd.",
              name: "Rina Basha",
              role: "Nxënëse, Klasa 7-C",
              imageSrc: "https://img.b2bpic.net/free-photo/smart-attractive-redhead-girl-teenage-student-studying-library-hall-reading-book_197531-22956.jpg"
            },
            {
              quote: "Është e mrekullueshme që kemi qindra tituj shqip dhe të huaj të gjithë të hapur pa asnjë pagesë.",
              name: "Dritan Dervishi",
              role: "Nxënës, Klasa 9-B",
              imageSrc: "https://img.b2bpic.net/free-photo/man-studying-sitting-bench-outdoors_23-2147850671.jpg"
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
