import { ArrowUpRight, Mail, MapPin, Phone, CheckCircle2 } from 'lucide-react';
import { pocketbaseClient } from '@/lib/pocketbase-client';
import { useFormSubmission } from '@/hooks/use-form-submission';
import { Link } from 'react-router';
import {
	business,
	businessPhoneHref,
	businessAddressLine,
	businessMapsHref,
} from '@/constants/business';

export function Contact() {
	const form = useFormSubmission({
		submit: (_values, data) => pocketbaseClient.collection('inquiries').create(data),
	});

	return (
		<section id="contact" className="section contact-section">
			<div className="contact-copy">
				<div className="eyebrow">05 / LET’S CONNECT</div>
				<h2>
					Good work starts
					<br />
					with <span>a conversation.</span>
				</h2>
				<p>
					Have an idea in mind? Tell us a little about it.
					<br />
					We’d love to hear what you’re creating.
				</p>
				<a className="contact-email" href={`mailto:${business.email}`}>
					<Mail size={19} /> {business.email} <ArrowUpRight size={18} />
				</a>
				<a className="contact-email" href={businessPhoneHref}>
					<Phone size={19} /> {business.phone} <ArrowUpRight size={18} />
				</a>
				<a
					className="contact-location"
					href={businessMapsHref}
					target="_blank"
					rel="noopener noreferrer"
				>
					<MapPin size={18} />
					<span>
						{business.name}
						<br />
						{businessAddressLine}
					</span>
				</a>
			</div>
			<form className="contact-form" onSubmit={form.onSubmit}>
				<input {...form.honeypotProps} />
				<div className="form-row">
					<label>
						Your name
						<input
							name="name"
							autoComplete="name"
							placeholder="Full name"
							required
							maxLength={150}
							aria-invalid={Boolean(form.fieldErrors.name)}
						/>
						{form.fieldErrors.name && <span className="field-error">{form.fieldErrors.name}</span>}
					</label>
					<label>
						Email address
						<input
							name="email"
							type="email"
							autoComplete="email"
							placeholder="you@company.com"
							required
							maxLength={254}
							aria-invalid={Boolean(form.fieldErrors.email)}
						/>
						{form.fieldErrors.email && <span className="field-error">{form.fieldErrors.email}</span>}
					</label>
				</div>
				<label>
					Your message
					<textarea
						name="message"
						placeholder="Tell us about your project, goals, or questions…"
						rows={5}
						required
						minLength={10}
						maxLength={5000}
						aria-invalid={Boolean(form.fieldErrors.message)}
					/>
					{form.fieldErrors.message && <span className="field-error">{form.fieldErrors.message}</span>}
				</label>
				<p className="form-privacy">
					We’ll use your details to respond to your inquiry. Read our{' '}
					<Link to="/privacy-policy">Privacy Policy</Link>.
				</p>
				<button className="primary-button" type="submit" disabled={form.isSubmitting}>
					{form.isSubmitting ? 'Sending message…' : 'Send message'}
					<ArrowUpRight size={18} />
				</button>
				<div aria-live="polite">
					{form.isSuccess && (
						<p className="form-success">
							<CheckCircle2 size={18} /> Thank you. Your message has been received.
						</p>
					)}
					{form.isError && (
						<p className="field-error">
							{form.errorStatus === 429
								? 'Too many requests. Please wait a moment and try again.'
								: `Your message could not be sent. Please try again or email ${business.email}.`}
						</p>
					)}
				</div>
			</form>
		</section>
	);
}
