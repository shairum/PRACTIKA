import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import styles from './AppLayout.module.css';

export default function AppLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className={styles.shell}>
      <Header />

      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
