import AuthContext from './useAuthContext';
import { AppProvidersProps } from '@app/types/AppProviders.props';
import useExpiredTokenRefresh from './useExpiredTokenRefresh';
import useMemoryAccessToken from './useMemoryAccessToken';

const AuthProvider = ({ children }: AppProvidersProps) => {
    const [token, setToken] = useMemoryAccessToken();

    // Short-lived access (JWT_EXP ~5m): refresh via httpOnly cookie; clear only if refresh fails.
    useExpiredTokenRefresh(token, setToken);

    return <AuthContext.Provider value={{ token, setToken }}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
