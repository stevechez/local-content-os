import Link from 'next/link';

import { brand, navItems } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { AuthStatus } from '@/components/auth/auth-status';

export function SiteHeader() {
	return (
		<header className="sticky top-0 z-50 border-b border-white/10 bg-background/75 backdrop-blur-xl">
			<div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
				<Link href="/" className="flex items-center gap-2">
					<div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 via-rose-500 to-amber-400 text-sm font-bold text-white shadow-[0_0_30px_rgba(236,72,153,0.35)]">
						LP
					</div>
					<span className="text-lg font-bold tracking-tight">{brand.name}</span>
				</Link>

				<nav className="hidden items-center gap-8 md:flex">
					{navItems.map(item => (
						<Link
							key={item.href}
							href={item.href}
							className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
						>
							{item.label}
						</Link>
					))}
				</nav>

				<AuthStatus />
			</div>
		</header>
	);
}
