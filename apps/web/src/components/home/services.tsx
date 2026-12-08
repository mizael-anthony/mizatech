import { Clapperboard, Smartphone, Layers3 } from 'lucide-react';
import { services } from '@/data/services';

const icons = [Clapperboard, Smartphone, Layers3];

export function Services() {
	return (
		<section id="services" className="section services-section">
			<div className="section-heading">
				<div>
					<div className="eyebrow">01 / WHAT WE DO</div>
					<h2>
						Creative capabilities.
						<br />
						<span>Built for what’s next.</span>
					</h2>
				</div>
				<p>
					From the first idea to the final frame,
					<br />
					we help your story take shape.
				</p>
			</div>
			<div className="service-grid">
				{services.map((service, index) => {
					const Icon = icons[index];
					return (
						<article className="service-card" key={service.number}>
							<div className="service-card-media">
								<img
									src={service.image}
									srcSet={service.imageSrcset}
									sizes="(min-width: 900px) 33vw, 100vw"
									alt={service.title}
									loading="lazy"
								/>
								<span className="service-card-icon" aria-hidden="true">
									<Icon size={22} strokeWidth={1.5} />
								</span>
							</div>
							<div className="service-card-body">
								<div className="card-top">
									<Icon size={26} strokeWidth={1.5} />
									<span>{service.number}</span>
								</div>
								<h3>{service.title}</h3>
								<p>{service.description}</p>
								<div className="card-tag">{service.tag}</div>
							</div>
						</article>
					);
				})}
			</div>
		</section>
	);
}
