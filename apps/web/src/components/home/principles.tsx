import { principles } from '@/data/principles';

export function Principles() {
	return (
		<section id="principles" className="section principles-section">
			<div className="section-heading">
				<div>
					<div className="eyebrow">02 / CORE PRINCIPLES</div>
					<h2>
						How we work.
						<br />
						<span>What you can count on.</span>
					</h2>
				</div>
				<p>
					Four standards behind every project —
					<br />
					from first idea to final delivery.
				</p>
			</div>
			<div className="principle-grid">
				{principles.map((principle) => (
					<article className="principle-card" key={principle.number}>
						<span className="principle-number">{principle.number}</span>
						<h3>{principle.title}</h3>
						<p>{principle.description}</p>
					</article>
				))}
			</div>
		</section>
	);
}
