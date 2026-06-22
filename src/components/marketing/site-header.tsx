import Link from 'next/link';

import { AuthStatus } from '@/components/auth/auth-status';

export function SiteHeader() {
	return (
		<header className="sticky top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur">
			<div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
				<Link href="/" className="text-xl font-bold tracking-tight">
					LocalProof
				</Link>

				<nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
					<Link href="/examples" className="transition hover:text-foreground">
						Examples
					</Link>

					<Link href="/pricing" className="transition hover:text-foreground">
						Pricing
					</Link>

					<Link href="/generate" className="transition hover:text-foreground">
						Generate
					</Link>

					<Link href="/posts" className="transition hover:text-foreground">
						Saved Packs
					</Link>

					<Link href="/repurpose" className="transition hover:text-foreground">
						Repurpose
					</Link>
				</nav>

				<AuthStatus />
			</div>
		</header>
	);
}
