import type { PropsWithChildren } from 'react';
import SourceFiles from '@/components/examples/source-files';
import Heading from '@/components/heading';
import type { SourceFile } from '@/types/examples';

export default function ExampleSection({
    title,
    description,
    sources,
    openSources,
    children,
}: PropsWithChildren<{
    title: string;
    description: string;
    sources: SourceFile[];
    openSources?: boolean;
}>) {
    return (
        <div className="space-y-8">
            <Heading title={title} description={description} />
            <div className="space-y-6">{children}</div>
            <SourceFiles files={sources} open={openSources} />
        </div>
    );
}

export function Demo({
    title,
    children,
}: PropsWithChildren<{ title: string }>) {
    return (
        <section className="space-y-3 rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border">
            <h3 className="text-sm font-semibold">{title}</h3>
            {children}
        </section>
    );
}
