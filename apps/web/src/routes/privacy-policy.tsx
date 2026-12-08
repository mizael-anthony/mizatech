import type { Route } from './+types/privacy-policy';
import { seo } from '@/lib/seo';
import { LegalContent } from '@/components/legal-content';
export function meta({ matches, location }: Route.MetaArgs) { return seo({ matches, location }, { title: 'Privacy Policy | Mizatech LLC', description: 'How Mizatech LLC collects, uses, and protects information submitted through its website.', image: 'https://images.hostinger.com/44fcbba4-a4f7-4ee3-ad60-c11b14a992f8/7f166a07-0a22-4fd5-9f16-62bbfdd1c59e.png' }); }
export default function PrivacyPolicy() { return <LegalContent type="privacy" />; }
