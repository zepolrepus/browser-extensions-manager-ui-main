import { createClient } from '@libsql/client/web';
import type { Extension } from '../models/extension';

export const turso = createClient({
  url: import.meta.env.PUBLIC_TURSO_URL,
  authToken: import.meta.env.PUBLIC_TURSO_AUTH_TOKEN,
});


export async function getExtensionList(isRemoved = 0 as number): Promise<Extension[]> {
  const result = await turso.execute('SELECT * FROM Extension WHERE isRemoved = ?', [isRemoved]);
  return result.rows as unknown as Extension[];
}

export async function getActiveExtensionList(isActive : number): Promise<Extension[]> {
  const result = await turso.execute('SELECT * FROM Extension WHERE isRemoved = false AND isActive = ?', [isActive]);
  return result.rows as unknown as Extension[];
}

export async function removeExtension(id: number): Promise<void> {
  await turso.execute('UPDATE Extension SET isRemoved = true WHERE id = ?', [id]);
}

export async function toggleExtension(id: number, isActive: number): Promise<void> {
  (isActive == 0) ? isActive = 1 : isActive = 0;
  await turso.execute('UPDATE Extension SET isActive = ? WHERE id = ?', [isActive, id]);
} 

export async function resetExtensions(): Promise<void> {
  await turso.execute('UPDATE Extension SET isRemoved = false, isActive = false');
}