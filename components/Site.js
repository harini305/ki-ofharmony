"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { galleryImages, heroImages, reikiOptions, yogaClasses } from "@/data/content";
import WhatsAppIcon from "./WhatsAppIcon";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const navigation = [
  ["About", "about"],
  ["Reiki", "reiki"],
  ["Yoga", "yoga"],
  ["Schedule", "schedule"],
  ["Gallery", "gallery"],
];

const whatsappUrl =
  "https://wa.me/6282340218508?text=Hello%20Naomi%2C%20I%27d%20like%20to%20ask%20about%20a%20session.";

function Header({ active, scrolled, hidden, menuOpen, setMenuOpen }) {
  const closeMenu = () => setMenuOpen(false);
  const solid = scrolled || menuOpen;

  return (
    <>
      <header
        className={`site-header ${solid ? "is-solid" : ""} ${hidden && !menuOpen ? "is-hidden" : ""}`}
      >
        <Link
          href="#home"
          className="brand"
          aria-label="Ki Of Harmony home"
          prefetch={false}
          onClick={closeMenu}
        >
          <Image
            src={solid ? "/images/logo-black.png" : "/images/logo-white.png"}
            alt="Ki Of Harmony Reiki and Yoga"
            width={1024}
            height={331}
            priority
          />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([label, id]) => (
            <Link
              key={id}
              href={`#${id}`}
              prefetch={false}
              className={active === id ? "active" : ""}
              aria-current={active === id ? "location" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link className="button header-cta" href="#contact" prefetch={false}>
          Contact us
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </header>
      <div
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          {navigation.map(([label, id]) => (
            <Link
              key={id}
              href={`#${id}`}
              prefetch={false}
              tabIndex={menuOpen ? 0 : -1}
              onClick={closeMenu}
            >
              {label}
            </Link>
          ))}
          <Link
            className="button button-dark"
            href="#contact"
            prefetch={false}
            tabIndex={menuOpen ? 0 : -1}
            onClick={closeMenu}
          >
            Contact us
          </Link>
        </nav>
        <p>Reiki sessions, courses and yoga classes with Naomi.</p>
      </div>
    </>
  );
}

function ReikiExplorer() {
  const [active, setActive] = useState(0);
  const option = reikiOptions[active];

  return (
    <div className="reiki-layout">
      <div className="reiki-media" data-reveal>
        <div className="reiki-visual">
          {reikiOptions.map((item, index) => (
            <Image
              key={item.name}
              className={index === active ? "is-active" : ""}
              src={item.image}
              alt={index === active ? item.alt : ""}
              fill
              sizes="(max-width: 800px) 80vw, 36vw"
            />
          ))}
        </div>
        <div className="reiki-side-images">
          <div>
            <Image src="/images/hero-sound.webp" alt="Hands-on Reiki treatment" fill sizes="180px" />
          </div>
          <div>
            <Image src="/images/meditation-yoga.webp" alt="Crystal singing bowls and plants" fill sizes="180px" />
          </div>
        </div>
      </div>
      <div className="reiki-content" data-reveal>
        <div className="reiki-tabs" role="tablist" aria-label="Reiki offerings">
          {reikiOptions.map((item, index) => (
            <button
              key={item.name}
              type="button"
              role="tab"
              aria-selected={active === index}
              aria-controls="reiki-panel"
              className={active === index ? "is-active" : ""}
              onClick={() => setActive(index)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div id="reiki-panel" role="tabpanel" className="reiki-panel">
          <h3>{option.title}</h3>
          <p>{option.description}</p>
          <p className="offering-detail">{option.detail}</p>
        </div>
        <Link className="button button-light" href="#contact" prefetch={false}>
          Enquire about Reiki
        </Link>
        <blockquote className="reiki-quote">
          “It is a practice that relieves not only the external, physical sufferings, but the internal sufferings and obscuration of humankind.”
          <cite>Dr. Usui</cite>
        </blockquote>
      </div>
    </div>
  );
}

function Gallery() {
  const [active, setActive] = useState(0);
  const galleryRef = useRef(null);
  const activeRef = useRef(0);
  const scrollTriggerRef = useRef(null);

  const show = (index) => {
    const next = (index + galleryImages.length) % galleryImages.length;
    activeRef.current = next;
    setActive(next);
  };

  const goTo = (index) => {
    const next = (index + galleryImages.length) % galleryImages.length;
    const trigger = scrollTriggerRef.current;
    if (trigger) {
      const progress = next / (galleryImages.length - 1);
      window.scrollTo({
        top: trigger.start + (trigger.end - trigger.start) * progress,
        behavior: "smooth",
      });
    }
    show(next);
  };

  useEffect(() => {
    const node = galleryRef.current;
    const autoplay = window.matchMedia("(max-width: 900px) and (prefers-reduced-motion: no-preference)");
    if (!node) return undefined;

    let interval;
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearInterval(interval);
        if (entry.isIntersecting && autoplay.matches) {
          interval = window.setInterval(() => show(activeRef.current + 1), 3600);
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      window.clearInterval(interval);
    };
  }, []);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
        const section = galleryRef.current.closest("section");
        const trigger = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const next = Math.round(self.progress * (galleryImages.length - 1));
            if (next !== activeRef.current) {
              activeRef.current = next;
              setActive(next);
            }
          },
        });
        scrollTriggerRef.current = trigger;
        return () => {
          scrollTriggerRef.current = null;
          trigger.kill();
        };
      });
      return () => media.revert();
    },
    { scope: galleryRef },
  );

  return (
    <div className="gallery-layout" ref={galleryRef}>
      <div className="gallery-copy" data-reveal>
        <h2>Space to move, breathe and be</h2>
        <p>
          Explore inner peace through practices that integrate mindfulness, energy and movement.
        </p>
        <div className="gallery-thumbnails" aria-label="Choose a photograph">
          {galleryImages.map((image, index) => (
            <button
              key={image.src}
              type="button"
              className={index === active ? "is-active" : ""}
              aria-label={`Show ${image.caption.toLowerCase()}`}
              aria-pressed={index === active}
              onClick={() => goTo(index)}
            >
              <Image src={image.src} alt="" fill sizes="64px" />
            </button>
          ))}
        </div>
        <p className="gallery-caption" aria-live="polite">
          {galleryImages[active].caption}
        </p>
        <div className="gallery-secondary">
          <Image src="/images/yoga-studio.webp" alt="Naomi guiding a yoga practice in a sunlit studio" fill sizes="360px" />
        </div>
      </div>
      <button
        className="gallery-frame"
        type="button"
        onClick={() => goTo(active + 1)}
        aria-label="Show the next photograph"
        data-reveal
      >
        {galleryImages.map((image, index) => (
          <Image
            key={image.src}
            className={index === active ? "is-active" : ""}
            src={image.src}
            alt={index === active ? image.alt : ""}
            fill
            sizes="(max-width: 800px) 82vw, 48vw"
          />
        ))}
      </button>
    </div>
  );
}

function YogaExplorer() {
  const [active, setActive] = useState(0);
  const selected = yogaClasses[active];

  return (
    <div className="yoga-layout">
      <article className="featured-class" data-reveal>
        <div className="featured-class-image">
          {yogaClasses.map((item, index) => (
            <Image
              key={item.name}
              className={index === active ? "is-active" : ""}
              src={item.image}
              alt={index === active ? item.alt : ""}
              fill
              sizes="(max-width: 800px) 80vw, 38vw"
            />
          ))}
        </div>
        <div className="featured-class-copy">
          <h3>{selected.name}</h3>
          <p>{selected.description} {selected.level}.</p>
        </div>
      </article>
      <div className="class-list" aria-label="Choose a yoga class" data-reveal-group>
        {yogaClasses.map((item, index) => (
          <button
            key={item.name}
            type="button"
            className={`class-row ${index === active ? "is-active" : ""}`}
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          >
            <span className="class-thumb">
              <Image src={item.image} alt="" fill sizes="132px" />
            </span>
            <span className="class-row-copy">
              <span className="class-name">{item.name}</span>
              <span className="class-row-level">{item.level}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function ContactForm() {
  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `${data.get("interest")} enquiry from ${data.get("name")}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Interested in: ${data.get("interest")}`,
      "",
      data.get("message"),
    ].join("\n");
    window.location.href = `mailto:info@ki-ofharmony.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="contact-form" onSubmit={submit} data-reveal>
      <div className="form-row">
        <label>
          Your name
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <label className="interest-field">
        I’m interested in
        <select name="interest" defaultValue="Reiki session">
          <option>Reiki session</option>
          <option>Reiki Level 1 course</option>
          <option>Private Reiki & Sound</option>
          <option>Private yoga class</option>
          <option>Strong Vinyasa</option>
          <option>General enquiry</option>
        </select>
      </label>
      <label className="message-field">
        Your message
        <textarea name="message" rows="4" required />
      </label>
      <button className="button button-dark form-submit" type="submit">
        Compose email
      </button>
      <p className="form-note">This opens your email app with your enquiry ready to send.</p>
    </form>
  );
}

export default function Site() {
  const root = useRef(null);
  const footerRef = useRef(null);
  const heroSlideshowRef = useRef(null);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      history.scrollRestoration = previous;
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    sections.forEach((section) => activeObserver.observe(section));

    const contact = document.querySelector("#contact");
    const contactObserver = new IntersectionObserver(
      ([entry]) => setHidden(entry.isIntersecting),
      { threshold: 0.08 },
    );
    if (contact) contactObserver.observe(contact);

    return () => {
      activeObserver.disconnect();
      contactObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!footerRef.current) return undefined;
    const update = () => {
      root.current?.style.setProperty("--footer-h", `${footerRef.current.offsetHeight}px`);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, []);

  const selectHeroSlide = (index) => {
    const slides = gsap.utils.toArray(".hero-frame", root.current);
    const buttons = gsap.utils.toArray(".hero-slide-controls button", root.current);
    const slideshow = heroSlideshowRef.current;
    if (slideshow) slideshow.seek(`slide-${index}`).pause();
    gsap.set(slides, { opacity: 0 });
    gsap.set(slides[index], { opacity: 1 });
    buttons.forEach((button, buttonIndex) => {
      const selected = buttonIndex === index;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    if (slideshow) slideshow.play();
  };

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const slides = gsap.utils.toArray(".hero-frame");
        const zooms = gsap.utils.toArray(".hero-zoom");
        gsap.set(slides, { opacity: 0 });
        gsap.set(slides[0], { opacity: 1 });

        const slideshow = gsap.timeline({ repeat: -1 });
        slides.forEach((slide, index) => {
          const next = (index + 1) % slides.length;
          const label = `slide-${index}`;
          slideshow.addLabel(label);
          slideshow.set(zooms[next], { scale: 1 }, label);
          slideshow.to(
            zooms[index],
            { scale: 1.025, duration: 6.5, ease: "sine.inOut", force3D: true },
            label,
          );
          slideshow.to(slides[next], { opacity: 1, duration: 1.5, ease: "sine.inOut" }, `${label}+=5`);
          slideshow.to(slide, { opacity: 0, duration: 1.5, ease: "sine.inOut" }, `${label}+=5`);
        });

        heroSlideshowRef.current = slideshow;
        let currentHero = 0;
        const heroButtons = gsap.utils.toArray(".hero-slide-controls button");
        slideshow.eventCallback("onUpdate", () => {
          const next = Math.floor(slideshow.time() / 6.5) % slides.length;
          if (next === currentHero) return;
          currentHero = next;
          heroButtons.forEach((button, index) => {
            const selected = index === next;
            button.classList.toggle("is-active", selected);
            button.setAttribute("aria-pressed", String(selected));
          });
        });

        ScrollTrigger.create({
          trigger: ".hero",
          start: "top bottom",
          end: "bottom top",
          onEnter: () => slideshow.play(),
          onEnterBack: () => slideshow.play(),
          onLeave: () => slideshow.pause(),
          onLeaveBack: () => slideshow.pause(),
        });

        gsap.to(".hero-media", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".hero-content", {
          y: -40,
          opacity: 0.15,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "20% top", end: "60% top", scrub: true },
        });

        gsap.utils.toArray("[data-reveal]").forEach((element) => {
          if (element.getBoundingClientRect().top < window.innerHeight) return;
          gsap.fromTo(
            element,
            { y: 48, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: element, start: "top 88%", once: true },
            },
          );
          gsap.delayedCall(2.5, () => gsap.set(element, { y: 0, opacity: 1 }));
        });

        gsap.utils.toArray("[data-reveal-group]").forEach((group) => {
          gsap.fromTo(
            group.children,
            { y: 32, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.09,
              ease: "power3.out",
              scrollTrigger: { trigger: group, start: "top 86%", once: true },
            },
          );
          gsap.delayedCall(2.5, () => gsap.set(group.children, { y: 0, opacity: 1 }));
        });

        gsap.utils
          .toArray(".about-main-image, .reiki-visual, .featured-class-image, .schedule-visual, .gallery-frame")
          .forEach((element) => {
            gsap.fromTo(
              element,
              { clipPath: "inset(12% 8% 0% 8%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.15,
                ease: "power3.out",
                scrollTrigger: { trigger: element, start: "top 90%", once: true },
              },
            );
          });

        gsap.utils
          .toArray(".about-side-images, .reiki-side-images, .schedule-secondary, .contact-media")
          .forEach((group) => {
            gsap.fromTo(
              group.children,
              { y: 32, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.12,
                ease: "power3.out",
                scrollTrigger: { trigger: group, start: "top 88%", once: true },
              },
            );
            gsap.delayedCall(2.5, () => gsap.set(group.children, { y: 0, opacity: 1 }));
          });
      });

      media.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
        [".about-main-image img", ".featured-class-image img", ".schedule-main-image img"].forEach((selector) => {
          const image = document.querySelector(selector);
          gsap.fromTo(
            selector,
            { yPercent: -3, scale: 1.08 },
            {
              yPercent: 3,
              scale: 1.08,
              ease: "none",
              scrollTrigger: { trigger: image.closest("section"), start: "top bottom", end: "bottom top", scrub: 1 },
            },
          );
        });
        gsap.fromTo(
          ".reiki-visual img",
          { scale: 1.04 },
          { scale: 1.08, ease: "none", scrollTrigger: { trigger: "#reiki", start: "top bottom", end: "bottom top", scrub: 1 } },
        );
      });

      document.fonts.ready.then(() => ScrollTrigger.refresh());
      return () => {
        heroSlideshowRef.current = null;
        media.revert();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className="site-root">
      <Header
        active={active}
        scrolled={scrolled}
        hidden={hidden}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />
      <main>
        <section className="hero" id="home" aria-label="Ki Of Harmony">
          <div className="hero-media" aria-hidden="true">
            {heroImages.map((image, index) => (
              <div className="hero-frame" key={image.src}>
                <div className="hero-zoom">
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    priority={index === 0}
                    loading={index === 0 ? "eager" : "lazy"}
                    sizes="100vw"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="hero-scrim" />
          <div className="hero-content">
            <h1 data-hero>
              <span>Return to your</span>
              <span>own harmony</span>
            </h1>
            <p data-hero>
              Reiki sessions, courses and yoga classes with Naomi, nurturing connection between
              body, mind and soul.
            </p>
            <div className="hero-actions" data-hero>
              <Link className="button button-accent" href="#yoga" prefetch={false}>
                Explore classes
              </Link>
              <Link className="button button-outline" href="#contact" prefetch={false}>
                Book with Naomi
              </Link>
            </div>
            <div className="hero-slide-controls" aria-label="Choose a hero photograph" data-hero>
              {heroImages.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  className={index === 0 ? "is-active" : ""}
                  aria-label={`Show ${image.alt}`}
                  aria-pressed={index === 0}
                  onClick={() => selectHeroSlide(index)}
                >
                  <span aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="view about-section" id="about">
          <div className="section-shell about-grid">
            <div className="about-visual" data-reveal>
              <div className="about-main-image">
                <Image
                  src="/images/naomi-about.webp"
                  alt="Naomi walking through a lush forest"
                  fill
                  sizes="(max-width: 800px) 80vw, 40vw"
                />
              </div>
              <div className="about-side-images">
                <div className="about-inset-image">
                  <Image
                    src="/images/reiki-hands.webp"
                    alt="Hands resting in meditation"
                    fill
                    sizes="240px"
                  />
                </div>
                <div className="about-third-image">
                  <Image
                    src="/images/naomi-portrait.webp"
                    alt="Plants, flowers and incense arranged for a ritual"
                    fill
                    sizes="240px"
                  />
                </div>
              </div>
            </div>
            <div className="about-copy" data-reveal-group>
              <h2>Discover your innate wisdom</h2>
              <p className="lead">
                Ki is the Japanese term for vital energy, the life force that flows through all
                living things.
              </p>
              <p>
                At Ki Of Harmony, Naomi offers energy healing and yoga to guide you toward inner
                peace and well-being, helping you feel connected every step of the way.
              </p>
              <div className="training-grid">
                <div>
                  <h3>Yoga</h3>
                  <p>Ashtanga training in Rishikesh in 2012, with further studies in yoga, yin, meditation and crystal singing bowls.</p>
                </div>
                <div>
                  <h3>Reiki</h3>
                  <p>Tibetan Usui Natural Healing training in 2017, completed at master teacher level in 2023.</p>
                </div>
              </div>
              <Link className="text-link" href="#contact" prefetch={false}>
                Come in and say hello <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="view reiki-section" id="reiki">
          <div className="section-shell">
            <div className="section-heading light-heading" data-reveal>
              <h2>Reiki heals every aspect of your life</h2>
              <p>
                A Japanese method of natural healing that encourages balance, rest and a peaceful
                state of being.
              </p>
            </div>
            <ReikiExplorer />
            <p className="reiki-note">
              Reiki is not a substitute for medical attention, examination, diagnosis or treatment.
            </p>
          </div>
        </section>

        <section className="view yoga-section" id="yoga">
          <div className="section-shell">
            <div className="section-heading split-heading" data-reveal>
              <h2>Yoga that meets you where you are</h2>
              <p>
                Movement, breathing, sound and self-awareness create a practice beyond the pose.
              </p>
            </div>
            <YogaExplorer />
            <div className="yoga-action" data-reveal>
              <Link className="button button-dark" href="#contact" prefetch={false}>
                Find your class
              </Link>
            </div>
          </div>
        </section>

        <section className="view schedule-section" id="schedule">
          <div className="section-shell schedule-grid">
            <div className="schedule-visual" data-reveal>
              <div className="schedule-main-image">
                <Image
                  src="/images/schedule-space.webp"
                  alt="A calm sunset over the ocean"
                  fill
                  sizes="(max-width: 800px) 90vw, 42vw"
                />
              </div>
              <div className="schedule-secondary">
                <div>
                  <Image src="/images/yoga-nature.webp" alt="A group yoga practice" fill sizes="220px" />
                </div>
                <div>
                  <Image src="/images/sound-session.webp" alt="Yoga beside the ocean at dusk" fill sizes="220px" />
                </div>
              </div>
            </div>
            <div className="schedule-copy" data-reveal-group>
              <h2>Find your inner peace</h2>
              <div className="schedule-details">
                <p className="schedule-day">Tuesday</p>
                <p className="schedule-time">7–8am</p>
                <h3>Strong Vinyasa</h3>
                <p>
                  Neighbourhood Yoga Space
                  <br />
                  4 West Promenade, Manly, NSW, Australia
                </p>
                <p className="schedule-price">Contact for price</p>
              </div>
              <Link className="button button-accent" href="#contact" prefetch={false}>
                Reserve a place
              </Link>
            </div>
          </div>
        </section>

        <section className="view gallery-section" id="gallery">
          <Gallery />
        </section>

        <section className="contact-section" id="contact">
          <div className="section-shell contact-grid">
            <div className="contact-copy" data-reveal-group>
              <h2>Talk with Naomi</h2>
              <p>
                Book your Reiki session, Reiki Level 1 course or yoga class directly with Naomi.
              </p>
              <div className="contact-links">
                <a href="mailto:info@ki-ofharmony.com">info@ki-ofharmony.com</a>
                <a href={whatsappUrl} target="_blank" rel="noreferrer">
                  +62 823-4021-8508
                </a>
              </div>
            </div>
            <ContactForm />
            <div className="contact-media">
              <div className="contact-image">
                <Image
                  src="/images/yoga-detail.webp"
                  alt="Naomi practising yoga among tropical trees"
                  fill
                  sizes="(max-width: 900px) 50vw, 42vw"
                />
              </div>
              <div className="contact-image">
                <Image
                  src="/images/hero-pool.webp"
                  alt="Tree pose above a pool surrounded by palms"
                  fill
                  sizes="(max-width: 900px) 50vw, 42vw"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer ref={footerRef} className="site-footer">
        <Link href="#home" className="footer-brand" aria-label="Back to the top" prefetch={false}>
          <Image src="/images/logo-white.png" alt="Ki Of Harmony" width={1024} height={331} />
        </Link>
        <nav aria-label="Footer navigation">
          <Link href="#about" prefetch={false}>About</Link>
          <Link href="#reiki" prefetch={false}>Reiki</Link>
          <Link href="#yoga" prefetch={false}>Yoga</Link>
          <Link href="#schedule" prefetch={false}>Schedule</Link>
        </nav>
        <p>© 2026 Ki Of Harmony</p>
      </footer>
      <a
        className={`whatsapp-float ${hidden ? "is-hidden" : ""}`}
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Message Naomi on WhatsApp"
      >
        <WhatsAppIcon size={28} />
      </a>
    </div>
  );
}
