// How long ended meetups are kept before the hourly cleanup deletes them (ADR 0038).
// Mirrors public.cleanup_ended_meetups() (024, counting from the end since 043).
export const PAST_MEETUP_RETENTION_DAYS = 30;
export const CANCELLED_MEETUP_RETENTION_DAYS = 7;
