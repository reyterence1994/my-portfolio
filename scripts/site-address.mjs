/**
 * The public address, used for share previews. SITE_URL wins, for a custom domain; otherwise Vercel provides it.
 * @param {Record<string, string | undefined>} env
 */
export function siteAddress(env) {
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
  const address = env.SITE_URL || vercel;
  if (!address && env.VERCEL) throw new Error('No site address found. Set SITE_URL in the Vercel project settings.');
  return (address || 'http://localhost:4173').replace(/\/$/, '');
}
