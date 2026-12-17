import { Outlet } from "react-router-dom";
import NavbarCrossMenu from "@/components/navbars/NavbarCrossMenu";
import FooterNewsletterReveal from "@/components/sections/footer/FooterNewsletterReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-transparent text-foreground" data-button="pill" data-card="default" data-pattern="none">
      <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden">
        <img
          src="https://storage.googleapis.com/webild/users/user_3NR8KsG4i0c21TU53TWGD4EuYYQ/uploaded-1797205301608-1kiinjgr.jpg"
          alt="Biblioteka e madhe me rafte druri dhe dritë natyrale"
          className="size-full object-cover"
        />
      </div>

      <header data-webild-section="Header">
        <NavbarCrossMenu
          brand="Biblioteka Abdyl Bajraktari"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NR8KsG4i0c21TU53TWGD4EuYYQ/uploaded-1797204581338-7eoh7odq.jpg"
          navItems={[
            {
              name: "Kreu",
              href: "#hero"
            },
            {
              name: "Rreth Nesh",
              href: "#about"
            },
            {
              name: "Katalogu i Librave",
              href: "#gallery"
            },
            {
              name: "Pyetje të Shpeshta",
              href: "#faq"
            },
            {
              name: "Na Kontaktoni",
              href: "#contact-arch-window"
            }
          ]}
          contactLabel="Na Kontaktoni"
          contactHref="#contact-arch-window"
          socials={[
            {
              label: "Kodi QR",
              href: "#qr-code"
            }
          ]}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer" className="relative z-10 flex min-h-svh flex-col justify-end bg-transparent pt-[clamp(4rem,9svh,6rem)]">
        <FooterNewsletterReveal
          brand="Biblioteka Abdyl Bajraktari"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NR8KsG4i0c21TU53TWGD4EuYYQ/uploaded-1797204581338-7eoh7odq.jpg"
          socials={[]}
          message=""
          messageMuted="Shkolla 9-vjeçare Abdyl Bajraktari, Koplik"
          email=""
          newsletterTitle="Njoftohuni për librat e rinj"
          newsletterDescription="Merrni njoftime me email për titujt e rinj që shtohen në bibliotekën tonë."
          submitText="Njoftohu"
          links={[
            {
              text: "Rreth Nesh",
              href: "#about"
            },
            {
              text: "Librat",
              href: "#gallery"
            },
            {
              text: "Pyetjet",
              href: "#faq"
            },
            {
              text: "Kontakti",
              href: "#contact-arch-window"
            },
            {
              text: "Biblioteka 3D",
              href: "https://biblioteka-3ddd.netlify.app/"
            },
            {
              text: "Kodi QR",
              href: "#qr-code"
            }
          ]}
          copyright="© 2026 Biblioteka Digjitale Abdyl Bajraktari. Të gjitha të drejtat e rezervuara."
          namePlaceholder="Emri juaj"
          emailPlaceholder="Adresa email"
          successText="Faleminderit, u regjistruat për njoftime!"
          sendingText="Duke u dërguar..."
          errorText="Diçka shkoi gabim, ju lutemi provoni përsëri."
        />
      </footer>
    </div>
  );
}
