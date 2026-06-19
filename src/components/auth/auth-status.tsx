'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut, UserCircle2 } from 'lucide-react';
import { toast } from 'sonner';

import { createSupabaseBrowserClient } from '@/lib/supabase/browser';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

type AuthStatusState = {
	email: string | null;
	isLoading: boolean;
};

export function AuthStatus() {
	const router = useRouter();

	const supabase = useMemo(() => {
		return createSupabaseBrowserClient();
	}, []);

	const [authStatus, setAuthStatus] = useState<AuthStatusState>({
		email: null,
		isLoading: true,
	});

	useEffect(() => {
		let isMounted = true;

		async function loadUser() {
			const {
				data: { user },
			} = await supabase.auth.getUser();

			if (!isMounted) {
				return;
			}

			setAuthStatus({
				email: user?.email ?? null,
				isLoading: false,
			});
		}

		loadUser();

		const {
			data: { subscription },
		} = supabase.auth.onAuthStateChange((_event, session) => {
			setAuthStatus({
				email: session?.user.email ?? null,
				isLoading: false,
			});
		});

		return () => {
			isMounted = false;
			subscription.unsubscribe();
		};
	}, [supabase]);

	async function handleLogout() {
		const { error } = await supabase.auth.signOut();

		if (error) {
			toast.error('Logout failed', {
				description: error.message,
			});
			return;
		}

		toast.success('Logged out', {
			description: 'You have been signed out of LocalProof.',
		});

		router.push('/login');
		router.refresh();
	}

	if (authStatus.isLoading) {
		return (
			<div className="flex items-center gap-3">
				<Button variant="ghost" className="hidden sm:inline-flex" disabled>
					Checking...
				</Button>

				<Button disabled>Start Free</Button>
			</div>
		);
	}

	if (!authStatus.email) {
		return (
			<div className="flex items-center gap-3">
				<Button variant="ghost" className="hidden sm:inline-flex" asChild>
					<Link href="/login">Login</Link>
				</Button>

				<Button asChild>
					<Link href="/signup">Start Free</Link>
				</Button>
			</div>
		);
	}

	return (
		<div className="flex items-center gap-3">
			<Badge variant="secondary" className="hidden max-w-48 truncate sm:flex">
				<UserCircle2 className="mr-1 size-3.5" />
				{authStatus.email}
			</Badge>

			<Button variant="ghost" className="hidden sm:inline-flex" asChild>
				<Link href="/dashboard">Dashboard</Link>
			</Button>

			<Button variant="outline" size="sm" onClick={handleLogout}>
				<LogOut className="mr-2 size-4" />
				Logout
			</Button>
		</div>
	);
}
