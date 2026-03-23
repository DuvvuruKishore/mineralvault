'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { headerStyles as styles } from '@/styles/layout';
import { NAV_ITEMS } from '@/constants/constants';
import classnames from 'classnames';

export const Header = () => {
  const pathname = usePathname();

  return (
    <header className={styles.wrapper}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <Link href="/" className={styles.logo}>
            <div className={styles.logoIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className={styles.logoText}>MineralVault</span>
          </Link>

          <nav className={styles.nav}>
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={classnames(isActive ? styles.navLinkActive : styles.navLink)}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className={styles.rightSection}>
            <div className={styles.liveIndicator}>
              <span className={styles.liveDot} />
              <span className={styles.liveText}>Live</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
