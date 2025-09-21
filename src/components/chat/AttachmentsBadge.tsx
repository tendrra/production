import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent } from '@/components/ui/dialog';
import { ChevronLeft, ChevronRight, Copy, Download, ExternalLink, FileText, Maximize2, X } from 'lucide-react';
import React, { useCallback, useMemo, useState } from 'react';
import { toast } from 'sonner';

export interface Attachment {
    name: string;
    contentType: string;
    url: string;
    size: number;
}

interface AttachmentsBadgeProps {
    attachments: Attachment[];
}

export const AttachmentsBadge: React.FC<AttachmentsBadgeProps> = React.memo(({ attachments }) => {
    AttachmentsBadge.displayName = 'AttachmentsBadge';
    const [isOpen, setIsOpen] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);

    const fileAttachments = useMemo(() => attachments.filter(
        att => att.contentType?.startsWith('image/') || att.contentType === 'application/pdf'),
        [attachments]
    );

    const isPdf = useCallback((attachment: Attachment) => attachment.contentType === 'application/pdf', []);

    if (fileAttachments.length === 0) return null;

    return (
        <>
            <div className="mt-2 flex flex-wrap gap-2">
                {fileAttachments.map((attachment, i) => {
                    const fileName = attachment.name || `File ${i + 1}`;
                    const truncatedName = fileName.length > 15 ? fileName.substring(0, 12) + '...' : fileName;
                    const fileExtension = fileName.split('.').pop()?.toLowerCase();
                    const isImage = attachment.contentType?.startsWith('image/');
                    return (
                        <button
                            key={i}
                            onClick={() => {
                                setSelectedIndex(i);
                                setIsOpen(true);
                            }}
                            className="flex items-center gap-1.5 max-w-xs rounded-full pl-1 pr-3 py-1 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
                            aria-label={`Open attachment ${truncatedName}`}
                        >
                            <div className="h-6 w-6 rounded-full overflow-hidden shrink-0 flex items-center justify-center bg-white dark:bg-neutral-900">
                                {isPdf(attachment) ? (
                                    <FileText className="h-4 w-4 text-red-500 dark:text-red-400" />
                                ) : isImage ? (
                                    <img src={attachment.url} alt={fileName} className="h-full w-full object-cover" />
                                ) : (
                                    <FileText className="h-4 w-4 text-blue-500 dark:text-blue-400" />
                                )}
                            </div>
                            <span className="text-xs font-medium text-neutral-700 dark:text-neutral-300 truncate">
                                {truncatedName}
                                {fileExtension && !isPdf(attachment) && !isImage && (
                                    <span className="text-neutral-500 dark:text-neutral-400 ml-0.5">.{fileExtension}</span>
                                )}
                            </span>
                        </button>
                    );
                })}
            </div>
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogContent className="p-0 bg-white dark:bg-neutral-900 sm:max-w-3xl w-[90vw] max-h-[85vh] overflow-hidden">
                    <div className="flex flex-col h-full max-h-[85vh]">
                        <header className="p-2 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => {
                                        navigator.clipboard.writeText(fileAttachments[selectedIndex].url);
                                        toast.success('File URL copied to clipboard');
                                    }}
                                    className="h-8 w-8 rounded-md text-neutral-600 dark:text-neutral-400"
                                    title="Copy link"
                                    aria-label="Copy file URL"
                                >
                                    <Copy className="h-4 w-4" />
                                </Button>
                                <a
                                    href={fileAttachments[selectedIndex].url}
                                    download={fileAttachments[selectedIndex].name}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center h-8 w-8 rounded-md text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
                                    title="Download"
                                    aria-label="Download file"
                                >
                                    <Download className="h-4 w-4" />
                                </a>
                                {isPdf(fileAttachments[selectedIndex]) && (
                                    <a
                                        href={fileAttachments[selectedIndex].url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center h-8 w-8 rounded-md text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
                                        title="Open in new tab"
                                        aria-label="Open PDF in new tab"
                                    >
                                        <ExternalLink className="h-4 w-4" />
                                    </a>
                                )}
                                <Badge
                                    variant="secondary"
                                    className="rounded-full px-2.5 py-0.5 text-xs font-medium bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700"
                                >
                                    {selectedIndex + 1} of {fileAttachments.length}
                                </Badge>
                            </div>
                            <DialogClose className="h-8 w-8 rounded-md flex items-center justify-center text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors" aria-label="Close attachment dialog">
                                <X className="h-4 w-4" />
                            </DialogClose>
                        </header>
                        <div className="flex-1 p-1 overflow-auto flex items-center justify-center">
                            <div className="relative flex items-center justify-center w-full h-full">
                                {isPdf(fileAttachments[selectedIndex]) ? (
                                    <div className="w-full h-[60vh] flex flex-col rounded-md overflow-hidden border border-neutral-200 dark:border-neutral-700 mx-auto">
                                        <div className="bg-neutral-100 dark:bg-neutral-800 py-1.5 px-2 flex items-center justify-between border-b border-neutral-200 dark:border-neutral-700">
                                            <div className="flex items-center gap-2">
                                                <FileText className="h-4 w-4 text-red-500 dark:text-red-400" />
                                                <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300 truncate max-w-[200px]">
                                                    {fileAttachments[selectedIndex].name || `PDF ${selectedIndex + 1}`}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <a
                                                    href={fileAttachments[selectedIndex].url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center justify-center h-7 w-7 rounded-md text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
                                                    title="Open fullscreen"
                                                    aria-label="Open PDF fullscreen"
                                                >
                                                    <Maximize2 className="h-3.5 w-3.5" />
                                                </a>
                                            </div>
                                        </div>
                                        <div className="flex-1 w-full bg-white">
                                            <object
                                                data={fileAttachments[selectedIndex].url}
                                                type="application/pdf"
                                                className="w-full h-full"
                                            >
                                                <div className="flex flex-col items-center justify-center w-full h-full bg-neutral-100 dark:bg-neutral-800">
                                                    <FileText className="h-12 w-12 text-red-500 dark:text-red-400 mb-4" />
                                                    <p className="text-neutral-600 dark:text-neutral-300 text-sm mb-2">
                                                        PDF cannot be displayed directly
                                                    </p>
                                                    <div className="flex gap-2">
                                                        <a
                                                            href={fileAttachments[selectedIndex].url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="px-3 py-1.5 bg-red-500 text-white text-xs font-medium rounded-md hover:bg-red-600 transition-colors"
                                                            aria-label="Open PDF"
                                                        >
                                                            Open PDF
                                                        </a>
                                                        <a
                                                            href={fileAttachments[selectedIndex].url}
                                                            download={fileAttachments[selectedIndex].name}
                                                            className="px-3 py-1.5 bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-200 text-xs font-medium rounded-md hover:bg-neutral-300 dark:hover:bg-neutral-600 transition-colors"
                                                            aria-label="Download PDF"
                                                        >
                                                            Download
                                                        </a>
                                                    </div>
                                                </div>
                                            </object>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-center h-[60vh]">
                                        <img
                                            src={fileAttachments[selectedIndex].url}
                                            alt={fileAttachments[selectedIndex].name || `Image ${selectedIndex + 1}`}
                                            className="max-w-full max-h-[60vh] object-contain rounded-md mx-auto"
                                        />
                                    </div>
                                )}
                                {fileAttachments.length > 1 && (
                                    <>
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            onClick={() => setSelectedIndex(prev => (prev === 0 ? fileAttachments.length - 1 : prev - 1))}
                                            className="absolute left-2 top-1/2 transform -translate-y-1/2 h-8 w-8 rounded-full bg-white/90 dark:bg-neutral-800/90 border border-neutral-200 dark:border-neutral-700 shadow-xs"
                                            aria-label="Previous attachment"
                                        >
                                            <ChevronLeft className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            onClick={() => setSelectedIndex(prev => (prev === fileAttachments.length - 1 ? 0 : prev + 1))}
                                            className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 rounded-full bg-white/90 dark:bg-neutral-800/90 border border-neutral-200 dark:border-neutral-700 shadow-xs"
                                            aria-label="Next attachment"
                                        >
                                            <ChevronRight className="h-4 w-4" />
                                        </Button>
                                    </>
                                )}
                            </div>
                        </div>
                        {fileAttachments.length > 1 && (
                            <div className="border-t border-neutral-200 dark:border-neutral-800 p-2">
                                <div className="flex items-center justify-center gap-2 overflow-x-auto py-1 max-w-full">
                                    {fileAttachments.map((attachment, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setSelectedIndex(idx)}
                                            className={`relative h-10 w-10 rounded-md overflow-hidden shrink-0 transition-all ${selectedIndex === idx
                                                    ? 'ring-2 ring-primary ring-offset-1 ring-offset-background'
                                                    : 'opacity-70 hover:opacity-100'
                                                }`}
                                            aria-label={`Select attachment ${idx + 1}`}
                                        >
                                            {isPdf(attachment) ? (
                                                <div className="h-full w-full flex items-center justify-center bg-neutral-100 dark:bg-neutral-800">
                                                    <FileText className="h-4 w-4 text-red-500 dark:text-red-400" />
                                                </div>
                                            ) : (
                                                <img
                                                    src={attachment.url}
                                                    alt={attachment.name || `Thumbnail ${idx + 1}`}
                                                    className="h-full w-full object-cover"
                                                />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                        <footer className="border-t border-neutral-200 dark:border-neutral-800 p-2">
                            <div className="text-xs text-neutral-600 dark:text-neutral-400 flex items-center justify-between">
                                <span className="truncate max-w-[70%]">
                                    {fileAttachments[selectedIndex].name || `File ${selectedIndex + 1}`}
                                </span>
                                {fileAttachments[selectedIndex].size && (
                                    <span>{Math.round(fileAttachments[selectedIndex].size / 1024)} KB</span>
                                )}
                            </div>
                        </footer>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
}); 