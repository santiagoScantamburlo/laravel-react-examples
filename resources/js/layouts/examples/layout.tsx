import { Link } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';
import { Button } from '@/components/ui/button';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { examplesCatalog } from '@/lib/examples-catalog';
import { cn } from '@/lib/utils';

export default function ExamplesLayout({ children }: PropsWithChildren) {
    const { isCurrentOrParentUrl } = useCurrentUrl();

    return (
        <div className="px-4 py-6">
            <div className="flex flex-col lg:flex-row lg:space-x-8">
                <aside className="w-full lg:w-56 lg:shrink-0">
                    <nav
                        className="flex flex-col space-y-1"
                        aria-label="Inertia examples"
                    >
                        {examplesCatalog.map((entry) => (
                            <Button
                                key={entry.slug}
                                size="sm"
                                variant="ghost"
                                asChild
                                className={cn('w-full justify-start', {
                                    'bg-muted': isCurrentOrParentUrl(
                                        entry.href,
                                    ),
                                })}
                            >
                                <Link href={entry.href} prefetch>
                                    {entry.title}
                                </Link>
                            </Button>
                        ))}
                    </nav>
                </aside>

                <div className="min-w-0 flex-1 pt-6 lg:pt-0">
                    <section className="max-w-3xl">{children}</section>
                </div>
            </div>
        </div>
    );
}
