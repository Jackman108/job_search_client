import { FC } from 'react';
import styles from './OutcomeDonut.module.css';

type Props = {
    success: number;
    failed: number;
    unknown: number;
};

const SIZE = 180;
const STROKE = 28;
const R = (SIZE - STROKE) / 2;
const C = 2 * Math.PI * R;

const OutcomeDonut: FC<Props> = ({ success, failed, unknown }) => {
    const total = success + failed + unknown;
    if (total === 0) {
        return <p className={styles.empty}>Нет статусов для диаграммы</p>;
    }

    const segs = [
        { key: 'success', value: success, className: styles.success },
        { key: 'failed', value: failed, className: styles.failed },
        { key: 'unknown', value: unknown, className: styles.unknown },
    ].filter((s) => s.value > 0);

    let offset = 0;
    const rate = success + failed > 0 ? Math.round((success / (success + failed)) * 100) : 0;

    return (
        <div className={styles.wrap}>
            <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className={styles.svg} role="img" aria-label="Доля успешных откликов">
                <circle cx={SIZE / 2} cy={SIZE / 2} r={R} className={styles.track} strokeWidth={STROKE} />
                {segs.map((seg) => {
                    const len = (seg.value / total) * C;
                    const el = (
                        <circle
                            key={seg.key}
                            cx={SIZE / 2}
                            cy={SIZE / 2}
                            r={R}
                            className={seg.className}
                            strokeWidth={STROKE}
                            strokeDasharray={`${len} ${C - len}`}
                            strokeDashoffset={-offset}
                            transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
                        >
                            <title>
                                {seg.key}: {seg.value}
                            </title>
                        </circle>
                    );
                    offset += len;
                    return el;
                })}
                <text x={SIZE / 2} y={SIZE / 2 - 6} className={styles.centerValue}>
                    {rate}%
                </text>
                <text x={SIZE / 2} y={SIZE / 2 + 14} className={styles.centerLabel}>
                    успех
                </text>
            </svg>
            <ul className={styles.legend}>
                <li>
                    <span className={`${styles.swatch} ${styles.successSwatch}`} />
                    Успех · {success}
                </li>
                <li>
                    <span className={`${styles.swatch} ${styles.failedSwatch}`} />
                    Неуспех · {failed}
                </li>
                {unknown > 0 ? (
                    <li>
                        <span className={`${styles.swatch} ${styles.unknownSwatch}`} />
                        Без статуса · {unknown}
                    </li>
                ) : null}
            </ul>
        </div>
    );
};

export default OutcomeDonut;
