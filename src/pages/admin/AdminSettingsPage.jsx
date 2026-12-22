import { useEffect, useState } from 'react';
import { Save, ShieldCheck, FlaskConical } from 'lucide-react';
import { toast } from 'sonner';
import { useBusinessSettings } from '../../hooks/useBusinessSettings';
import { useAuth } from '../../features/auth/useAuth';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { saveBusinessSettings } from '../../features/settings/settingsService';
import { Input, Textarea } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { Loader } from '../../components/common/Loader';

export function AdminSettingsPage() {
  useDocumentTitle('Settings');
  const { settings, setSettings, loading } = useBusinessSettings();
  const { user, isFirebaseConfigured } = useAuth();
  const [form, setForm] = useState(settings);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const saved = await saveBusinessSettings(form);
      setSettings(saved);
      toast.success('Business settings saved.');
    } catch (err) {
      toast.error(err?.message || 'Unable to save settings.');
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <Loader label="Loading settings..." />;

  return (
    <div className="max-w-3xl space-y-6">
      {/* Connection status card */}
      <section className="card-surface p-6">
        <div className="flex items-start gap-3.5">
          <div
            className={
              isFirebaseConfigured
                ? 'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9F6F0] text-[#1C6B4B]'
                : 'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FDF4E4] text-[#9A6516]'
            }
          >
            {isFirebaseConfigured ? (
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            ) : (
              <FlaskConical className="h-5 w-5" aria-hidden="true" />
            )}
          </div>
          <div>
            <h2 className="text-base font-semibold text-[#18221F]">
              {isFirebaseConfigured ? 'Connected to Firebase' : 'Running in Local Demo Mode'}
            </h2>
            <p className="mt-1 text-sm text-[#68736E]">
              {isFirebaseConfigured
                ? 'Properties, inquiries, images, and business settings are persisted in your configured Firebase project.'
                : 'Add your Firebase web config variables to .env.local (see .env.example) to switch seamlessly to live Cloud Firestore, Auth, and Storage.'}
            </p>
            <p className="mt-2 text-xs text-[#68736E]">
              Signed in as <strong className="text-[#18221F]">{user?.email}</strong>
            </p>
          </div>
        </div>
      </section>

      {/* Public business profile form */}
      <form onSubmit={handleSubmit} className="card-surface space-y-5 p-6">
        <div>
          <h2 className="text-base font-semibold text-[#18221F]">Public Business Profile</h2>
          <p className="mt-1 text-xs text-[#68736E]">
            Shown in the public website footer and contact page. Never store private API secrets here.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Business Name"
            value={form.businessName || ''}
            onChange={(e) => updateField('businessName', e.target.value)}
            required
          />
          <Input
            label="Tagline"
            value={form.tagline || ''}
            onChange={(e) => updateField('tagline', e.target.value)}
          />
          <Input
            label="Contact Phone"
            value={form.phone || ''}
            onChange={(e) => updateField('phone', e.target.value)}
          />
          <Input
            label="Contact Email"
            type="email"
            value={form.email || ''}
            onChange={(e) => updateField('email', e.target.value)}
          />
          <Input
            label="Opening Hours"
            value={form.openingHours || ''}
            onChange={(e) => updateField('openingHours', e.target.value)}
            className="sm:col-span-2"
          />
          <div className="sm:col-span-2">
            <Textarea
              label="Office Address"
              rows={2}
              value={form.address || ''}
              onChange={(e) => updateField('address', e.target.value)}
            />
          </div>
          <div className="sm:col-span-2">
            <Input
              label="Footer Disclaimer / Compliance Note"
              value={form.reraNote || ''}
              onChange={(e) => updateField('reraNote', e.target.value)}
            />
          </div>
        </div>

        <div className="flex justify-end border-t border-[#E5E9E6] pt-4">
          <Button type="submit" loading={saving}>
            <Save className="h-4 w-4" aria-hidden="true" />
            Save Settings
          </Button>
        </div>
      </form>
    </div>
  );
}
