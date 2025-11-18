'use client';

import { useState, useEffect } from 'react';
import { useFirebase } from '@/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import AppearancePreview from '@/components/appearance/appearance-preview';

export type Theme = {
  primaryColor: string;
  backgroundColor: string;
  fontFamily: string;
};

export default function AppearancePage() {
  const { firestore, user } = useFirebase();
  const { toast } = useToast();
  const [theme, setTheme] = useState<Theme>({
    primaryColor: '#000080',
    backgroundColor: '#FFFFFF',
    fontFamily: 'Roboto',
  });
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const themeRef = user ? doc(firestore, `users/${user.uid}/themes/active`) : null;

  useEffect(() => {
    const fetchTheme = async () => {
      if (user && themeRef) {
        setIsLoading(true);
        try {
          const docSnap = await getDoc(themeRef);
          if (docSnap.exists()) {
            setTheme(docSnap.data() as Theme);
          }
        } catch (error) {
          console.error("Error fetching theme:", error);
          toast({
            title: 'Error',
            description: 'Could not load your saved theme.',
            variant: 'destructive',
          });
        } finally {
          setIsLoading(false);
        }
      } else if (user === null) {
         // If there's no user, we might be waiting for auth or user is not logged in.
         // if auth is loading, we wait. if not loading, we can stop.
         setIsLoading(false);
      }
    };
    fetchTheme();
  }, [user, toast]);


  const handleThemeChange = (key: keyof Theme, value: string) => {
    setTheme((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    if (!themeRef) {
      toast({
        title: 'Error',
        description: 'You must be logged in to save settings.',
        variant: 'destructive',
      });
      return;
    }
    setIsSaving(true);
    try {
      await setDoc(themeRef, theme);
      toast({
        title: 'Theme saved!',
        description: 'Your new appearance has been saved successfully.',
      });
    } catch (error) {
      console.error('Error saving theme:', error);
      toast({
        title: 'Error',
        description: 'Could not save your theme. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const availableFonts = ['Roboto', 'Inter', 'Lato', 'Merriweather'];
  const availableColors = [
    { name: 'Navy', value: '#000080' },
    { name: 'Forest', value: '#228B22' },
    { name: 'Crimson', value: '#DC143C' },
    { name: 'Midnight', value: '#191970' },
    { name: 'Goldenrod', value: '#DAA520' },
    { name: 'Teal', value: '#008080' },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <div className="space-y-6">
           <div>
            <h2 className="text-2xl font-bold tracking-tight">Appearance</h2>
            <p className="text-muted-foreground">
              Customize the look and feel of your HubLink page.
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Color Theme</CardTitle>
              <CardDescription>
                Select primary and background colors for your page.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Primary Color</Label>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {availableColors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => handleThemeChange('primaryColor', color.value)}
                      className={`
                        h-12 w-full rounded-md border-2 
                        ${theme.primaryColor === color.value ? 'border-ring' : 'border-transparent'}
                      `}
                      style={{ backgroundColor: color.value }}
                      aria-label={color.name}
                    />
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label>Background Color</Label>
                 <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                    <button onClick={() => handleThemeChange('backgroundColor', '#FFFFFF')} className={`h-12 w-full rounded-md border-2 bg-white ${theme.backgroundColor === '#FFFFFF' ? 'border-ring' : 'border-muted'}`} />
                    <button onClick={() => handleThemeChange('backgroundColor', '#F0F0F0')} className={`h-12 w-full rounded-md border-2 bg-gray-100 ${theme.backgroundColor === '#F0F0F0' ? 'border-ring' : 'border-muted'}`} />
                    <button onClick={() => handleThemeChange('backgroundColor', '#000000')} className={`h-12 w-full rounded-md border-2 bg-black ${theme.backgroundColor === '#000000' ? 'border-ring' : 'border-muted'}`} />
                 </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Typography</CardTitle>
              <CardDescription>Choose a font for your page.</CardDescription>
            </CardHeader>
            <CardContent>
              <Label>Font Family</Label>
              <Select
                value={theme.fontFamily}
                onValueChange={(value) => handleThemeChange('fontFamily', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a font" />
                </SelectTrigger>
                <SelectContent>
                  {availableFonts.map((font) => (
                    <SelectItem key={font} value={font}>
                      {font}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Button onClick={handleSave} disabled={isSaving || isLoading}>
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>
      <div className="lg:col-span-2">
        <Card className="sticky top-20">
          <CardHeader>
            <CardTitle>Live Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <AppearancePreview theme={theme} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
