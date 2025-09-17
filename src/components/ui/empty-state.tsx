"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, Plus } from 'lucide-react';
import React from 'react';

interface EmptyStateProps {
    title?: string;
    description?: string;
    actionLabel?: string;
    onAction?: () => void;
    icon?: React.ReactNode;
}

export function EmptyState({
    title = 'No datasets found',
    description = 'Get started by creating your first dataset to organize and manage your data.',
    actionLabel = 'Create Dataset',
    onAction,
    icon = <Package className="h-12 w-12 text-gray-400" />
}: EmptyStateProps) {
    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                    {icon}
                </div>
                <CardTitle className="text-xl">{title}</CardTitle>
                <CardDescription className="text-base">
                    {description}
                </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
                {onAction && (
                    <Button onClick={onAction} className="flex items-center gap-2">
                        <Plus className="h-4 w-4" />
                        {actionLabel}
                    </Button>
                )}
            </CardContent>
        </Card>
    );
} 