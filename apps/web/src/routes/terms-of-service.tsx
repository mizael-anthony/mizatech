import type { Route } from './+types/terms-of-service';
import { seo } from '@/lib/seo';
import { LegalContent } from '@/components/legal-content';
export function meta({ matches, location }: Route.MetaArgs) { return seo({ matches, location }, { title: 'Terms of Service | Mizatech LLC', description: 'Terms governing use of the Mizatech LLC informational showcase website.', image: 'https://images.hostinger.com/44fcbba4-a4f7-4ee3-ad60-c11b14a992f8/7f166a07-0a22-4fd5-9f16-62bbfdd1c59e.png' }); }
export default function TermsOfService() { return <LegalContent type="terms" />; }
