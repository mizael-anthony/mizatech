import { Brand } from '@/components/brand';
export function SiteHeader() {
 return <header className="site-header"><div className="header-inner"><Brand /><nav aria-label="Main navigation"><a href="/#services">Services</a><a href="/#about">About</a><a className="nav-contact" href="/#contact">Contact <span aria-hidden="true">↗</span></a></nav></div></header>;
}
