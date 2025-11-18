import Image from 'next/image';
import { mockLinks } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Link2 } from 'lucide-react';

export default function UserProfilePage({
  params,
}: {
  params: { username: string };
}) {
  const userImage = PlaceHolderImages.find((p) => p.id === 'user-avatar');
  const backgroundImageUrl =
    'https://images.unsplash.com/photo-1500964757637-c85e8a162699?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxiZWF1dGlmdWwlMjBsYW5kc2NhcGV8ZW58MHx8fHwxNzAzMDk0NDYxfDA&ixlib=rb-4.0.3&q=80&w=1080';

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImageUrl}
          alt="Background image"
          fill
          className="object-cover"
          data-ai-hint="beautiful landscape"
        />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>
      </div>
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
        <h1 className="mt-4 text-2xl font-bold text-white">
          @{params.username}
        </h1>
        <p className="mt-1 text-center text-gray-200">
          Welcome to my page! Here are all my important links.
        </p>

        <div className="mt-8 w-full space-y-4">
          {mockLinks.map((link) => (
            <Button
              key={link.id}
              asChild
              variant="outline"
              className="h-auto w-full transform bg-white/80 p-4 text-center transition-transform hover:scale-105 hover:bg-white"
            >
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                <div className="flex w-full items-center">
                  <div className="flex-1 text-left">
                    <p className="font-semibold text-foreground">
                      {link.title}
                    </p>
                    {link.description && (
                      <p className="text-sm text-muted-foreground">
                        {link.description}
                      </p>
                    )}
                  </div>
                  <div className="ml-4 text-right text-muted-foreground">
                    <p className="text-sm font-semibold">{link.clicks}</p>
                    <p className="text-xs">clicks</p>
                  </div>
                </div>
              </a>
            </Button>
          ))}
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
