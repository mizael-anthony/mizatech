import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { Hero } from '@/components/home/hero';
import { Services } from '@/components/home/services';
import { Principles } from '@/components/home/principles';
import { About } from '@/components/home/about';
import { Founder } from '@/components/home/founder';
import { Contact } from '@/components/home/contact';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Mizatech LLC | AI Video & Creative Digital Production',
			description:
				'Mizatech LLC is a Missouri-based digital agency specializing in AI-generated promotional videos, social media content, and creative production consulting.',
			image:
				'https://images.hostinger.com/44fcbba4-a4f7-4ee3-ad60-c11b14a992f8/7f166a07-0a22-4fd5-9f16-62bbfdd1c59e.png',
			jsonLd: [
				{
					'@context': 'https://schema.org',
					'@type': 'Organization',
					name: 'Mizatech LLC',
					email: 'support@mizatech.online',
					telephone: '+1 (573) 555-0194',
					address: {
						'@type': 'PostalAddress',
						streetAddress: '117 South Lexington Street Ste 100',
						addressLocality: 'Harrisonville',
						addressRegion: 'MO',
						postalCode: '64701',
						addressCountry: 'US',
					},
				},
				{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Mizatech LLC' },
			],
		},
	);
}

export default function HomePage() {
	return (
		<main>
			<Hero />
			<Services />
			<Principles />
			<About />
			<Founder />
			<Contact />
		</main>
	);
}
