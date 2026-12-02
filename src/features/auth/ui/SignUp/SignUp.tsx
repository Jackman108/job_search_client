import React, { ChangeEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { SignUpProps } from '@features/auth/types/Auth.props';
import { Button, RenderInput } from '@ui';
import { useTranslation } from 'react-i18next';
import styles from './SignUp.module.css';

const SignUp: React.FC<SignUpProps> = ({ onSignUp, error, loading }) => {
    const { t } = useTranslation('auth');
    const { t: tl } = useTranslation('legal');

    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [passwordRepeat, setPasswordRepeat] = useState<string>('');
    const [accepted, setAccepted] = useState(false);
    const [consentError, setConsentError] = useState<string | null>(null);

    const handleChange =
        (setter: React.Dispatch<React.SetStateAction<string>>) => (e: ChangeEvent<HTMLInputElement>) => {
            setter(e.target.value);
        };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (loading) return;
        if (!accepted) {
            setConsentError(tl('signup.required'));
            return;
        }
        setConsentError(null);
        onSignUp(email, password, passwordRepeat);
    };

    return (
        <form onSubmit={handleSubmit}>
            <RenderInput
                label={t('form.email')}
                name="email"
                value={email}
                onChange={handleChange(setEmail)}
                isLoading={false}
                type="email"
                placeholder=""
                required
            />
            <RenderInput
                label={t('form.password')}
                name="password"
                value={password}
                onChange={handleChange(setPassword)}
                isLoading={false}
                type="password"
                placeholder=""
                required
            />
            <RenderInput
                label={t('form.replacePassword')}
                name="passwordRepeat"
                value={passwordRepeat}
                onChange={handleChange(setPasswordRepeat)}
                isLoading={false}
                type="password"
                placeholder=""
                required
            />
            <label className={styles.consent}>
                <input
                    type="checkbox"
                    checked={accepted}
                    onChange={(e) => {
                        setAccepted(e.target.checked);
                        if (e.target.checked) setConsentError(null);
                    }}
                />
                <span>
                    {tl('signup.privacy')} (
                    <Link to="/legal/privacy" target="_blank" rel="noreferrer">
                        {tl('nav.privacy')}
                    </Link>
                    ,{' '}
                    <Link to="/legal/terms" target="_blank" rel="noreferrer">
                        {tl('nav.terms')}
                    </Link>
                    ,{' '}
                    <Link to="/legal/consent" target="_blank" rel="noreferrer">
                        {tl('nav.consent')}
                    </Link>
                    )
                </span>
            </label>
            {consentError ? <p className={styles.err}>{consentError}</p> : null}
            <Button type="submit" variant="secondary" disabled={loading}>
                {loading ? t('form.isLoading') : t('button.register')}
            </Button>
            {error && <p>{typeof error === 'string' ? error : error.message}</p>}
        </form>
    );
};

export default SignUp;
