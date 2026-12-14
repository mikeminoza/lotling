/**
 * Shared facts for this site's privacy policy and account deletion page (app/privacy and
 * app/delete-account). The app has its own copies (src/app/privacy.tsx and src/app/delete-account.tsx
 * at the repo root): keep the two in step. The store listings point here, since this site goes
 * online first.
 */

export const AUTHOR = 'Mike Arthur Miñoza';

/** Change this whenever either page's meaning changes. */
export const POLICY_UPDATED = 'December 14, 2026';

/** The longest a deleted account can linger in the database host's backups. */
export const BACKUP_DAYS = 30;

/** How long a message sent from this site is kept (submit_site_message clears older ones). */
export const MESSAGES_KEPT = 'a year';
