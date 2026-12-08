export function Brand({ compact = false }: { compact?: boolean }) {
 return <a className="brand" href="/" aria-label="Mizatech LLC home"><span className="brand-mark" aria-hidden="true"><span>M</span><span>Z</span><span>T</span></span>{!compact && <span>Mizatech <span className="brand-llc">LLC</span></span>}</a>;
}
