export type ProfileRank = {
    id: string;
    level: number;
    title: string;
    progressPct: number;
    nextTitle: string | null;
    nextSuccessfulResponses: number | null;
};

export type ProfileBoardFlags = {
    hh: boolean;
    jsjob: boolean;
};

export interface UserProfile {
    id: number;
    first_name: string;
    last_name: string;
    avatar: string;
    balance: number;
    spin_count: number;
    successful_responses_count: number;
    current_status: string;
    user_id: string | number;
    updated_at: string | Date;
    board_flags?: ProfileBoardFlags;
    rank?: ProfileRank;
}
