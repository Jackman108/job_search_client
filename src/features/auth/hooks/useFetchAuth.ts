import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AuthResponse, RegisterResponse } from '@features/auth/types/Auth.props';
import { useAuth } from '@app/providers/auth/useAuthContext';
import { decodeToken, handleAuthError, isTokenExpired } from '@utils';
import { useAuthApi } from '@api';
import { AxiosResponse } from 'axios';

const useFetchAuth = () => {
    const queryClient = useQueryClient();
    const { setToken } = useAuth();
    const { request } = useAuthApi();

    const refreshAuthToken = useMutation<string, Error>({
        mutationFn: async () => {
            const response = await request('get', '/auth/refresh-tokens', undefined, { withCredentials: true });
            return response.data.accessToken;
        },
        onSuccess: (token: string) => {
            setToken(token);
            queryClient.invalidateQueries();
        },
        onError: (err: Error) => {
            const errorMessage = handleAuthError(err);
            throw new Error(errorMessage);
        },
    });

    const login = useMutation<AxiosResponse<AuthResponse>, Error, { email: string; password: string }>({
        mutationFn: async ({ email, password }: { email: string; password: string }) => {
            // withCredentials required so Set-Cookie `refreshtoken` is stored (cross-origin :8001).
            return await request<AuthResponse>('post', '/auth/login', { email, password }, { withCredentials: true });
        },
        onSuccess: (response: AxiosResponse<AuthResponse>) => {
            if (isTokenExpired(decodeToken(response.data.accessToken).exp)) {
                refreshAuthToken.mutate();
                return;
            }
            setToken(response.data.accessToken);
            queryClient.invalidateQueries();
        },
        onError: (err: Error) => {
            const errorMessage = handleAuthError(err);
            throw new Error(errorMessage);
        },
    });

    const register = useMutation<
        AxiosResponse<AuthResponse>,
        Error,
        {
            email: string;
            password: string;
            passwordRepeat: string;
        }
    >({
        mutationFn: async ({
            email,
            password,
            passwordRepeat,
        }: {
            email: string;
            password: string;
            passwordRepeat: string;
        }) => {
            if (password !== passwordRepeat) {
                throw new Error('Passwords do not match');
            }

            await request<RegisterResponse>(
                'post',
                '/auth/register',
                {
                    email,
                    password,
                    passwordRepeat,
                    acceptLegal: true,
                },
                { withCredentials: true },
            );
            return await request<AuthResponse>('post', '/auth/login', { email, password }, { withCredentials: true });
        },
        onSuccess: (response: AxiosResponse<AuthResponse>) => {
            setToken(response.data.accessToken);
            queryClient.invalidateQueries();
        },
        onError: (err: Error) => {
            const errorMessage = handleAuthError(err);
            throw new Error(errorMessage);
        },
    });

    const logout = useMutation<void, Error>({
        mutationFn: async () => {
            await request('get', '/auth/logout', undefined, { withCredentials: true });
        },
        onSuccess: () => {
            setToken(null);
            queryClient.clear();
        },
        onError: (err: Error) => {
            const errorMessage = handleAuthError(err);
            throw new Error(errorMessage);
        },
    });

    return {
        login: login.mutateAsync,
        register: register.mutateAsync,
        logout: logout.mutateAsync,
        isLoading: login.isPending || register.isPending || logout.isPending,
        error: login.error || register.error || logout.error,
    };
};

export default useFetchAuth;
