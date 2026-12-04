import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import { useAuth } from '../AuthContext';
import FormField from '../../components/FormField';
import { AlertCircleIcon, ArrowLeftIcon } from '../../components/Icons';

export default function LoginPage() {
  const { isLoggedIn, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/admin/projects';

  const [values, setValues] = useState({ email: '', password: '' });
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isLoggedIn) return <Navigate to={redirectTo} replace />;

  const handleChange = (event) => setValues({ ...values, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!values.email || !values.password) {
      setErrorMessage('Email and password are required');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');
    try {
      await login(values.email, values.password);
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setErrorMessage(error.message);
      setIsSubmitting(false);
    }
  };

  return (
    <main id="main" className="relative isolate grid min-h-screen place-items-center px-5 py-12">
      <div className="w-full max-w-sm">
        <Link to="/" className="text-muted mb-6 inline-flex items-center gap-2 text-sm hover:text-zinc-900 dark:hover:text-white">
          <ArrowLeftIcon className="size-4" /> Back to site
        </Link>

        <form onSubmit={handleSubmit} noValidate className="card space-y-5 p-7 shadow-xl shadow-zinc-900/5">
          <div>
            <h1 className="text-2xl font-bold">Admin Login</h1>
            <p className="text-muted mt-1 text-sm">Manage projects, skills, and incoming messages.</p>
          </div>

          {errorMessage && (
            <p role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/50 dark:text-red-300">
              <AlertCircleIcon className="mt-0.5 size-4 shrink-0" /> {errorMessage}
            </p>
          )}

          <FormField label="Email" name="email" type="email" autoComplete="username" value={values.email} onChange={handleChange} autoFocus />
          <FormField label="Password" name="password" type="password" autoComplete="current-password" value={values.password} onChange={handleChange} />

          <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full !py-3">
            {isSubmitting ? 'Checking...' : 'Log in'}
          </button>
        </form>
      </div>
    </main>
  );
}
