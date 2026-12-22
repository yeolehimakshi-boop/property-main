import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Lock, ArrowLeft, FlaskConical } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../features/auth/useAuth';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { DEMO_ADMIN_EMAIL, DEMO_ADMIN_PASSWORD } from '../../lib/constants';
import { BrandLogo } from '../../components/common/BrandLogo';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';

export function AdminLoginPage() {
  useDocumentTitle('Admin Login');
  const { login, isFirebaseConfigured } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/admin';

  const [email, setEmail] = useState(isFirebaseConfigured ? '' : DEMO_ADMIN_EMAIL);
  const [password, setPassword] = useState(isFirebaseConfigured ? '' : DEMO_ADMIN_PASSWORD);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
      toast.success('Welcome back to EstatePro Admin.');
      navigate(from, { replace: true });
    } catch (err) {
      setError(err?.message || 'Sign in failed. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F8F6] px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <Link to="/" aria-label="Return to public website">
            <BrandLogo />
          </Link>
          <h1 className="mt-6 text-2xl font-bold text-[#18221F]">Administrator Sign In</h1>
          <p className="mt-1.5 text-sm text-[#68736E]">
            Access property listings, customer inquiries, and platform settings.
          </p>
        </div>

        <div className="card-surface p-6 sm:p-8">
          {!isFirebaseConfigured && (
            <div className="mb-5 rounded-xl border border-[#F2DCB1] bg-[#FDF4E4] p-3.5 text-xs text-[#8A5B14]">
              <div className="flex items-center gap-1.5 font-semibold">
                <FlaskConical className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Local Demo Mode Active
              </div>
              <p className="mt-1 leading-relaxed">
                Firebase env keys are not set yet. Use demo credentials{' '}
                <code className="rounded bg-white/80 px-1 py-0.5 font-mono">
                  {DEMO_ADMIN_EMAIL}
                </code>{' '}
                /{' '}
                <code className="rounded bg-white/80 px-1 py-0.5 font-mono">
                  {DEMO_ADMIN_PASSWORD}
                </code>{' '}
                or configure <code className="font-mono">.env.local</code>.
              </p>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mb-4 rounded-xl border border-[#F0C7C7] bg-[#FCECEC] px-3.5 py-2.5 text-sm text-[#A23535]"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Admin Email"
              type="email"
              required
              autoComplete="email"
              placeholder="admin@estatepro.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              label="Password"
              type="password"
              required
              autoComplete="current-password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button type="submit" className="w-full" loading={submitting}>
              <Lock className="h-4 w-4" aria-hidden="true" />
              {submitting ? 'Signing In...' : 'Sign In'}
            </Button>
          </form>
        </div>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#68736E] hover:text-[#173F35]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
