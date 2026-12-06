import { FC, useMemo } from 'react';
import type { DayBucket } from '../../lib/aggregateVacancyStats';
import styles from './StackedDayChart.module.css';

type Props = {
    days: DayBucket[];
};

const WIDTH = 720;
const HEIGHT = 280;
const PAD = { top: 28, right: 16, bottom: 48, left: 44 };

const StackedDayChart: FC<Props> = ({ days }) => {
    const max = useMemo(() => Math.max(...days.map((d) => d.total), 1), [days]);
    const innerW = WIDTH - PAD.left - PAD.right;
    const innerH = HEIGHT - PAD.top - PAD.bottom;
    const gap = days.length > 20 ? 2 : 6;
    const barW = Math.max((innerW - gap * Math.max(days.length - 1, 0)) / Math.max(days.length, 1), 4);

    if (days.length === 0) {
        return <p className={styles.empty}>Нет данных за выбранный период</p>;
    }

    const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(max * t));

    return (
        <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            className={styles.svg}
            role="img"
            aria-label="Отклики по дням: успех и неуспех"
        >
            {ticks.map((tick) => {
                const y = PAD.top + innerH - (tick / max) * innerH;
                return (
                    <g key={tick}>
                        <line x1={PAD.left} y1={y} x2={WIDTH - PAD.right} y2={y} className={styles.grid} />
                        <text x={PAD.left - 8} y={y + 4} className={styles.tick}>
                            {tick}
                        </text>
                    </g>
                );
            })}

            {days.map((day, i) => {
                const x = PAD.left + i * (barW + gap);
                const successH = (day.success / max) * innerH;
                const failedH = (day.failed / max) * innerH;
                const baseY = PAD.top + innerH;
                const labelEvery = days.length > 14 ? 2 : 1;
                return (
                    <g key={day.date}>
                        <title>
                            {day.date}: всего {day.total}, успех {day.success}, неуспех {day.failed}
                        </title>
                        <rect
                            x={x}
                            y={baseY - successH}
                            width={barW}
                            height={Math.max(successH, 0)}
                            className={styles.success}
                            rx={2}
                        />
                        <rect
                            x={x}
                            y={baseY - successH - failedH}
                            width={barW}
                            height={Math.max(failedH, 0)}
                            className={styles.failed}
                            rx={2}
                        />
                        {i % labelEvery === 0 ? (
                            <text
                                x={x + barW / 2}
                                y={HEIGHT - 14}
                                className={styles.date}
                                transform={`rotate(-35 ${x + barW / 2} ${HEIGHT - 14})`}
                            >
                                {day.date.slice(5)}
                            </text>
                        ) : null}
                    </g>
                );
            })}

            <line
                x1={PAD.left}
                y1={PAD.top + innerH}
                x2={WIDTH - PAD.right}
                y2={PAD.top + innerH}
                className={styles.axis}
            />
            <line x1={PAD.left} y1={PAD.top} x2={PAD.left} y2={PAD.top + innerH} className={styles.axis} />
        </svg>
    );
};

export default StackedDayChart;
