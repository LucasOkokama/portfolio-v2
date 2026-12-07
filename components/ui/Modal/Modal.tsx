import { Container } from '@/components/layouts/Container/Container';
import { cn } from '@/lib/utils/cn';
import { Dialog } from 'radix-ui';
import type { ReactNode } from 'react';

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  className?: string;
};

export function Modal({
  open,
  onOpenChange,
  children,
  header,
  footer,
  className,
}: Props) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay
          className={cn(
            'z-20',
            'fixed inset-0',
            'backdrop-blur-xs',
            'bg-black/15 dark:bg-black/20',
          )}
        />
        <Dialog.Content
          className={cn(
            'z-25',
            'fixed top-1/2 left-1/2',
            '-translate-x-1/2 -translate-y-1/2',
            'w-[calc(100vw-4rem)] max-w-7xl',
            'h-200 max-h-[calc(100dvh-4rem)]',
            'flex flex-col',
            'overflow-hidden',
            className,
          )}
        >
          <Container className="h-full p-0">
            <div className="flex h-full w-full flex-col">
              {header}

              <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
                {children}
              </div>

              {footer}
            </div>
          </Container>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
