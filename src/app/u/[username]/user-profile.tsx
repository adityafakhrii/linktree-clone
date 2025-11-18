'use client';

import { useEffect, useState } from 'react';
import {
  collection,
  query,
  orderBy,
  doc,
  getDoc,
  Firestore,
} from 'firebase/firestore';
import type { Link } from '@/lib/definitions';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Link2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import {
  FirebaseClientProvider,
  useCollection,
  useFirebase,
  useMemoFirebase,
} from '@/firebase';
import type { Theme } from '@/app/dashboard/appearance/page';

async function getTheme(
  firestore: Firestore,
  userId: string
): Promise<Theme> {
  const themeRef = doc(firestore, `users/${userId}/themes/active`);
  const docSnap = await getDoc(themeRef);
  if (docSnap.exists()) {
    return docSnap.data() as Theme;
  } else {
    // fallback to default if no theme is set
    return {
      primaryColor: '#000080',
      backgroundColor: '#FFFFFF',
      fontFamily: 'Roboto',
    };
  }
}

function UserProfileContent({ username }: { username: string }) {
  const { firestore } = useFirebase();
  const [userId, setUserId] = useState<string | null>(null);
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    // On the client, retrieve the userId from localStorage.
    // This ensures we're fetching data for the correct anonymous user.
    const storedUserId = localStorage.getItem('anonymousUserId');
    if (storedUserId) {
      setUserId(storedUserId);
    }
  }, []);

  const linksCollection = useMemoFirebase(
    () => (userId ? collection(firestore, `users/${userId}/links`) : null),
    [firestore, userId]
  );
  const linksQuery = useMemoFirebase(
    () =>
      linksCollection
        ? query(linksCollection, orderBy('createdAt', 'desc'))
        : null,
    [linksCollection]
  );
  const {
    data: links,
    isLoading: isLoadingLinks,
    error,
  } = useCollection<Link>(linksQuery);

  const userImage = PlaceHolderImages.find((p) => p.id === 'user-avatar');

  useEffect(() => {
    if (userId) {
      getTheme(firestore, userId).then(setTheme);
    }
  }, [userId, firestore]);

  const loading = isLoadingLinks || !theme || !userId;

  const dynamicStyles = theme
    ? ({
        '--public-bg-color': theme.backgroundColor,
        '--public-primary-color': theme.primaryColor,
        '--public-font-family': theme.fontFamily,
        fontFamily: 'var(--public-font-family)',
        backgroundColor: 'var(--public-bg-color)',
      } as React.CSSProperties)
    : {};

  const textColor =
    theme &&
    (theme.backgroundColor === '#000000' ||
      theme.backgroundColor === '#191970')
      ? '#FFFFFF'
      : '#000000';
  const buttonTextColor =
    theme &&
    (theme.primaryColor === '#FFFFFF' || theme.primaryColor === '#F0F0F0')
      ? '#000000'
      : '#FFFFFF';
  const buttonBgColor = theme ? theme.primaryColor : 'transparent';

  return (
    <div style={dynamicStyles} className="relative min-h-screen">
      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center p-4 pt-16">
        <Avatar className="h-24 w-24 border-4 border-background">
          {userImage && (
            <AvatarImage
              src={userImage.imageUrl}
              alt="User avatar"
              data-ai-hint={userImage.imageHint}
            />
          )}
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
        <h1 className="mt-4 text-2xl font-bold" style={{ color: textColor }}>
          @{username}
        </h1>
        <p className="mt-1 text-center" style={{ color: textColor }}>
          Welcome to my page! Here are all my important links.
        </p>

        <div className="mt-8 w-full space-y-4">
          {loading ? (
            <div className="space-y-4">
              <Skeleton className="h-[76px] w-full" />
              <Skeleton className="h-[76px] w-full" />
              <Skeleton className="h-[76px] w-full" />
            </div>
          ) : (
            links?.map((link) => (
              <Button
                key={link.id}
                asChild
                className="h-auto w-full transform p-4 text-center transition-transform hover:scale-105"
                style={{
                  backgroundColor: buttonBgColor,
                  color: buttonTextColor,
                  border: `2px solid ${buttonTextColor}`,
                }}
              >
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  <div className="flex w-full items-center">
                    <div className="flex-1 text-left">
                      <p className="font-semibold">{link.title}</p>
                      {link.description && (
                        <p className="text-sm opacity-90">
                          {link.description}
                        </p>
                      )}
                    </div>
                    <div className="ml-4 text-right">
                      <p className="text-sm font-semibold">{link.clicks}</p>
                      <p className="text-xs">clicks</p>
                    </div>
                  </div>
                </a>
              </Button>
            ))
          )}
          {!loading && links?.length === 0 && (
            <div
              className="rounded-md p-8 text-center text-muted-foreground"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                color: '#333',
              }}
            >
              No links have been added yet.
            </div>
          )}
        </div>

        <div className="mt-12 text-center">
          <Button
            variant="ghost"
            className="rounded-full bg-black/20 text-white hover:bg-black/40 hover:text-white"
          >
            <Link2 className="mr-2 h-4 w-4" />
            Powered by HubLink
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function UserProfile({ username }: { username: string }) {
  return (
    <FirebaseClientProvider>
      <UserProfileContent username={username} />
    </FirebaseClientProvider>
  );
}
