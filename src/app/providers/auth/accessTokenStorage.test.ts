import { persistAccessToken, readPersistedAccessToken, clearPersistedAccessToken } from './accessTokenStorage';

function b64url(obj: object): string {
    return btoa(JSON.stringify(obj)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

/** Minimal JWT: header.payload.sig with exp claim for jwt-decode. */
function jwtWithExp(expSec: number): string {
    return `${b64url({ alg: 'none', typ: 'JWT' })}.${b64url({ exp: expSec })}.sig`;
}

describe('accessTokenStorage', () => {
    afterEach(() => {
        localStorage.clear();
    });

    it('persists and reads a valid JWT', () => {
        const token = jwtWithExp(Math.floor(Date.now() / 1000) + 3600);
        persistAccessToken(token);
        expect(readPersistedAccessToken()).toBe(token);
    });

    it('drops expired JWT on read', () => {
        const token = jwtWithExp(Math.floor(Date.now() / 1000) - 10);
        localStorage.setItem('mh_access_token', token);
        expect(readPersistedAccessToken()).toBeNull();
    });

    it('clears storage', () => {
        persistAccessToken(jwtWithExp(Math.floor(Date.now() / 1000) + 3600));
        clearPersistedAccessToken();
        expect(readPersistedAccessToken()).toBeNull();
    });
});
