import { FC } from 'react';
import type { ProfileRank } from '@entities/profile';
import styles from './ProfileRankCard.module.css';

type ProfileRankCardProps = {
    rank?: ProfileRank;
    spinCount: number;
    successfulResponses: number;
    balance: number;
    rankLabel: string;
    spinsLabel: string;
    successLabel: string;
    balanceLabel: string;
};

const starCount = (level: number) => Math.max(1, Math.min(5, level || 1));

const ProfileRankCard: FC<ProfileRankCardProps> = ({
    rank,
    spinCount,
    successfulResponses,
    balance,
    rankLabel,
    spinsLabel,
    successLabel,
    balanceLabel,
}) => {
    const filled = rank ? starCount(rank.level) : 0;
    const progress = rank?.progressPct ?? 0;

    return (
        <section className={styles.card} aria-label={rankLabel}>
            <div className={styles.head}>
                <div>
                    <p className={styles.kicker}>{rankLabel}</p>
                    <p className={styles.title}>{rank ? `${rank.title} · ур. ${rank.level}` : '—'}</p>
                </div>
                <div className={styles.stars} aria-hidden={!rank}>
                    {Array.from({ length: 5 }, (_, i) => (
                        <span key={i} className={i < filled ? styles.starOn : styles.starOff} />
                    ))}
                </div>
            </div>

            <div className={styles.barTrack} aria-hidden>
                <div className={styles.barFill} style={{ width: `${Math.max(0, Math.min(100, progress))}%` }} />
            </div>
            <p className={styles.progressText}>
                {rank ? (rank.nextTitle ? `${progress}% → ${rank.nextTitle}` : `${progress}%`) : '—'}
                {rank?.nextSuccessfulResponses != null ? ` · ещё ${rank.nextSuccessfulResponses} успехов` : ''}
            </p>

            <ul className={styles.stats}>
                <li>
                    <span>{successLabel}</span>
                    <strong>{successfulResponses}</strong>
                </li>
                <li>
                    <span>{spinsLabel}</span>
                    <strong>{spinCount}</strong>
                </li>
                <li>
                    <span>{balanceLabel}</span>
                    <strong>{balance}</strong>
                </li>
            </ul>
        </section>
    );
};

export default ProfileRankCard;
