import { cookies } from 'next/headers';
// Mocked Vercel Flags SDK import
// import { getFlag } from '@vercel/flags/server';

export async function getFeatureFlag() {
  const cookieStore = await cookies();
  const flagCookie = cookieStore.get('feature_flag')?.value;
  // Custom logic: fallback to SDK or default
  // const flag = flagCookie ?? (await getFlag('my-feature'));
  // For demo, just use cookie value
  return flagCookie === 'enabled';
}
