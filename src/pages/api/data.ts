import type { APIRoute } from 'astro';
import { getExtensionList, getActiveExtensionList, removeExtension, toggleExtension, resetExtensions } from '../../db/turso';
import type { Extension } from '../../models/extension';


export const GET: APIRoute = async ({ request }) => {
  const url = new URL(request.url);
  const isRemoved = url.searchParams.get('isRemoved');
  const isActive = url.searchParams.get('isActive');

  try {
    if (isActive !== null) {
      const activeExtensions: Extension[] = await getActiveExtensionList(parseInt(isActive));
      return new Response(JSON.stringify(activeExtensions), {
        headers: { 'Content-Type': 'application/json' },
      });
    }
    const extensions: Extension[] = await getExtensionList(parseInt(isRemoved ?? "0"));
    return new Response(JSON.stringify(extensions), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response('Error fetching extensions', { status: 500 });
  }
};

export const POST: APIRoute = async ({ request }) => {
  const { action, id, isactive } = await request.json();
  

  try {
    switch (action) {
      case 'remove':
        await removeExtension(id);
        break;
      case 'toggle':
        await toggleExtension(id, isactive);
        break;
      case 'reset':
        await resetExtensions();
        break;
      default:
        return new Response('Invalid action', { status: 400 });
    }
    return new Response('Success', { status: 200 });
  } catch (error) {
    return new Response('Error processing request', { status: 500 });
  }
};