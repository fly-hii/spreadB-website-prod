'use client';
import { useParams } from 'next/navigation';
import DocsLayout from '../components/DocsLayout';

export default function DocPage() {
  const params = useParams();
  const slug = params?.slug || 'welcome';
  return <DocsLayout slug={slug} />;
}
