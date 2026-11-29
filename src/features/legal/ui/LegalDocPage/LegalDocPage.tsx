import { Link, useParams } from 'react-router-dom';
import { getLegalDoc } from '../../model/legalDocs';
import styles from './LegalDocPage.module.css';

export function LegalDocPage() {
    const { docId = '' } = useParams<{ docId: string }>();
    const doc = getLegalDoc(docId);

    if (!doc) {
        return (
            <main className={styles.page}>
                <h1>Документ не найден</h1>
                <p>
                    <Link to="/legal/privacy">К политике ПДн</Link>
                </p>
            </main>
        );
    }

    return (
        <main className={styles.page}>
            <p className={styles.meta}>
                Версия {doc.version} · обновлено {doc.updated}
            </p>
            <h1>{doc.title}</h1>
            <p className={styles.disclaimer}>{doc.disclaimer}</p>
            {doc.sections.map((s) => (
                <section key={s.heading} className={styles.section}>
                    <h2>{s.heading}</h2>
                    {s.paragraphs.map((p) => (
                        <p key={p.slice(0, 48)}>{p}</p>
                    ))}
                </section>
            ))}
            <nav className={styles.nav} aria-label="Другие документы">
                <Link to="/legal/privacy">Политика ПДн</Link>
                <Link to="/legal/consent">Согласие</Link>
                <Link to="/legal/hh-consent">HH</Link>
                <Link to="/legal/terms">Оферта</Link>
            </nav>
        </main>
    );
}

export default LegalDocPage;
