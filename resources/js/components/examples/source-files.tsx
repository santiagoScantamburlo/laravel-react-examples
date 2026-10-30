import { Check, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useClipboard } from '@/hooks/use-clipboard';
import type { SourceFile } from '@/types/examples';

function SourceFileItem({ file, open }: { file: SourceFile; open?: boolean }) {
    const [copiedText, copy] = useClipboard();
    const copied = copiedText === file.code;

    return (
        <details
            open={open}
            className="rounded-lg border border-sidebar-border/70 dark:border-sidebar-border"
        >
            <summary className="flex cursor-pointer items-center justify-between gap-2 px-3 py-2 font-mono text-sm">
                <span className="truncate">{file.path}</span>
                <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={(event) => {
                        event.preventDefault();
                        void copy(file.code);
                    }}
                >
                    {copied ? (
                        <Check className="size-4" />
                    ) : (
                        <Copy className="size-4" />
                    )}
                    {copied ? 'Copied' : 'Copy'}
                </Button>
            </summary>
            <pre className="max-h-96 overflow-auto border-t border-sidebar-border/70 bg-muted/40 p-3 text-xs dark:border-sidebar-border">
                <code data-language={file.language}>{file.code}</code>
            </pre>
        </details>
    );
}

export default function SourceFiles({
    files,
    open,
}: {
    files: SourceFile[];
    open?: boolean;
}) {
    return (
        <div className="space-y-2">
            <h3 className="text-sm font-medium">
                Archivos de este ejemplo ({files.length})
            </h3>
            {files.map((file) => (
                <SourceFileItem key={file.path} file={file} open={open} />
            ))}
        </div>
    );
}
