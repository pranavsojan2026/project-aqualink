import Link from 'next/link';
import { Droplet, Shield, Waves, Bell, BarChart3, ArrowRight } from 'lucide-react';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section with Water Background */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div 
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: "url('/images/home.png')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundAttachment: 'fixed',
            }}
          >
            {/* Overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-blue-900/50 via-blue-800/40 to-blue-900/60"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center">
              <div className="flex justify-center mb-8">
                <Droplet className="h-24 w-24 text-white drop-shadow-2xl animate-pulse" />
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-white mb-8 drop-shadow-2xl leading-tight">
                AquaLink: Intelligent Household Water Consumption,<br />Quality & Leak Detection Platform
              </h1>

              <p className="text-lg md:text-2xl text-white/95 max-w-4xl mx-auto mb-12 leading-relaxed drop-shadow-lg">
                Monitor and manage your water resources with real-time tracking of water usage,
                quality analysis, and intelligent leakage detection. Make informed decisions
                to conserve water and reduce costs.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
                <Link href="/signup">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-6 rounded-xl shadow-2xl transition-all hover:scale-105">
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button variant="outline" className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border-white/30 text-lg px-8 py-6 rounded-xl shadow-xl transition-all hover:scale-105">
                    Sign In
                  </Button>
                </Link>
              </div>

              {/* Feature Cards with Glass Effect */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                <div className="p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 hover:bg-white/20 transition-all hover:scale-105">
                  <div className="flex justify-center mb-4">
                    <BarChart3 className="h-14 w-14 text-white drop-shadow-lg" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-3">
                    Usage Monitoring
                  </h3>
                  <p className="text-white/90 text-lg">
                    Track water consumption in real-time with detailed analytics and insights.
                  </p>
                </div>

                <div className="p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 hover:bg-white/20 transition-all hover:scale-105">
                  <div className="flex justify-center mb-4">
                    <Waves className="h-14 w-14 text-white drop-shadow-lg" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-3">
                    Quality Analysis
                  </h3>
                  <p className="text-white/90 text-lg">
                    Monitor water quality parameters to ensure safe and clean water supply.
                  </p>
                </div>

                <div className="p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 hover:bg-white/20 transition-all hover:scale-105">
                  <div className="flex justify-center mb-4">
                    <Bell className="h-14 w-14 text-white drop-shadow-lg" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-3">
                    Leakage Detection
                  </h3>
                  <p className="text-white/90 text-lg">
                    Detect and prevent water leaks with intelligent monitoring systems.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Animated Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
            <Waves className="h-10 w-10 text-white/80" />
          </div>
        </section>

        {/* Additional Info Section with White Background */}
        <section className="py-20 bg-gradient-to-b from-white to-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Why Choose AquaLink?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Powerful features designed to help you save water, reduce costs, and protect the environment
              </p>
            </div>

          
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}