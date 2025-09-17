'use client';

import { Button } from '@/components/ui/button';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

export type ActionsProps = ComponentProps<'div'>;

export const Actions = ({ className, children, ...props }: ActionsProps) => (
    <div className={cn('flex items-center gap-1', className)} {...props}>
        {children}
    </div>
);

export type ActionProps = ComponentProps<typeof Button> & {
    tooltip?: string;
    label?: string;
};

export const Action = ({
    tooltip,
    children,
    label,
    className,
    variant = 'ghost',
    size = 'sm',
    ...props
}: ActionProps) => {
    const button = (
        <Button
            className={cn(
                'size-9 p-1.5 text-muted-foreground hover:text-foreground',
                className,
            )}
            size={size}
            type="button"
            variant={variant}
            {...props}
        >
            {children}
            <span className="sr-only">{label || tooltip}</span>
        </Button>
    );

    if (tooltip) {
        return (
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>{button}</TooltipTrigger>
                    <TooltipContent>
                        <p>{tooltip}</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        );
    }

    return button;
};


import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from '@/components/ui/avatar';
import type { UIMessage } from 'ai';
import type { HTMLAttributes } from 'react';

export type MessageProps = HTMLAttributes<HTMLDivElement> & {
    from: UIMessage['role'];
};

export const Message = ({ className, from, ...props }: MessageProps) => (
    <div
        className={cn(
            'group flex w-full items-end justify-end gap-2 py-4',
            from === 'user' ? 'is-user' : 'is-assistant flex-row-reverse justify-end',
            '[&>div]:max-w-[80%]',
            className,
        )}
        {...props}
    />
);

export type MessageContentProps = HTMLAttributes<HTMLDivElement>;

export const MessageContent = ({
    children,
    className,
    ...props
}: MessageContentProps) => (
    <div
        className={cn(
            'flex flex-col gap-2 rounded-lg text-sm text-foreground px-4 py-3 overflow-hidden',
            'group-[.is-user]:bg-primary group-[.is-user]:text-primary-foreground',
            'group-[.is-assistant]:bg-secondary group-[.is-assistant]:text-foreground',
            className,
        )}
        {...props}
    >
        <div className="is-user:dark">{children}</div>
    </div>
);

export type MessageAvatarProps = ComponentProps<typeof Avatar> & {
    src: string;
    name?: string;
};

export const MessageAvatar = ({
    src,
    name,
    className,
    ...props
}: MessageAvatarProps) => (
    <Avatar
        className={cn('size-8 ring ring-1 ring-border', className)}
        {...props}
    >
        <AvatarImage alt="" className="mt-0 mb-0" src={src} />
        <AvatarFallback>{name?.slice(0, 2) || 'ME'}</AvatarFallback>
    </Avatar>
);

