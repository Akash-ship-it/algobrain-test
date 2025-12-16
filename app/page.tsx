'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/Contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Zap, Lock } from 'lucide-react';

export default function LandingPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/home');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-indigo-600">AuthApp</div>
        <Button onClick={() => router.push('/auth')} variant="default">
          Get Started
        </Button>
      </nav>

      <main className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Secure Authentication Made Simple
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Build your next project with our robust authentication system
          </p>
          <Button onClick={() => router.push('/auth')} size="lg" className="mr-4">
            Sign Up Free
          </Button>
          <Button onClick={() => router.push('/auth')} size="lg" variant="outline">
            Sign In
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <Card>
            <CardHeader>
              <Shield className="w-12 h-12 text-indigo-600 mb-4" />
              <CardTitle>Secure by Default</CardTitle>
              <CardDescription>
                Industry-standard encryption and security practices
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Your data is protected with bcrypt hashing and JWT tokens
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Zap className="w-12 h-12 text-indigo-600 mb-4" />
              <CardTitle>Fast & Reliable</CardTitle>
              <CardDescription>
                Built with Next.js 15 and MongoDB for optimal performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Lightning-fast authentication and session management
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Lock className="w-12 h-12 text-indigo-600 mb-4" />
              <CardTitle>Premium Features</CardTitle>
              <CardDescription>
                Upgrade to premium for advanced features
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Access exclusive features with our premium membership
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
