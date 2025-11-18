'use client';

import { useState, useEffect, useMemo } from 'react';
import { BrainCircuit, PlusCircle, Terminal } from 'lucide-react';
import {
  collection,
  query,
  orderBy,
  doc,
  serverTimestamp,
} from 'firebase/firestore';
import type { Link as LinkType } from '@/lib/definitions';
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
import {
  useFirebase,
  useCollection,
  useMemoFirebase,
  addDocumentNonBlocking,
  updateDocumentNonBlocking,
  deleteDocumentNonBlocking,
  initiateAnonymousSignIn,
} from '@/firebase';
import { Skeleton } from '@/components/ui/skeleton';


export default function DashboardPage() {
  const { firestore, auth, user, isUserLoading } = useFirebase();
  const [orderedLinks, setOrderedLinks] = useState<LinkType[] | null>(null);

  const linksCollection = useMemoFirebase(
    () => (user ? collection(firestore, `users/${user.uid}/links`) : null),
    [firestore, user]
  );

  const linksQuery = useMemoFirebase(
    () => (linksCollection ? query(linksCollection, orderBy('createdAt', 'desc')) : null),
    [linksCollection]
  );
  
  const { data: linksData, isLoading: isLoadingLinks, error: linksError } = useCollection<LinkType>(linksQuery);

  const [isOptimizing, setIsOptimizing] = useState(false);
  const [showReasoning, setShowReasoning] = useState(false);
  const [reasoning, setReasoning] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    if (!isUserLoading && !user) {
      initiateAnonymousSignIn(auth).then((userCredential) => {
        if (userCredential && typeof window !== 'undefined') {
          // Store the anonymous user ID to be used by the public page
          localStorage.setItem('anonymousUserId', userCredential.user.uid);
        }
      });
    } else if (user && typeof window !== 'undefined') {
      // If user is already logged in, ensure their ID is in local storage
      localStorage.setItem('anonymousUserId', user.uid);
    }
  }, [isUserLoading, user, auth]);

  const links = useMemo(() => orderedLinks || linksData, [orderedLinks, linksData]);

  const handleUpdateLink = (updatedLink: LinkType) => {
    if (!user) return;
    const linkRef = doc(firestore, `users/${user.uid}/links`, updatedLink.id);
    const { id, ...linkData } = updatedLink;
    updateDocumentNonBlocking(linkRef, linkData);
    toast({
      title: 'Success',
      description: 'Link updated successfully.',
    });
  };

  const handleDeleteLink = (linkId: string) => {
    if (!user) return;
    const linkRef = doc(firestore, `users/${user.uid}/links`, linkId);
    deleteDocumentNonBlocking(linkRef);
    toast({
      title: 'Success',
      description: 'Link deleted successfully.',
    });
  };

  const handleAddLink = (newLinkData: Omit<LinkType, 'id' | 'clicks' | 'createdAt'>) => {
     if (!linksCollection) {
        toast({
            title: 'Error',
            description: 'Cannot add link. User not authenticated.',
            variant: 'destructive',
        });
        return;
    }
    const newLink = {
        ...newLinkData,
        clicks: 0,
        createdAt: serverTimestamp(),
    }
    addDocumentNonBlocking(linksCollection, newLink);
    toast({
      title: 'Success',
      description: 'Link added successfully.',
    });
  };

  const handleOptimize = async () => {
    if(!links) return;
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

      const newOrderedLinks = result.orderedLinkIds
        .map((id) => links.find((link) => link.id === id)!)
        .filter(Boolean);
      setOrderedLinks(newOrderedLinks);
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

  const isLoading = isUserLoading || isLoadingLinks;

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
              <Button disabled={isLoading}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Link
              </Button>
            </AddLinkDialog>
            <Button onClick={handleOptimize} disabled={isOptimizing || isLoading || !links || links.length < 2}>
              <BrainCircuit className="mr-2 h-4 w-4" />
              {isOptimizing ? 'Optimizing...' : 'Optimize with AI'}
            </Button>
          </div>
        </div>
        
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
          </div>
        ) : (
          <LinkList
            links={links || []}
            onUpdateLink={handleUpdateLink}
            onDeleteLink={handleDeleteLink}
          />
        )}
      </div>
    </>
  );
}
