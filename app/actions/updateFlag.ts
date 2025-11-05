'use server';

import { cookies } from 'next/headers';

export async function updateFlag(flagValue: string) {
  const cookieStore = await cookies();
  cookieStore.set('feature_flag', flagValue, { path: '/' });
}