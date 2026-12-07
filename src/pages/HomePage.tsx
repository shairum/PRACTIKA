import Button from '../components/ui/Button';
import CirclesComposition from '../components/illustrations/CirclesComposition';
import styles from './HomePage.module.css';

const steps = [
  { index: '01', title: 'Идея' },
  { index: '02', title: 'Подход' },
  { index: '03', title: 'Результат' },
];

export default function HomePage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.copy}>
          <p className="eyebrow">Откройте больше</p>
          <h1 id="hero-title" className={styles.title}>
            Место, где идеи
            <br />
            становятся реальностью
          </h1>
          <p className={styles.lead}>
            Откройте новые направления и познакомьтесь с тем, что мы подготовили для вас.
          </p>
          <div className={styles.actions}>
            <Button to="/objects">Открыть каталог</Button>
          </div>
        </div>

        <div className={styles.visual}>
          <CirclesComposition />
        </div>
      </section>

      <section className={styles.stepsSection} aria-label="Ключевые этапы">
        <ol className={styles.steps}>
          {steps.map((step) => (
            <li key={step.index} className={styles.step}>
              <span className={styles.stepIndex}>{step.index}</span>
              <h2 className={styles.stepTitle}>{step.title}</h2>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
