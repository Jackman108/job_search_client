import AuthContext from './useAuthContext';
import { AppProvidersProps } from '@app/types/AppProviders.props';
import useExpiredTokenRefresh from './useExpiredTokenRefresh';
import useMemoryAccessToken from './useMemoryAccessToken';

const AuthProvider = ({ children }: AppProvidersProps) => {
    const [token, setToken] = useMemoryAccessToken();

    // Access JWT_EXP default 24h (persisted); when expired, refresh via httpOnly cookie.
    useExpiredTokenRefresh(token, setToken);

    return <AuthContext.Provider value={{ token, setToken }}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
