import { permanentRedirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function GenericPostRedirectPage({ params }: PageProps) {
  const { slug } = await params;
  permanentRedirect(`/blog/${slug}`);
}
