"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import kbbLogo from "../../../../public/logos/kbb-brandmark-logo-min.svg"; // new KBB logo
// SVG file will be used via public path
import styles from "./header.module.scss";
import { useHeader } from "../../../hooks/useHeader";
import NavLink from "./NavLink";
import { menuItems } from "../../../data/shared/menuData";
import { MenuIcon, SearchIcon } from "./Icons";

export default function Header() {
  const pathname = usePathname();
  const { isSticky, isMenuActive, toggleMenu, closeMenu } = useHeader();
  const isHome = pathname === "/";
  const isStory = pathname === "/story" || pathname === "/story/";

  // Build header class names
  const shouldAddHeaderWhite = !isHome && !isStory;
  const headerClassName = [
    styles.header,
    shouldAddHeaderWhite && styles.headerWhite,
    isSticky && "sticky",
    isMenuActive && "active",
  ]
    .filter(Boolean)
    .join(" ");

  const handleSearchClick = () => {
    // Search functionality removed
    closeMenu(); // Close mobile menu if open
  };

  const handleNavClick = () => {
    closeMenu(); // Close mobile menu when nav link is clicked
  };

  return (
    <>
      <header className={headerClassName}>
        <div className="container-fluid">
          <div className={styles.logo}>
            <Link href="/">
              <Image
                src={kbbLogo}
                alt="Kelley Blue Book logo"
                width={79}
                height={32}
                priority
              />
            </Link>
          </div>

          <div className={styles.headerMenu}>
            <div
              className={`${styles.btnMenu}${!isHome ? " btn-menu--blue" : ""}`}
              onClick={toggleMenu}
            >
              <MenuIcon />
              <div className={styles.closeMenu} onClick={closeMenu}>
                <Image
                  src="/close.svg"
                  alt="Close button icon"
                  width={26}
                  height={26}
                />
              </div>
            </div>
            <ul>
              {menuItems.map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} onClick={handleNavClick}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <div
                  className={`${styles.headerMenuLink} ${styles.searchBtn}`}
                  onClick={handleSearchClick}
                >
                  <SearchIcon />
                </div>
              </li>
            </ul>
          </div>
        </div>
      </header>
    </>
  );
}
