import { Link } from 'react-router';
import { business, businessPhoneHref, businessAddressLine } from '@/constants/business';

export function LegalContent({ type }: { type: 'privacy' | 'terms' }) {
	const privacy = type === 'privacy';
	return (
		<main className="legal-page">
			<Link className="text-link" to="/">
				← Back to Mizatech
			</Link>
			<h1>{privacy ? 'Privacy Policy' : 'Terms of Service'}</h1>
			<p>Effective date: December 8, 2026</p>
			{privacy ? (
				<>
					<p>
						Mizatech LLC, registered in the State of Missouri, United States, respects your privacy. This
						policy explains how we handle information submitted through this website.
					</p>
					<h2>Information we collect</h2>
					<p>
						We collect only the contact details you voluntarily submit through our contact form — such as
						your name, email address, and message — to respond to inquiries and project requests. Please do
						not submit sensitive personal or financial information. Our hosting infrastructure may process
						basic technical information, such as IP addresses and request logs, to operate and secure the
						website.
					</p>
					<h2>How we use your information</h2>
					<p>
						We use your information to respond to your inquiry, communicate about potential projects, and
						maintain the security of our website. We do not sell your personal data and do not use contact
						submissions for unsolicited marketing.
					</p>
					<h2>Analytics and cookies</h2>
					<p>
						This website uses basic technical analytics and cookies only to measure and improve site
						performance. These tools do not track you across other websites for advertising. Fonts are
						loaded from Google Fonts, which may receive technical information such as your IP address.
					</p>
					<h2>Storage and service providers</h2>
					<p>
						Contact submissions are stored privately using our website hosting and database services.
						Authorized personnel and service providers may process this information as needed to operate the
						website and respond to you. We retain information only as reasonably needed for these purposes
						or as required by law.
					</p>
					<h2>Your choices</h2>
					<p>
						You may request access, correction, or deletion of the information you submitted by contacting{' '}
						<a href={`mailto:${business.email}`}>{business.email}</a>. Requests are subject to identity
						verification and any applicable legal requirements.
					</p>
					<h2>Updates and contact</h2>
					<p>
						We may update this policy as our website changes. For privacy questions, contact Mizatech LLC at{' '}
						<a href={`mailto:${business.email}`}>{business.email}</a>, {businessAddressLine},{' '}
						{business.region}.
					</p>
				</>
			) : (
				<>
					<p>
						These terms govern your use of the Mizatech LLC website. By using this website, you agree to
						these terms.
					</p>
					<h2>Purpose of this website</h2>
					<p>
						The content on this website is provided for informational purposes about Mizatech LLC’s
						AI-generated video and digital content services. This website does not accept orders, bookings,
						or payments. Sending an inquiry does not create a contract or commit either party to a project.
					</p>
					<h2>Project agreements</h2>
					<p>
						Any project deliverables, scope of work, fees, timelines, usage rights, and delivery obligations
						are defined per client agreement in writing. Website descriptions are general information and do
						not replace a signed project agreement.
					</p>
					<h2>Acceptable use</h2>
					<p>
						You agree not to misuse this website, submit unlawful or misleading content, interfere with its
						operation, or attempt to access private information. Please submit only information you have the
						right to share.
					</p>
					<h2>Intellectual property</h2>
					<p>
						The Mizatech LLC brand and original website content are protected by applicable intellectual
						property laws. You may view the website for personal or business evaluation; other reuse
						requires permission, except where permitted by law. Rights in client deliverables are addressed
						in separate project agreements.
					</p>
					<h2>Limitation of liability</h2>
					<p>
						We aim to provide accurate information and a reliable website, but do not guarantee uninterrupted
						availability or that all information is error-free. To the extent permitted by law, Mizatech LLC
						is not liable for indirect or incidental damages arising from use of this website. Nothing in
						these terms excludes liability that cannot lawfully be excluded.
					</p>
					<h2>Governing law and changes</h2>
					<p>
						These terms are governed by the applicable laws of the State of Missouri, United States, subject
						to any mandatory legal rights. We may update these terms by publishing a revised version on this
						page.
					</p>
					<h2>Contact</h2>
					<p>
						For questions, contact Mizatech LLC at <a href={`mailto:${business.email}`}>{business.email}</a>
						, <a href={businessPhoneHref}>{business.phone}</a>, {businessAddressLine}.
					</p>
				</>
			)}
		</main>
	);
}
