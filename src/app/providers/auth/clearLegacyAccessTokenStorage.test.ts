import { clearLegacyAccessTokenStorage } from './legacyAccessTokenStorage';

describe('clearLegacyAccessTokenStorage', () => {
    afterEach(() => {
        localStorage.clear();
    });

    it('removes the legacy access JWT key from localStorage', () => {
        localStorage.setItem('token', 'eyJhbGciOiJIUzI1NiJ9.e30.sig');
        clearLegacyAccessTokenStorage();
        expect(localStorage.getItem('token')).toBeNull();
    });
});
