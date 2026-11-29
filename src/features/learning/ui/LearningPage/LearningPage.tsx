import styles from './LearningPage.module.css';

const DEFAULT_LEARN_URL = 'http://localhost:3040';
const learnUrl = (process.env.REACT_APP_LEARN_URL || '').trim() || DEFAULT_LEARN_URL;

const LearningPage = () => (
    <div className={styles.wrap} role="region" aria-label="Job Hunt">
        <div className={styles.toolbar}>
            <h1 className={styles.title}>Job Hunt</h1>
            <a className={styles.external} href={learnUrl} target="_blank" rel="noreferrer">
                Открыть в новой вкладке
            </a>
            <p className={styles.hint}>
                Обучение, тесты и квизы (job-hunt / course-app). Контент не копируется в Market Hunter.
            </p>
        </div>
        <iframe
            className={styles.frame}
            title="Job Hunt — курсы и квизы"
            src={learnUrl}
            referrerPolicy="no-referrer-when-downgrade"
        />
    </div>
);

export default LearningPage;
