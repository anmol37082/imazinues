import Image from "next/image";
import Link from "next/link";
import styles from "./ContactHero.module.css";

export default function ContactHero() {
  return (
    <section className={styles.contactHero}>
      <picture className={styles.bannerPicture}>
        <source
          media="(max-width: 768px)"
          srcSet="/contact/contacthero-mobile.webp"
        />
        <Image
          src="/contact/contacthero.webp"
          alt="Aerial illustration of the Imazine Us studio location"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className={styles.banner}
        />
      </picture>
      <div className={styles.overlay} />

      <div className={styles.content}>
        <p className={styles.eyebrow}>
          <span className={styles.eyebrowDot} />
          Your next big thing starts here
        </p>
        <h1>
          Let&apos;s make
          <br />
          <span>something matter.</span>
        </h1>
        <p className={styles.intro}>
          Have a big idea, a bold brief, or just a question? We&apos;re all ears.
        </p>
        <Link href="#contact-form" className={styles.cta}>
          Tell us about it
          <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <div className={styles.heroFooter}>
        <span>GOOD WORK STARTS WITH A CONVERSATION</span>
        <a href="#contact-details">
          SCROLL TO EXPLORE <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
