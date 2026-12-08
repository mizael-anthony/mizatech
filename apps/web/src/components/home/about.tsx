import { ArrowUpRight, MapPin } from 'lucide-react';
import { business, businessAddressLine, businessMapsHref } from '@/constants/business';

export function About() {
	return (
		<section id="about" className="section about-section">
			<div>
				<div className="eyebrow">03 / WHO WE ARE</div>
				<h2>
					New technology.
					<br />
					<span>Lasting standards.</span>
				</h2>
				<a className="location-label" href={businessMapsHref} target="_blank" rel="noopener noreferrer">
					<MapPin size={16} /> {business.region}
				</a>
			</div>
			<div className="about-copy">
				<p className="large-copy">
					We bring creative thinking and AI-powered production together to make digital content with purpose.
				</p>
				<p>
					Mizatech LLC is a digital agency registered in the State of Missouri, United States. We specialize in
					AI-generated videos and creative digital content for businesses and creators.
				</p>
				<p>
					Our approach is straightforward: understand your vision, explore the right tools, and focus on
					production quality. Innovation is how we work. Clear communication and thoughtful execution are what
					guide us.
				</p>
				<p className="about-address">
					{business.address.street}
					<br />
					{business.address.city}, {business.address.state} {business.address.zip}
				</p>
				<a className="text-link" href="#contact">
					Get to know us <ArrowUpRight size={18} />
				</a>
			</div>
		</section>
	);
}
