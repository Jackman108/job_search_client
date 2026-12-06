export type HhJobStatus = 'queued' | 'running' | 'done' | 'error' | 'cancelled';

export type HhJobKind =
    | 'sendFeedback'
    | 'getFeedback'
    | 'syncResume'
    | 'tgIngest'
    | 'tgSiteApply'
    | 'sjSerp'
    | 'sjApply'
    | 'avitoSerp'
    | 'avitoApply'
    | 'jsjobSerp'
    | 'jsjobApply'
    | 'sjFeedbackRefresh'
    | 'avitoFeedbackRefresh'
    | 'jsjobFeedbackRefresh';

/** POST /start|/refresh always returns 202 queue mode (detached hh-worker). */
export interface HhQueueResponse {
    message?: string;
    jobId?: string;
    mode?: 'queue';
}

export type HhApplyEndReason = 'last_page' | 'page_cap' | 'apply_cap' | 'dry_run' | 'stopped' | 'aborted';

export interface HhApplySummary {
    /** max(foundListed, processed) — never undercounts success+skip+fail. */
    found?: number;
    /** SERP header «Найдено N» after filters. */
    foundListed?: number;
    /** Page-1 applyable cards not already in DB at announce. */
    applyablePage1?: number;
    /** Unique SERP applyable already in DB seen this run (not total DB size). */
    alreadyInDb?: number;
    success: number;
    skipped: number;
    failed: number;
    pages: number;
    endReason?: HhApplyEndReason;
    failReasons?: Record<string, number>;
}

export interface HhJobStatusResponse {
    id: string;
    kind: HhJobKind;
    status: HhJobStatus;
    createdAt: string;
    startedAt?: string;
    finishedAt?: string;
    error?: string;
    countersUpdated?: boolean;
    lastEvent?: string;
    lastEventAt?: string;
    captchaSrc?: string;
    /** Worker saved PNG — load via GET /jobs/:id/captcha-image. */
    hasCaptchaImage?: boolean;
    /** Worker blocked — submit answer via POST /jobs/:id/captcha. */
    awaitingCaptcha?: boolean;
    /** Present when sendFeedback finished (completion modal). */
    summary?: HhApplySummary;
}

export interface HhJobCompletion {
    found?: number;
    foundListed?: number;
    applyablePage1?: number;
    alreadyInDb?: number;
    success: number;
    skipped: number;
    failed: number;
    pages?: number;
    endReason?: HhApplyEndReason;
    lastEvent?: string;
    failReasons?: Record<string, number>;
}

/** Live counters while sendFeedback is running (banner). */
export type HhLiveApplySummary = Pick<
    HhApplySummary,
    'found' | 'foundListed' | 'applyablePage1' | 'alreadyInDb' | 'success' | 'skipped' | 'failed'
>;
