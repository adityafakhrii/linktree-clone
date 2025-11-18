'use client';

import { useState, useEffect } from 'react';
import { BrainCircuit, PlusCircle, Terminal } from 'lucide-react';
import type { Link } from '@/lib/definitions';
import { mockLinks as initialLinks } from '@/lib/data';
import { optimizeLinkOrder } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { AddLinkDialog } from '@/components/dashboard/add-link-dialog';
import LinkList from '@/components/dashboard/link-list';

const LOCAL_STORAGE_KEY = 'hublink-links';

export default function DashboardPage() {
  const [links, setLinks] = useState<Link[]>([]);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [showReasoning, setShowReasoning] = useState(false);
  const [reasoning, setReasoning] = useState('');
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
    try {
      const storedLinks = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (storedLinks) {
        setLinks(JSON.parse(storedLinks));
      } else {
        setLinks(initialLinks);
      }
    } catch (error) {
      console.error('Failed to parse links from localStorage', error);
      setLinks(initialLinks);
    }
  }, []);

  useEffect(() => {
    if (isClient) {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(links));
      } catch (error) {
        console.error('Failed to save links to localStorage', error);
      }
    }
  }, [links, isClient]);

  const handleUpdateLink = (updatedLink: Link) => {
    setLinks((prevLinks) =>
      prevLinks.map((link) => (link.id === updatedLink.id ? updatedLink : link))
    );
    toast({
      title: 'Success',
      description: 'Link updated successfully.',
    });
  };

  const handleDeleteLink = (linkId: string) => {
    setLinks((prevLinks) => prevLinks.filter((link) => link.id !== linkId));
    toast({
      title: 'Success',
      description: 'Link deleted successfully.',
    });
  };

  const handleAddLink = (newLink: Link) => {
    setLinks((prevLinks) => [newLink, ...prevLinks]);
    toast({
      title: 'Success',
      description: 'Link added successfully.',
    });
  };

  const handleOptimize = async () => {
    setIsOptimizing(true);
    try {
      const result = await optimizeLinkOrder({
        links: links.map((l) => ({
          id: l.id,
          url: l.url,
          title: l.title,
          clicks: l.clicks,
        })),
      });

      const orderedLinks = result.orderedLinkIds
        .map((id) => links.find((link) => link.id === id)!)
        .filter(Boolean);
      setLinks(orderedLinks);
      setReasoning(result.reasoning);
      setShowReasoning(true);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error',
        description: 'Failed to optimize links. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsOptimizing(false);
    }
  };

  return (
    <>
      <AlertDialog open={showReasoning} onOpenChange={setShowReasoning}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>AI Optimization Reasoning</AlertDialogTitle>
            <AlertDialogDescription>{reasoning}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowReasoning(false)}>
              Got it!
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Your Links</h2>
            <p className="text-muted-foreground">
              Manage your links here. Add, edit, or delete them.
            </p>
          </div>
          <div className="flex flex-shrink-0 gap-2">
            <AddLinkDialog onAddLink={handleAddLink}>
              <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Link
              </Button>
            </AddLinkDialog>
            <Button onClick={handleOptimize} disabled={isOptimizing}>
              <BrainCircuit className="mr-2 h-4 w-4" />
              {isOptimizing ? 'Optimizing...' : 'Optimize with AI'}
            </Button>
          </div>
        </div>

        <LinkList
          links={links}
          onUpdateLink={handleUpdateLink}
          onDeleteLink={handleDeleteLink}
        />
      </div>
    </>
  );
}
