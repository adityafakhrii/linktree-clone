import AppearanceForm from '@/components/appearance/appearance-form';

export default function AppearancePage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Appearance</h2>
        <p className="text-muted-foreground">
          Customize the look and feel of your HubLink page.
        </p>
      </div>
      <AppearanceForm />
    </div>
  );
}
