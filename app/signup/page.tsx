'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Droplet, AlertCircle, CheckCircle2, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import Footer from '@/components/footer';
import { signUp } from '@/lib/auth';

export default function SignUpPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [touched, setTouched] = useState({
    fullName: false,
    email: false,
    phone: false,
    password: false,
    confirmPassword: false,
  });

  // Password strength checker
  const checkPasswordStrength = (pwd: string) => {
    const checks = {
      length: pwd.length >= 8,
      uppercase: /[A-Z]/.test(pwd),
      lowercase: /[a-z]/.test(pwd),
      number: /[0-9]/.test(pwd),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(pwd),
    };
    return checks;
  };

  const passwordStrength = checkPasswordStrength(password);
  const passwordScore = Object.values(passwordStrength).filter(Boolean).length;

  // Validation functions
  const validateFullName = (name: string) => {
    if (!name) return { valid: false, message: 'Full name is required' };
    if (name.trim().length < 3) return { valid: false, message: 'Name must be at least 3 characters' };
    if (!/^[a-zA-Z\s]+$/.test(name)) return { valid: false, message: 'Name can only contain letters and spaces' };
    return { valid: true, message: '' };
  };

  const validateEmail = (mail: string) => {
    if (!mail) return { valid: false, message: 'Email is required' };
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(mail)) return { valid: false, message: 'Please enter a valid email address' };
    return { valid: true, message: '' };
  };

  const validatePhone = (phoneNum: string) => {
    if (!phoneNum) return { valid: false, message: 'Phone number is required' };
    const cleanPhone = phoneNum.replace(/[\s-]/g, '');
    if (!/^\d+$/.test(cleanPhone)) return { valid: false, message: 'Phone number can only contain digits' };
    if (cleanPhone.length < 10) return { valid: false, message: 'Phone number must be at least 10 digits' };
    if (cleanPhone.length > 15) return { valid: false, message: 'Phone number cannot exceed 15 digits' };
    return { valid: true, message: '' };
  };

  const validatePassword = (pwd: string) => {
    if (!pwd) return { valid: false, message: 'Password is required' };
    if (pwd.length < 8) return { valid: false, message: 'Password must be at least 8 characters' };
    if (passwordScore < 4) return { valid: false, message: 'Password is too weak' };
    return { valid: true, message: '' };
  };

  const validateConfirmPassword = (confirmPwd: string) => {
    if (!confirmPwd) return { valid: false, message: 'Please confirm your password' };
    if (confirmPwd !== password) return { valid: false, message: 'Passwords do not match' };
    return { valid: true, message: '' };
  };

  const validateForm = () => {
    const nameCheck = validateFullName(fullName);
    const emailCheck = validateEmail(email);
    const phoneCheck = validatePhone(phone);
    const passwordCheck = validatePassword(password);
    const confirmPasswordCheck = validateConfirmPassword(confirmPassword);

    if (!nameCheck.valid) {
      setError(nameCheck.message);
      return false;
    }
    if (!emailCheck.valid) {
      setError(emailCheck.message);
      return false;
    }
    if (!phoneCheck.valid) {
      setError(phoneCheck.message);
      return false;
    }
    if (!passwordCheck.valid) {
      setError(passwordCheck.message);
      return false;
    }
    if (!confirmPasswordCheck.valid) {
      setError(confirmPasswordCheck.message);
      return false;
    }

    return true;
  };

  const handleBlur = (field: keyof typeof touched) => {
    setTouched({ ...touched, [field]: true });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    // Mark all fields as touched
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      password: true,
      confirmPassword: true,
    });

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const { data, error: signUpError } = await signUp({
        email,
        password,
        fullName: fullName.trim(),
        phone: phone.replace(/[\s-]/g, ''),
        role: 'user',
      });

      if (signUpError) {
        if (signUpError.includes('already registered')) {
          setError('This email is already registered. Please login instead.');
        } else {
          setError(signUpError);
        }
        return;
      }

      if (data) {
        setSuccess(true);
        setTimeout(() => {
          router.push('/login?registered=true');
        }, 2000);
      }
    } catch (err: any) {
      console.error('Signup error:', err);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Get validation status for each field
  const nameValidation = validateFullName(fullName);
  const emailValidation = validateEmail(email);
  const phoneValidation = validatePhone(phone);
  const passwordValidation = validatePassword(password);
  const confirmPasswordValidation = validateConfirmPassword(confirmPassword);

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
              Create Account
            </h2>
            <p className="text-center text-gray-600 mb-8">
              Sign up to get started with water management
            </p>

            {error && (
              <Alert variant="destructive" className="mb-6">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {success && (
              <Alert className="mb-6 border-green-200 bg-green-50">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  Account created successfully! Redirecting to login...
                </AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <Label htmlFor="fullName" className="text-gray-700">
                  Full Name
                </Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value.replace(/[^a-zA-Z\s]/g, ''))}
                  onBlur={() => handleBlur('fullName')}
                  className={`mt-1 ${touched.fullName && !nameValidation.valid ? 'border-red-500' : touched.fullName && nameValidation.valid ? 'border-green-500' : ''}`}
                  disabled={isLoading}
                  required
                />
                {touched.fullName && !nameValidation.valid && (
                  <p className="text-red-500 text-xs mt-1">{nameValidation.message}</p>
                )}
              </div>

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
                  className={`mt-1 ${touched.email && !emailValidation.valid ? 'border-red-500' : touched.email && emailValidation.valid ? 'border-green-500' : ''}`}
                  disabled={isLoading}
                  required
                />
                {touched.email && !emailValidation.valid && (
                  <p className="text-red-500 text-xs mt-1">{emailValidation.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="phone" className="text-gray-700">
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/[^\d\s-]/g, ''))}
                  onBlur={() => handleBlur('phone')}
                  className={`mt-1 ${touched.phone && !phoneValidation.valid ? 'border-red-500' : touched.phone && phoneValidation.valid ? 'border-green-500' : ''}`}
                  disabled={isLoading}
                  required
                />
                {touched.phone && !phoneValidation.valid && (
                  <p className="text-red-500 text-xs mt-1">{phoneValidation.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="password" className="text-gray-700">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Create a strong password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => handleBlur('password')}
                  className={`mt-1 ${touched.password && !passwordValidation.valid ? 'border-red-500' : touched.password && passwordValidation.valid ? 'border-green-500' : ''}`}
                  disabled={isLoading}
                  required
                />
                {password && (
                  <div className="mt-2 space-y-1">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="text-gray-600">Password strength:</span>
                      <span className={`font-medium ${passwordScore <= 2 ? 'text-red-500' : passwordScore === 3 ? 'text-yellow-500' : passwordScore === 4 ? 'text-blue-500' : 'text-green-500'}`}>
                        {passwordScore <= 2 ? 'Weak' : passwordScore === 3 ? 'Fair' : passwordScore === 4 ? 'Good' : 'Strong'}
                      </span>
                    </div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          className={`h-1 flex-1 rounded ${i <= passwordScore ? (passwordScore <= 2 ? 'bg-red-500' : passwordScore === 3 ? 'bg-yellow-500' : passwordScore === 4 ? 'bg-blue-500' : 'bg-green-500') : 'bg-gray-200'}`}
                        />
                      ))}
                    </div>
                    <div className="space-y-1 text-xs mt-2">
                      <div className={`flex items-center gap-1 ${passwordStrength.length ? 'text-green-600' : 'text-gray-500'}`}>
                        {passwordStrength.length ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                        <span>At least 8 characters</span>
                      </div>
                      <div className={`flex items-center gap-1 ${passwordStrength.uppercase ? 'text-green-600' : 'text-gray-500'}`}>
                        {passwordStrength.uppercase ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                        <span>One uppercase letter</span>
                      </div>
                      <div className={`flex items-center gap-1 ${passwordStrength.lowercase ? 'text-green-600' : 'text-gray-500'}`}>
                        {passwordStrength.lowercase ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                        <span>One lowercase letter</span>
                      </div>
                      <div className={`flex items-center gap-1 ${passwordStrength.number ? 'text-green-600' : 'text-gray-500'}`}>
                        {passwordStrength.number ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                        <span>One number</span>
                      </div>
                      <div className={`flex items-center gap-1 ${passwordStrength.special ? 'text-green-600' : 'text-gray-500'}`}>
                        {passwordStrength.special ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                        <span>One special character</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <Label htmlFor="confirmPassword" className="text-gray-700">
                  Confirm Password
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  onBlur={() => handleBlur('confirmPassword')}
                  className={`mt-1 ${touched.confirmPassword && !confirmPasswordValidation.valid ? 'border-red-500' : touched.confirmPassword && confirmPasswordValidation.valid ? 'border-green-500' : ''}`}
                  disabled={isLoading}
                  required
                />
                {touched.confirmPassword && confirmPassword && (
                  <p className={`text-xs mt-1 ${confirmPasswordValidation.valid ? 'text-green-600' : 'text-red-500'}`}>
                    {confirmPasswordValidation.valid ? 'Passwords match' : confirmPasswordValidation.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full h-12 text-lg bg-blue-600 hover:bg-blue-700"
                disabled={isLoading || success}
              >
                {isLoading ? 'Creating Account...' : success ? 'Success!' : 'Create Account'}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600 text-sm">
                Already have an account?{' '}
                <Link href="/login" className="text-blue-600 hover:text-blue-700 font-medium">
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}