/**
 * Public identifier of the single Firebase Auth administrator account.
 *
 * This only controls which admin controls are shown in the interface. The real
 * security boundary is enforced by the Firestore rules deployed on the server,
 * which compare request.auth.uid against the same UID.
 */
export const ADMIN_UID = '__ADMIN_UID__';

export function isAdminUser(user: { uid?: string | null } | null | undefined): boolean {
  return ADMIN_UID !== '__ADMIN_UID__' && user?.uid === ADMIN_UID;
}
