/** Optional product surfaces; mirrors backend `system` module. Core HH flow is always on. */
export const OPTIONAL_FEATURES = [
    'superjob',
    'avito',
    'jsjob',
    'telegram',
    'tgOutreach',
    'learning',
    'crypto',
] as const;

export type OptionalFeature = (typeof OPTIONAL_FEATURES)[number];

export type FeatureFlags = Record<OptionalFeature, boolean>;

/** Launch scope: everything optional is hidden until `GET /config` says otherwise. */
export const LAUNCH_FEATURE_FLAGS: FeatureFlags = Object.fromEntries(
    OPTIONAL_FEATURES.map((f) => [f, false]),
) as FeatureFlags;

/** Items without a feature are core and always visible. */
export const isFeatureOn = (flags: FeatureFlags, feature?: OptionalFeature): boolean =>
    !feature || flags[feature] === true;

/** Accept only known boolean flags from the API payload. */
export const normalizeFeatureFlags = (payload: unknown): FeatureFlags => {
    const raw =
        payload && typeof payload === 'object' && 'features' in payload
            ? (payload as { features?: unknown }).features
            : undefined;
    const src = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
    return Object.fromEntries(OPTIONAL_FEATURES.map((f) => [f, src[f] === true])) as FeatureFlags;
};
