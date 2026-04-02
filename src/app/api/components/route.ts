import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { getAllComponents, getComponentBySlug } from '@/lib/components';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const slug = searchParams.get('slug');

  if (slug) {
    // Return a single component if slug is provided
    const component = await getComponentBySlug(slug);
    if (!component) {
      return NextResponse.json({ error: 'Component not found' }, { status: 404 });
    }
    return NextResponse.json(component);
  }

  // Otherwise return all components (metadata only, to keep response size small)
  const components = await getAllComponents();
  return NextResponse.json(components);
}
