import type { InertiaLinkProps } from '@inertiajs/react';

export type SourceFile = {
    path: string;
    language: string;
    code: string;
};

export type ExamplePageProps = {
    sources: SourceFile[];
};

export type NoteItem = {
    id: number;
    title: string;
    category: string;
    body?: string;
    likes_count?: number;
};

export type ExampleCatalogEntry = {
    slug: string;
    title: string;
    description: string;
    href: NonNullable<InertiaLinkProps['href']>;
    group: string;
};
