import { founder } from '@/data/founder';
import { business } from '@/constants/business';

export function Founder() {
	return (
		<section id="founder" className="section founder-section">
			<div className="founder-photo">
				<img
					src={founder.photo}
					srcSet={founder.photoSrcset}
					sizes="(min-width: 900px) 380px, 80vw"
					alt={`${founder.name}, ${founder.role} of ${business.name}`}
					loading="lazy"
				/>
				<span className="founder-photo-tag" aria-hidden="true">
					MZT / FOUNDER
				</span>
			</div>
			<div className="founder-copy">
				<div className="eyebrow">04 / LEADERSHIP</div>
				<h2>
					The person behind
					<br />
					<span>the production.</span>
				</h2>
				<p className="founder-name">{founder.name}</p>
				<p className="founder-role">
					{founder.role} · {business.name}
				</p>
				<p className="founder-bio">{founder.bio}</p>
				<dl className="founder-details">
					{founder.details.map((detail) => (
						<div className="founder-detail" key={detail.label}>
							<dt>{detail.label}</dt>
							<dd>{detail.value}</dd>
						</div>
					))}
				</dl>
			</div>
		</section>
	);
}
