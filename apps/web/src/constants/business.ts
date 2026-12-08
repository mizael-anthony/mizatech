export const business = {
	name: 'Mizatech LLC',
	email: 'support@mizatech.online',
	phone: '+1 (573) 555-0194',
	address: {
		street: '117 South Lexington Street Ste 100',
		city: 'Harrisonville',
		state: 'MO',
		zip: '64701',
		country: 'United States',
	},
	state: 'Missouri',
	region: 'Missouri, United States',
} as const;

export const businessPhoneHref = 'tel:+15735550194';

export const businessAddressLine = `${business.address.street}, ${business.address.city}, ${business.address.state} ${business.address.zip}`;

export const businessMapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(businessAddressLine)}`;
