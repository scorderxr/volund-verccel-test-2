import Image from "next/image";
import HeroParallax from "./components/HeroParallax";
import ImageParallax from "./components/ImageParallax";
import AnimatedButton from "./components/AnimatedButton";
import TextReveal from "./components/TextReveal";
import TeamCarousel from "./components/TeamCarousel";

const teamMembers = [
  {
    name: "Eric\nHostetler",
    title: "CEO",
    photo: "/images/team-eric-62910d.png",
    logos: "/images/logos-eric.svg",
  },
  {
    name: "Ken\nSpaulding",
    title: "CMO",
    photo: "/images/team-ken-4e26a0.png",
    logos: "/images/logos-ken.svg",
  },
  {
    name: "Steven\nStanley, PhD",
    title: "CTO",
    photo: "/images/team-steven-5f9906.png",
    logos: "/images/logos-steven.svg",
  },
  {
    name: "James\nSonntag",
    title: "COO",
    photo: "/images/team-james-6d449e.png",
    logos: "/images/logos-james.svg",
  },
];

export default function Home() {
  return (
    <>
      {/* ===== SECTION 1: HERO ===== */}
      <section className="relative h-[588px] w-full overflow-hidden md:h-screen md:min-h-[700px]">
        <HeroParallax
          videoSrc="/Volund Website Header.mp4"
          alt="Volund Manufacturing facility"
        />
        <div className="absolute inset-0 flex flex-col">
          {/* Navbar */}
          <nav className="flex w-full items-center justify-between px-3 pt-[42px] md:px-[120px] md:pt-[44px]">
            <Image
              src="/images/logo.svg"
              alt="Volund Manufacturing"
              width={173}
              height={70}
              className="h-10 w-auto md:h-[70px]"
              priority
            />
            <div className="flex items-center gap-[15px] md:gap-10">
              <a
                href="#jobs"
                className="text-[9px] font-bold uppercase tracking-[0.04em] text-white md:text-xs"
              >
                jobs
              </a>
              <AnimatedButton
                href="#contact"
                className="rounded-[2px] p-2 text-[9px] font-bold uppercase tracking-[0.04em] md:rounded md:px-6 md:py-3 md:text-xs"
              >
                contact
              </AnimatedButton>
            </div>
          </nav>

          {/* Hero headline — positioned at ~25% from top per Figma (228px in 900px) */}
          <div className="absolute left-3 top-[140px] md:left-[120px] md:top-[228px]">
            <h1 className="text-[40px] font-extrabold leading-[0.9] tracking-[-0.04em] text-white md:text-[80px]">
              Propulsion
              <br />
              at Scale
            </h1>
          </div>
        </div>
      </section>

      {/* ===== SECTION 2: MISSION (Orange) ===== */}
      <section className="bg-volund-orange px-3 py-[80px] md:flex md:h-screen md:min-h-[700px] md:items-center md:justify-center md:px-[120px] md:py-0">
        <div className="md:text-center">
          <TextReveal
            as="p"
            className="max-w-[294px] text-[32px] font-extrabold leading-[0.9] tracking-[-0.04em] text-volund-darker md:mx-auto md:max-w-[843px] md:text-[64px]"
          >
            Volund is building propulsion for America&apos;s next industrial revolution—attritable, low-cost turbines engineered for the scale modern deterrence requires.
          </TextReveal>
        </div>
      </section>

      {/* ===== SECTION 3: SPLIT LAYOUT (text left, image right) ===== */}
      <section className="bg-volund-dark">
        {/* Mobile: image on top */}
        <div className="relative aspect-[375/347] w-full overflow-hidden md:hidden">
          <ImageParallax
            src="/images/about-image.jpg"
            alt="Volund engine component"
            className="object-cover"
          />
        </div>
        <div className="px-[42px] py-[90px] md:px-[120px] md:py-[140px]">
          <div className="flex flex-col items-center gap-10 md:flex-row md:items-center md:justify-between md:gap-[129px]">
            <TextReveal
              as="p"
              className="max-w-[290px] text-center text-[20px] font-semibold leading-[1.1] tracking-[-0.04em] text-volund-muted md:max-w-[503px] md:shrink-0 md:text-left md:text-[40px] md:font-medium"
              disableSplit
            >
              <>
                Propulsion systems were built for performance, not scale.
                <br />
                <br />
                That model no longer holds.
              </>
            </TextReveal>
            {/* Desktop only: image inline */}
            <div className="relative hidden aspect-[608/363] w-full overflow-hidden md:block md:flex-1 md:max-w-[900px]">
              <ImageParallax
                src="/images/about-image-desktop-352ab4.png"
                alt="Volund engine component"
                sizes="(min-width: 768px) 50vw, 100vw"
                quality={90}
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 4: FACTORY — Chrome turbine (full bleed) ===== */}
      <section className="relative h-[600px] w-full overflow-hidden md:h-screen md:max-h-[900px] md:min-h-[600px]">
        <Image
          src="/images/factory-2-mobile-141e8a.png"
          alt="Volund manufacturing facility"
          fill
          sizes="100vw"
          quality={90}
          className="object-cover md:hidden"
        />
        <Image
          src="/images/factory-2.jpg"
          alt="Volund manufacturing facility"
          fill
          sizes="100vw"
          quality={90}
          className="hidden object-cover object-bottom md:block"
        />
        <div className="absolute inset-0 flex items-end px-3 pb-[64px] pr-[122px] md:items-start md:justify-end md:px-[120px] md:pt-[140px] md:pb-0">
          <div className="max-w-[260px] md:max-w-[397px]">
            <TextReveal
              as="h2"
              className="text-[32px] font-extrabold leading-[0.9] tracking-[-0.04em] text-volund-light md:text-[64px]"
            >
              Designed for production at scale.
            </TextReveal>
            <TextReveal
              as="p"
              className="mt-5 text-sm font-medium leading-[1.3] text-volund-muted md:mt-8 md:text-xl"
            >
              Attritable turbines engineered for repeatability and high-rate manufacturing.
            </TextReveal>
          </div>
        </div>
      </section>

      {/* ===== SECTION 5: FACTORY — "A vertically integrated factory" (gradient overlay) ===== */}
      <section className="relative h-[458px] w-full overflow-hidden md:aspect-[1440/900] md:h-auto">
        <Image
          src="/images/factory-3-mobile-1cc284.png"
          alt="Volund integrated manufacturing"
          fill
          sizes="100vw"
          quality={95}
          className="object-cover md:hidden"
        />
        <Image
          src="/images/factory-3-desktop-4faf1e.png"
          alt="Volund integrated manufacturing"
          fill
          sizes="100vw"
          quality={95}
          className="hidden object-cover md:block"
        />
        <div className="absolute inset-x-0 bottom-0 h-[219px] bg-gradient-to-t from-black/75 to-transparent md:h-[266px]" />
        <div className="absolute inset-0 flex items-end px-3 pb-[64px] pr-[100px] md:justify-end md:px-[120px] md:pb-[140px]">
          <div className="max-w-[279px] md:max-w-[397px]">
            <TextReveal
              as="h2"
              className="text-[32px] font-extrabold leading-[0.9] tracking-[-0.04em] text-volund-light md:text-white md:text-[64px]"
            >
              A vertically integrated factory.
            </TextReveal>
            <TextReveal
              as="p"
              className="mt-5 text-sm font-medium leading-[1.3] text-volund-muted md:mt-8 md:text-white md:text-xl"
            >
              One system from design through production.
            </TextReveal>
          </div>
        </div>
      </section>

      {/* Wrapper: sticky rollover — "Our Team" scrolls over "The factory" */}
      <div>
      {/* ===== SECTION 6: FACTORY — "The factory is the innovation" (repeat) ===== */}
      <section className="sticky top-0 z-0 h-[600px] w-full overflow-hidden md:h-screen md:max-h-[900px] md:min-h-[600px]">
        <Image
          src="/images/factory-1-mobile-4d5718.png"
          alt="Volund precision manufacturing"
          fill
          sizes="100vw"
          quality={95}
          className="object-cover md:hidden"
        />
        <Image
          src="/images/factory-1-desktop-612757.png"
          alt="Volund precision manufacturing"
          fill
          sizes="100vw"
          quality={95}
          className="hidden object-cover md:block"
        />
        <div className="absolute inset-0 flex items-start px-3 pt-[64px] pr-[100px] md:items-end md:justify-end md:px-[120px] md:pt-0 md:pb-[140px]">
          <div className="max-w-[263px] md:max-w-[397px]">
            <TextReveal
              as="h2"
              className="text-[32px] font-extrabold leading-[0.9] tracking-[-0.04em] text-volund-light md:text-[64px]"
            >
              The factory is the innovation.
            </TextReveal>
            <TextReveal
              as="p"
              className="mt-5 text-sm font-medium leading-[1.3] text-volund-muted md:mt-8 md:text-xl"
            >
              Deterrence is defined by the ability to produce at scale.
            </TextReveal>
          </div>
        </div>
      </section>

      {/* ===== SECTION 7: TEAM ===== */}
      <section className="relative z-10 bg-black py-[64px] md:px-[120px] md:py-[140px]" id="team">
        <div>
          <TeamCarousel
            members={teamMembers}
            title={
              <TextReveal
                as="h2"
                className="text-left text-[32px] font-extrabold leading-[0.9] tracking-[-0.04em] text-volund-light md:text-[64px]"
              >
                Our Team
              </TextReveal>
            }
          />
        </div>
      </section>
      </div>

      {/* ===== FOOTER ===== */}
      <footer className="bg-volund-darker px-3 py-[64px] md:px-[120px] md:py-[140px]">
        <div className="flex flex-col gap-[37px] md:gap-[10px]">
          {/* Mobile footer layout */}
          <div className="flex flex-col gap-[37px] md:hidden">
            {/* Contact + Legal + Socials (wrapping row: contact|privacy on row 1, socials on row 2) */}
            <div className="flex flex-wrap items-start gap-y-[7px]">
              <AnimatedButton
                href="#contact"
                id="contact"
                className="w-[170px] rounded-[2px] p-2 text-[13px] font-bold uppercase tracking-[0.04em]"
              >
                contact
              </AnimatedButton>
              <p className="ml-auto w-[121px] whitespace-pre-line text-right text-[10px] font-light leading-[1.3] text-volund-muted">
                {`Privacy Policy\nCookie Policy\n\n© 2026 Volund`}
              </p>
              <div className="flex w-full items-center gap-[18px] [&_img]:brightness-[1.6]">
                <a href="#" aria-label="Instagram">
                  <Image src="/images/icon-instagram.svg" alt="" width={29} height={29} />
                </a>
                <a href="#" aria-label="X">
                  <Image src="/images/icon-x.svg" alt="" width={29} height={29} />
                </a>
                <a href="#" aria-label="YouTube">
                  <Image src="/images/icon-youtube.svg" alt="" width={29} height={29} />
                </a>
                <a href="#" aria-label="LinkedIn">
                  <Image src="/images/icon-linkedin.svg" alt="" width={29} height={29} />
                </a>
              </div>
            </div>
            {/* Map with overlaid Headquarters label beside the orange pin */}
            <div className="relative">
              <Image
                src="/images/footer-map.svg"
                alt="Location map"
                width={351}
                height={213}
                className="h-auto w-full"
              />
              <p className="absolute bottom-[9.86%] left-[5.41%] text-[12px] font-light leading-[1.3] text-white">
                Headquarters
                <br />
                Huntington Beach, CA
              </p>
            </div>
          </div>

          {/* Desktop footer row */}
          <div className="hidden md:flex md:items-start md:justify-between md:gap-6">
            {/* Social icons */}
            <div className="flex items-center gap-[19px] [&_img]:brightness-[1.6]">
              <a href="#" aria-label="Instagram">
                <Image src="/images/icon-instagram.svg" alt="" width={45} height={45} />
              </a>
              <a href="#" aria-label="X">
                <Image src="/images/icon-x.svg" alt="" width={45} height={45} />
              </a>
              <a href="#" aria-label="YouTube">
                <Image src="/images/icon-youtube.svg" alt="" width={45} height={45} />
              </a>
              <a href="#" aria-label="LinkedIn">
                <Image src="/images/icon-linkedin.svg" alt="" width={45} height={45} />
              </a>
            </div>
            <div className="flex items-center gap-4">
              <AnimatedButton
                href="#contact"
                className="rounded-[4px] px-[21px] py-[13.5px] text-[12px] font-bold uppercase tracking-[0.04em]"
              >
                contact
              </AnimatedButton>
              <div className="text-[16px] font-light leading-[1.3] text-volund-muted">
                <p>Headquarters</p>
                <p>Huntington Beach, CA</p>
              </div>
            </div>
            <Image
              src="/images/footer-map.svg"
              alt="Location map"
              width={292}
              height={178}
            />
            <div className="text-right text-[16px] font-light leading-[1.3] text-volund-muted">
              <p>Privacy Policy</p>
              <p>Cookie Policy</p>
              <p className="mt-[83px]">&copy; 2026 Volund</p>
            </div>
          </div>

          {/* Bottom: Large wordmark */}
          <div>
            <Image
              src="/images/logo-dark.svg"
              alt="Volund Manufacturing"
              width={293}
              height={118}
              className="h-auto w-[170px] brightness-[2] md:h-[118px] md:w-auto"
            />
          </div>
        </div>
      </footer>
    </>
  );
}
