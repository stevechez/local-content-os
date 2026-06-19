import Link from 'next/link';
import { ArrowRight, LockKeyhole, Sparkles } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type AuthCardProps = {
	mode: 'login' | 'signup';
};

export function AuthCard({ mode }: AuthCardProps) {
	const isSignup = mode === 'signup';

	return (
		<Card className="mx-auto w-full max-w-md overflow-hidden shadow-sm">
			<CardHeader className="border-b bg-muted/30 text-center">
				<div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-background">
					{isSignup ? (
						<Sparkles className="size-5" />
					) : (
						<LockKeyhole className="size-5" />
					)}
				</div>

				<Badge variant="secondary" className="mx-auto mb-3 w-fit">
					{isSignup ? 'Start your workspace' : 'Welcome back'}
				</Badge>

				<CardTitle className="text-3xl">
					{isSignup
						? 'Create your LocalProof account.'
						: 'Log in to LocalProof.'}
				</CardTitle>

				<p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
					{isSignup
						? 'Account creation is coming soon. For now, you can use demo mode and keep building your local content system in this browser.'
						: 'Authentication is coming soon. For now, open your local demo workspace and continue where you left off.'}
				</p>
			</CardHeader>

			<CardContent className="space-y-5 p-6">
				<div className="space-y-2">
					<Label htmlFor="email">Email</Label>
					<Input
						id="email"
						type="email"
						placeholder="you@example.com"
						disabled
					/>
				</div>

				<div className="space-y-2">
					<Label htmlFor="password">Password</Label>
					<Input
						id="password"
						type="password"
						placeholder="••••••••"
						disabled
					/>
				</div>

				<Button className="w-full" disabled>
					{isSignup ? 'Create Account' : 'Log In'}
				</Button>

				<div className="rounded-2xl border bg-muted/30 p-4">
					<p className="text-sm font-semibold">Demo mode</p>
					<p className="mt-2 text-sm leading-6 text-muted-foreground">
						Your profile, saved packs, and calendar are stored locally in this
						browser until Supabase Auth is connected.
					</p>

					<Button className="mt-4 w-full" asChild>
						<Link href={isSignup ? '/onboarding' : '/dashboard'}>
							{isSignup ? 'Continue to Demo Setup' : 'Open Demo Dashboard'}
							<ArrowRight className="ml-2 size-4" />
						</Link>
					</Button>
				</div>

				<div className="text-center text-sm text-muted-foreground">
					{isSignup ? (
						<>
							Already have a workspace?{' '}
							<Link href="/login" className="font-medium text-foreground">
								Log in
							</Link>
						</>
					) : (
						<>
							New to LocalProof?{' '}
							<Link href="/signup" className="font-medium text-foreground">
								Start free
							</Link>
						</>
					)}
				</div>
			</CardContent>
		</Card>
	);
}
