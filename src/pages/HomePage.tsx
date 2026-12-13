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
        label="Biblioteka Digjitale • Abdyl Bajraktari"
      />

      <div id="hero" data-webild-section="HeroArchWordmark" data-webild-section-id="HeroArchWordmark-1" data-section="hero" data-scene>
        <HeroArchWordmark
          title="Zbuloni libra digjitalë për të gjithë"
          rotatingWords={[
            "libra",
            "dije",
            "histori"
          ]}
          rotateIn="middle"
          primaryButton={{
            text: "Hulumto Librat",
            href: "#gallery"
          }}
          secondaryButton={{
            text: "Na Kontaktoni",
            href: "#contact-arch-window"
          }}
          videoSrc="https://videos.pexels.com/video-files/854534/854534-hd_1280_720_50fps.mp4"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/abstract-blur-defocused-bookshelf-library_1203-9639.jpg",
              imageAlt: "Abstract blur and defocused bookshelf in library"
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
          title="Biblioteka® Abdyl Bajraktari ofron akses të barabartë në dije dhe lexim për çdo nxënës."
          imageSrc="https://img.b2bpic.net/free-photo/abstract-blur-defocused-library-book-store-shop-interior_1203-9330.jpg"
          imageAlt="Abstract blur and defocused library and book store shop interior"
          videoSrc="https://videos.pexels.com/video-files/6279705/6279705-hd_1280_720_24fps.mp4"
          curveText="Dashuria për leximin nis këtu"
          curveLabel="Rreth bibliotekës"
          playLabel="Luaj videon"
          pauseLabel="Pusho videon"
        />
      </div>

      <div id="gallery" data-webild-section="GalleryArchTrack" data-webild-section-id="GalleryArchTrack-1" data-section="gallery" data-scene data-gallery>
        <GalleryArchTrack
          title="Librat Tanë Digjitalë"
          label="( 2026 )"
          items={[
            {
              title: "Klasikët Shqiptarë",
              date: "_2026",
              imageSrc: "https://img.b2bpic.net/free-photo/white-page-notebook-spiral-notepad-ampersand-symbol-pencil-dual-background_23-2147907139.jpg",
              imageAlt: "notebook and pencil on desk",
              href: "#gallery"
            },
            {
              title: "Letërsi për Fëmijë",
              date: "_2026",
              imageSrc: "https://img.b2bpic.net/free-photo/kids-playing-with-play-dough_23-2149572102.jpg",
              imageAlt: "Kids playing with play dough",
              href: "#gallery"
            },
            {
              title: "Shkencë & Digjital",
              date: "_2026",
              imageSrc: "https://img.b2bpic.net/free-photo/science-elements-lab-with-empty-notepad_23-2148697226.jpg",
              imageAlt: "Science elements in lab with empty notepad",
              href: "#gallery"
            },
            {
              title: "Letërsi Botërore",
              date: "_2026",
              imageSrc: "https://img.b2bpic.net/free-photo/book-drink-near-scarf-leaves_23-2147885972.jpg",
              imageAlt: "Book and drink near scarf and leaves",
              href: "#gallery"
            },
            {
              title: "Poezi dhe Art",
              date: "_2026",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-flower-press-with-book_23-2150443470.jpg",
              imageAlt: "Top view flower press with book",
              href: "#gallery"
            },
            {
              title: "Biografi & Histori",
              date: "_2026",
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
              label: "Libra digjitalë në fond"
            },
            {
              value: 50,
              suffix: "+",
              label: "Zhanre të ndryshme letrare"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialStackPortraits" data-webild-section-id="TestimonialStackPortraits-1" data-section="testimonial">
        <TestimonialStackPortraits
          label="Dëshmitë"
          items={[
            {
              quote: "Platforma digjitale me lehtëson leximin e romaneve të letërsisë shqipe nga shtëpia apo gjatë udhëtimeve.",
              name: "Klea Hysa",
              role: "Nxënëse, Klasa 9-A",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-beautiful-girl-lying-grass-with-book_1262-6244.jpg"
            },
            {
              quote: "Qasja e menjëhershme te librat shkencorë dhe enciklopeditë më ndihmoi shumë me detyrat e shkollës.",
              name: "Klajdi Leka",
              role: "Nxënës, Klasa 8-B",
              imageSrc: "https://img.b2bpic.net/free-photo/boy-with-book-looking-camera_23-2148469959.jpg"
            },
            {
              quote: "Librat për fëmijë dhe me ilustrime janë shumë të lehtë për t'u shfletuar në këtë bibliotekë.",
              name: "Rina Basha",
              role: "Nxënëse, Klasa 7-C",
              imageSrc: "https://img.b2bpic.net/free-photo/smart-attractive-redhead-girl-teenage-student-studying-library-hall-reading-book_197531-22956.jpg"
            },
            {
              quote: "Është e mrekullueshme që kemi qindra tituj shqip dhe të huaj të gjithë në një vend.",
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
          description="Gjeni përgjigjet për qasjen në librat digjitalë, kodin QR dhe shërbimet e bibliotekës sonë."
          items={[
            {
              title: "Si mund të qasem në libra?",
              description: "Mjafton të zgjidhni librin e dëshiruar dhe ai do të hapet menjëherë në shfletuesin tuaj pa pasur nevojë për shkarkim."
            },
            {
              title: "A ka ndonjë kosto për leximin?",
              description: "Jo, të gjitha shërbimet e bibliotekës digjitale janë tërësisht falas për të gjithë nxënësit e shkollës Abdyl Bajraktari."
            },
            {
              title: "Ku ndodhet kodi QR?",
              description: "Kodi QR gjendet në fund të faqes sonë për verifikim të shpejtë dhe qasje direkte nga telefoni juaj."
            },
            {
              title: "A mund të lexoj jashtë shkollës?",
              description: "Po, platforma është e aksesueshme gjatë gjithë kohës nga çdo vend me lidhje interneti."
            },
            {
              title: "Çfarë zhanresh janë të disponueshme?",
              description: "Ofrojmë mbi 50 zhanre të ndryshme, duke përfshirë letërsi shqipe, letërsi të huaj, libra për fëmijë, adoleshentë dhe shkencë."
            },
            {
              title: "A punon faqja në telefon dhe tabletë?",
              description: "Po, ndërfaqja është e optimizuar për lexim të lehtë në të gjitha pajisjet celulare dhe kompjuterët."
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
          description="Keni pyetje apo sugjerime për librat e rinj në bibliotekën tonë digjitale? Dërgoni një kërkesë dhe ne do t'ju përgjigjemi."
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
