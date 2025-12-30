import Link from 'next/link';
import { Droplet } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Left Side - Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Droplet className="h-8 w-8 text-blue-600" />
              <span className="font-bold text-xl text-gray-900">AquaLink</span>
            </Link>
          </div>

          {/* Right Side - Links & Buttons */}
          <div className="flex items-center space-x-6">
            <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">
              Home
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-blue-600 transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600 transition-colors">
              Contact
            </Link>

            <Link href="/login">
              <Button className="bg-gray-800 hover:bg-gray-900 text-white text-sm px-5 py-2 rounded-lg">
                Sign In
              </Button>
            </Link>

            <Link href="/signup">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-5 py-2 rounded-lg">
                Sign Up
              </Button>
            </Link>
          </div>

        </div>
      </div>
    </nav>
  );
}