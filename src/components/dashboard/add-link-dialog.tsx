'use client';

import { useState, type ReactNode } from 'react';
import { Loader2, Wand2 } from 'lucide-react';
import type { Link } from '@/lib/definitions';
import { suggestLinkTitleAndDescription } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';

interface AddLinkDialogProps {
  children: ReactNode;
  onAddLink: (link: Link) => void;
}

export function AddLinkDialog({ children, onAddLink }: AddLinkDialogProps) {
  const [open, setOpen] = useState(false);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const { toast } = useToast();

  const handleSuggest = async () => {
    if (!url) {
      toast({
        title: 'URL is required',
        description: 'Please enter a URL to get suggestions.',
        variant: 'destructive',
      });
      return;
    }

    setIsSuggesting(true);
    try {
      const result = await suggestLinkTitleAndDescription({ link: url });
      setTitle(result.title);
      setDescription(result.description);
      toast({
        title: 'Suggestions applied!',
        description: 'AI has generated a title and description for you.',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description:
          'Could not generate suggestions. Please check the URL and try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !url) {
      toast({
        title: 'Missing fields',
        description: 'Title and URL are required.',
        variant: 'destructive',
      });
      return;
    }
    const newLink: Link = {
      id: new Date().getTime().toString(),
      title,
      description,
      url,
      clicks: 0,
      createdAt: new Date().toISOString(),
    };
    onAddLink(newLink);
    setOpen(false);
    // Reset form
    setUrl('');
    setTitle('');
    setDescription('');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add a new link</DialogTitle>
            <DialogDescription>
              Paste your link below. Use the AI assistant to generate a catchy
              title and description.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="url" className="text-right">
                URL
              </Label>
              <Input
                id="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="col-span-3"
                required
              />
            </div>
            <div className="flex justify-end">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={handleSuggest}
                disabled={isSuggesting}
              >
                {isSuggesting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                AI Suggest
              </Button>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="title" className="text-right">
                Title
              </Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description" className="text-right">
                Description
              </Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="col-span-3"
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Add Link</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
