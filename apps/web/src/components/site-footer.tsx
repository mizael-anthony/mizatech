import { Link } from 'react-router';
import { Brand } from '@/components/brand';
import { business, businessPhoneHref, businessAddressLine } from '@/constants/business';

export function SiteFooter() {
	return (
		<footer className="site-footer">
			<div className="footer-top">
				<Brand />
				<span>Creative thinking. Intelligent production.</span>
				<a href={`mailto:${business.email}`}>{business.email}</a>
			</div>
			<div className="footer-contact">
				<div className="footer-contact-block">
					<span className="footer-label">CALL</span>
					<a href={businessPhoneHref}>{business.phone}</a>
				</div>
				<div className="footer-contact-block">
					<span className="footer-label">EMAIL</span>
					<a href={`mailto:${business.email}`}>{business.email}</a>
				</div>
				<div className="footer-contact-block">
					<span className="footer-label">VISIT</span>
					<span>{businessAddressLine}</span>
				</div>
			</div>
			<div className="footer-bottom">
				<p>© Mizatech LLC. All rights reserved.</p>
				<p>{business.region}</p>
				<nav aria-label="Legal">
					<Link to="/privacy-policy">Privacy Policy</Link>
					<Link to="/terms-of-service">Terms of Service</Link>
				</nav>
			</div>
		</footer>
	);
}
