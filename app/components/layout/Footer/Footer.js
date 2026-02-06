import Link from "next/link";
import Image from "next/image";
import kbbLogo from "../../../../public/logos/kbb-brandmark-logo-min.svg"; // new KBB logo
import styles from "./Footer.module.scss";

// Static data
const currentYear = new Date().getFullYear();

const showroomLinks = [
  { href: "/prices", label: "Prices" },
  { href: "/valuation", label: "Valuation" },
  { href: "/customers", label: "Customers" },
  { href: "/tips", label: "Tips" },
  { href: "/story", label: "Story" },
];

const socialLinks = [
  {
    href: "https://www.facebook.com/kbb",
    icon: "/fb.svg",
    alt: "Facebook icon",
  },
  {
    href: "https://twitter.com/#!/kelleybluebook",
    icon: "/twitter.svg",
    alt: "Twitter icon",
  },
  {
    href: "https://www.youtube.com/kbb",
    icon: "/youtube.svg",
    alt: "YouTube icon",
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container-fluid">
        <div className={styles.footerContent}>
          <div className={styles.footerLogo}>
            <Link href="/">
              <Image src={kbbLogo} alt="Kelley Blue Book logo" />
            </Link>
          </div>

          <div className={styles.footerMenu}>
            <div className={styles.footerCol}>
              <div className={styles.h2Footer}>Showroom tool</div>
              {showroomLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={styles.footerLink}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className={styles.footerCol}>
              <div className={styles.h2Footer}>Kelley Blue Book</div>

              <a
                href="https://www.kbb.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.footerLink}
              >
                KBB.com
              </a>

              <a
                href="https://b2b.kbb.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.footerLink}
              >
                B2B.KBB.com
              </a>

              <div className={`${styles.h2Footer} ${styles.h2FooterPadding}`}>
                Dealer Hotline
              </div>
              <span className={styles.footerLink}>800-BLUE-BOOK</span>
              <div className={`${styles.h2Footer} ${styles.h2FooterPadding}`}>
                Address
              </div>
              <span className={styles.footerLink}>
                195 Technology <br />
                Irvine, CA 92618
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <div className="container-fluid">
          <div className={styles.copy}>
            © <span className="curr-year">{currentYear}</span> Kelley Blue Book
            <sup>®</sup> All rights reserved
          </div>

          <div className={styles.footerSocial}>
            {socialLinks.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={social.icon}
                  alt={social.alt}
                  width={24}
                  height={24}
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
