'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AppearanceForm() {
  const previewImage = PlaceHolderImages.find(
    (p) => p.id === 'appearance-preview'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Settings saved!',
      description: 'Your appearance settings have been updated.',
    });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <form onSubmit={handleSubmit} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Theme</CardTitle>
              <CardDescription>Select a color theme for your page.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {['Navy', 'Forest', 'Crimson', 'Midnight'].map((theme) => (
                  <div key={theme}>
                    <Label
                      htmlFor={theme}
                      className="block h-16 w-full cursor-pointer rounded-lg border-2 border-muted bg-popover hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                    >
                      <div className="flex h-full items-center justify-center">
                        {theme}
                      </div>
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Typography</CardTitle>
              <CardDescription>Choose fonts for your page.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Headlines</Label>
                <Select defaultValue="roboto">
                  <SelectTrigger>
                    <SelectValue placeholder="Select a font" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="roboto">Roboto</SelectItem>
                    <SelectItem value="inter">Inter</SelectItem>
                    <SelectItem value="lato">Lato</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Body</Label>
                <Select defaultValue="roboto">
                  <SelectTrigger>
                    <SelectValue placeholder="Select a font" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="roboto">Roboto</SelectItem>
                    <SelectItem value="inter">Inter</SelectItem>
                    <SelectItem value="lato">Lato</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Custom Background</CardTitle>
              <CardDescription>
                Upload a custom background image.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Input type="file" />
              <p className="mt-2 text-sm text-muted-foreground">
                Max file size: 5MB. Recommended dimensions: 1920x1080.
              </p>
            </CardContent>
          </Card>

          <Button type="submit">Save Changes</Button>
        </form>
      </div>
      <div className="lg:col-span-2">
        <Card className="sticky top-20">
          <CardHeader>
            <CardTitle>Live Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative mx-auto aspect-[9/16] w-full max-w-sm overflow-hidden rounded-xl border-4 border-foreground bg-primary/10">
              {previewImage && (
                <Image
                  src={previewImage.imageUrl}
                  alt="preview"
                  fill
                  className="object-cover"
                  data-ai-hint={previewImage.imageHint}
                />
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
