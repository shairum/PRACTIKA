import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navSections } from '../../data/sections';
import Button from '../ui/Button';
import styles from './Header.module.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.bar}>
          <Link to="/" className={styles.logo} aria-label="LINEA — на главную">
            LINEA
          </Link>

          <nav className={styles.nav} aria-label="Основная навигация">
            {navSections.map((section) => (
              <NavLink
                key={section.id}
                to={section.path}
                end={section.path === '/'}
                className={({ isActive }) =>
                  [styles.link, isActive && styles.active].filter(Boolean).join(' ')
                }
              >
                {section.label}
              </NavLink>
            ))}
          </nav>

          <div className={styles.cta}>
            <Button to="/contacts" size="sm">
              Записаться
            </Button>
          </div>

          <button
            type="button"
            className={styles.burger}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        <nav
          id="mobile-nav"
          className={[styles.mobileNav, isMenuOpen && styles.mobileNavOpen]
            .filter(Boolean)
            .join(' ')}
          aria-label="Мобильная навигация"
          hidden={!isMenuOpen}
        >
          {navSections.map((section) => (
            <NavLink
              key={section.id}
              to={section.path}
              end={section.path === '/'}
              className={({ isActive }) =>
                [styles.mobileLink, isActive && styles.mobileLinkActive]
                  .filter(Boolean)
                  .join(' ')
              }
            >
              {section.label}
            </NavLink>
          ))}
          <Button to="/contacts" size="md" className={styles.mobileCta}>
            Записаться
          </Button>
        </nav>
      </div>
    </header>
  );
}
