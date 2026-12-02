import { FC } from 'react';
import { Avatar, Button } from '@ui';
import { useTranslation } from 'react-i18next';
import { UserInfoProps } from '@features/profile/props/Profile.props';
import ProfileRankCard from '../ProfileRankCard/ProfileRankCard';
import { ProfileDataSection } from '../ProfileDataSection/ProfileDataSection';
import styles from './ProfileView.module.css';

const ProfileView: FC<UserInfoProps> = ({ userInfo, onEdit, onSignOut, onDeleted }) => {
    const { t } = useTranslation('profile');

    return (
        <div className={styles.profileInfo}>
            <Avatar src={userInfo.avatar} className={styles.avatar} />

            <p className={styles.name}>
                {userInfo.first_name} {userInfo.last_name}
            </p>
            <p className={styles.status}>
                {t('row.currentStatus')}: <strong>{userInfo.current_status}</strong>
            </p>

            <ProfileRankCard
                rank={userInfo.rank}
                spinCount={userInfo.spin_count}
                successfulResponses={userInfo.successful_responses_count}
                balance={userInfo.balance}
                rankLabel={t('row.rank')}
                spinsLabel={t('row.spinCount')}
                successLabel={t('row.successfulResponses')}
                balanceLabel={t('row.balance')}
            />

            <div className={styles.buttonGroup}>
                <Button variant="primary" onClick={onEdit}>
                    {t('button.editProfile')}
                </Button>
                <Button variant="danger" onClick={onSignOut}>
                    {t('button.signOut')}
                </Button>
            </div>

            <ProfileDataSection onDeleted={onDeleted ?? onSignOut} />
        </div>
    );
};

export default ProfileView;
