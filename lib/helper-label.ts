/** What the repair helper's button says: what it will do on this page. */
export function launcherLabel(path: string): string {
  if (/^\/fix\/./.test(path)) return "Walk me through it";
  if (/^\/(home-warranty|bought-at)/.test(path)) return "Is mine covered?";
  return "Something broken?";
}
