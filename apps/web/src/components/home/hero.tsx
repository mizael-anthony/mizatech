import { ArrowUpRight, ArrowDown, Clapperboard } from 'lucide-react';

const heroImage =
	'https://images.hostinger.com/44fcbba4-a4f7-4ee3-ad60-c11b14a992f8/4371f762-7bee-4346-986e-d4c061a113a2.png';
const heroImageSrcset =
	'https://images.hostinger.com/44fcbba4-a4f7-4ee3-ad60-c11b14a992f8/4371f762-7bee-4346-986e-d4c061a113a2.png?width=375 375w, https://images.hostinger.com/44fcbba4-a4f7-4ee3-ad60-c11b14a992f8/4371f762-7bee-4346-986e-d4c061a113a2.png?width=768 768w, https://images.hostinger.com/44fcbba4-a4f7-4ee3-ad60-c11b14a992f8/4371f762-7bee-4346-986e-d4c061a113a2.png?width=1024 1024w, https://images.hostinger.com/44fcbba4-a4f7-4ee3-ad60-c11b14a992f8/4371f762-7bee-4346-986e-d4c061a113a2.png 1344w';

export function Hero() {
	return (
		<section className="hero" aria-labelledby="hero-title">
			<img
				className="hero-bg"
				src={heroImage}
				srcSet={heroImageSrcset}
				sizes="100vw"
				alt=""
				aria-hidden="true"
				loading="eager"
			/>
			<span className="edge-label">CREATIVE INTELLIGENCE / MIZATECH</span>
			<div className="hero-content">
				<div className="eyebrow">
					<span className="status-dot" /> AI-POWERED. HUMAN-DIRECTED.
				</div>
				<div className="hero-emblem" aria-hidden="true">
					<span>M</span>
					<span>Z</span>
					<span>T</span>
				</div>
				<h1 id="hero-title">
					High-Impact AI Video.
					<br />
					<span>Built for Modern Brands.</span>
				</h1>
				<p>
					Turning ideas into motion with AI — promotional videos and creative digital content
					<br className="desktop-break" /> for businesses and creators ready to stand out.
				</p>
				<a className="primary-button" href="#contact">
					Let’s talk about your project <ArrowUpRight size={18} />
				</a>
				<div className="hero-note">
					<Clapperboard size={15} /> Digital ideas. Real-world impact.
				</div>
			</div>
			<a className="hero-bottom" href="#services">
				<span>EXPLORE OUR SERVICES</span>
				<ArrowDown size={16} />
			</a>
			<span className="hero-index">01 / THE VISION</span>
		</section>
	);
}
