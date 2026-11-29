import { isFeatureOn, LAUNCH_FEATURE_FLAGS, normalizeFeatureFlags, OPTIONAL_FEATURES } from './features';

describe('feature flags', () => {
    it('launch scope hides every optional feature', () => {
        for (const f of OPTIONAL_FEATURES) expect(LAUNCH_FEATURE_FLAGS[f]).toBe(false);
    });

    it('core items without a feature are always on', () => {
        expect(isFeatureOn(LAUNCH_FEATURE_FLAGS)).toBe(true);
        expect(isFeatureOn(LAUNCH_FEATURE_FLAGS, 'jsjob')).toBe(false);
    });

    it('normalizes API payload to known boolean flags only', () => {
        const flags = normalizeFeatureFlags({ features: { jsjob: true, crypto: 'yes', bogus: true } });
        expect(flags.jsjob).toBe(true);
        expect(flags.crypto).toBe(false);
        expect('bogus' in flags).toBe(false);
        expect(normalizeFeatureFlags(null)).toEqual(LAUNCH_FEATURE_FLAGS);
    });
});
