'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Droplet, AlertCircle, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import Footer from '@/components/footer';
import { signIn, getCurrentUser } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showRegisteredMessage, setShowRegisteredMessage] = useState(false);
  const [touched, setTouched] = useState({
    email: false,
    password: false,
  });

  useEffect(() => {
    if (searchParams.get('registered') === 'true') {
      setShowRegisteredMessage(true);
      setTimeout(() => setShowRegisteredMessage(false), 5000);
    }
  }, [searchParams]);

  // Validation functions
  const validateEmail = (mail: string) => {
    if (!mail) return { valid: false, message: 'Email is required' };
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(mail)) return { valid: false, message: 'Please enter a valid email address' };
    return { valid: true, message: '' };
  };

  const validatePassword = (pwd: string) => {
    if (!pwd) return { valid: false, message: 'Password is required' };
    if (pwd.length < 6) return { valid: false, message: 'Password must be at least 6 characters' };
    return { valid: true, message: '' };
  };

  const handleBlur = (field: 'email' | 'password') => {
    setTouched({ ...touched, [field]: true });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Mark all fields as touched
    setTouched({ email: true, password: true });

    // Validate email
    const emailValidation = validateEmail(email);
    if (!emailValidation.valid) {
      setError(emailValidation.message);
      return;
    }

    // Validate password
    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
      setError(passwordValidation.message);
      return;
    }

    setIsLoading(true);

    try {
      // Sign in the user - this now checks both auth and users table
      const { data, error: signInError } = await signIn(
        email.trim().toLowerCase(), 
        password
      );

      if (signInError) {
        // Handle specific error messages
        if (signInError.includes('Invalid login credentials') || 
            signInError.includes('Invalid')) {
          setError('Invalid email or password. Please check your credentials.');
        } else if (signInError.includes('Email not confirmed')) {
          setError('Please verify your email address before logging in.');
        } else if (signInError.includes('not found')) {
          setError('No account found. Please sign up first.');
        } else if (signInError.includes('deactivated')) {
          setError('Your account has been deactivated. Contact support.');
        } else if (signInError.includes('Too many')) {
          setError('Too many login attempts. Please try again later.');
        } else {
          setError(signInError);
        }
        return;
      }

      if (data?.profile) {
        // Route based on role from the users table
        if (data.profile.role === 'Admin') {
          router.push('/admin');
        } else {
          router.push('/user');
        }
        
        router.refresh();
      } else {
        setError('Login failed. Please try again.');
      }
    } catch (err: any) {
      console.error('Login error:', err);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const emailValidation = validateEmail(email);
  const passwordValidation = validatePassword(password);

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="bg-white shadow-sm border-b w-full">
  <div className="px-4">
    <div className="flex justify-start items-center h-16">
      <Link href="/" className="flex items-center space-x-2">
        <Droplet className="h-8 w-8 text-blue-600" />
        <span className="font-bold text-xl text-gray-900">AquaLink</span>
      </Link>
    </div>
  </div>
</nav>


      <main className="flex-grow flex items-center justify-center px-4 py-12 bg-gradient-to-br from-blue-50 to-gray-100">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
            <div className="flex justify-center mb-6">
              <Droplet className="h-16 w-16 text-blue-600" />
            </div>

            <h2 className="text-3xl font-bold text-center text-gray-900 mb-2">
              Welcome Back
            </h2>
            <p className="text-center text-gray-600 mb-8">
              Sign in to your account
            </p>

            {showRegisteredMessage && (
              <Alert className="mb-6 border-green-200 bg-green-50">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  Account created successfully! Please sign in.
                </AlertDescription>
              </Alert>
            )}

            {error && (
              <Alert variant="destructive" className="mb-6">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <Label htmlFor="email" className="text-gray-700">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value.toLowerCase())}
                  onBlur={() => handleBlur('email')}
                  className={`mt-1 ${
                    touched.email && !emailValidation.valid 
                      ? 'border-red-500' 
                      : touched.email && emailValidation.valid 
                      ? 'border-green-500' 
                      : ''
                  }`}
                  disabled={isLoading}
                  autoComplete="email"
                  required
                />
                {touched.email && !emailValidation.valid && (
                  <p className="text-red-500 text-xs mt-1">{emailValidation.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="password" className="text-gray-700">
                  Password
                </Label>
                <div className="relative mt-1">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onBlur={() => handleBlur('password')}
                    className={`pr-10 ${
                      touched.password && !passwordValidation.valid 
                        ? 'border-red-500' 
                        : touched.password && passwordValidation.valid 
                        ? 'border-green-500' 
                        : ''
                    }`}
                    disabled={isLoading}
                    autoComplete="current-password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                    disabled={isLoading}
                    tabIndex={-1}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
                {touched.password && !passwordValidation.valid && (
                  <p className="text-red-500 text-xs mt-1">{passwordValidation.message}</p>
                )}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember"
                    type="checkbox"
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                  />
                  <Label 
                    htmlFor="remember" 
                    className="ml-2 text-sm text-gray-700 cursor-pointer select-none"
                  >
                    Remember me
                  </Label>
                </div>
                <Link
                  href="/forgot-password"
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Forgot password?
                </Link>
              </div>

              <Button
                type="submit"
                className="w-full h-12 text-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Signing In...
                  </span>
                ) : (
                  'Sign In'
                )}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600 text-sm">
                Don't have an account?{' '}
                <Link href="/signup" className="text-blue-600 hover:text-blue-700 font-medium">
                  Sign Up
                </Link>
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-center text-xs text-gray-500">
                For admin access, use your administrator credentials
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}