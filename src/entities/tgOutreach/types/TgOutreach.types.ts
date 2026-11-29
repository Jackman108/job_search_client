export type TgOutreachStatus = 'draft' | 'approved' | 'sent' | 'failed' | 'cancelled';

export type TgOutreachDraft = {
    id: string;
    userId: string;
    tgMessageId: string;
    toEmail: string;
    subject: string;
    body: string;
    status: TgOutreachStatus;
    sendMode: string | null;
    error: string | null;
    createdAt: string;
    updatedAt: string;
    sentAt: string | null;
    title: string | null;
    company: string | null;
    channelUsername: string | null;
};
