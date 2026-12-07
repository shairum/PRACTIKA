import type { PlaceholderSection } from '../data/sections';
import Button from '../components/ui/Button';
import styles from './PlaceholderPage.module.css';

interface PlaceholderPageProps {
  section: PlaceholderSection;
}

export default function PlaceholderPage({ section }: PlaceholderPageProps) {
  return (
    <div className={styles.page}>
      <p className="eyebrow">{section.eyebrow}</p>
      <h1 className={styles.title}>{section.title}</h1>
      <p className={styles.lead}>{section.description}</p>

      <div className={styles.panel}>
        <div className={styles.panelInner}>
          <span className={styles.badge}>Раздел в разработке</span>
          <p className={styles.panelTitle}>«{section.label}»</p>
          <p className={styles.panelText}>
            Контент этого раздела появится позже. Навигация уже работает — выберите другой
            раздел в верхнем меню.
          </p>
        </div>
      </div>

      <div className={styles.back}>
        <Button to="/" variant="secondary">
          Вернуться на главную
        </Button>
      </div>
    </div>
  );
}
