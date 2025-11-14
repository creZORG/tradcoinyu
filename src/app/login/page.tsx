'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Rocket } from 'lucide-react';
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  // In a real app, this would use Firebase Auth.
  const handleLogin = () => {
    // For now, we just navigate to the dashboard.
    router.push('/dashboard');
  };

  return (
    <div className="flex min-h-[calc(100vh-theme(spacing.14))] flex-col items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="mb-4 flex justify-center">
            <Rocket className="h-12 w-12 text-primary" />
          </div>
          <CardTitle>Welcome to TradCoin</CardTitle>
          <CardDescription>Sign in to access the Testnet and earn points.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full" onClick={handleLogin}>
            Sign In with Google
          </Button>
          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or continue with
              </span>
            </div>
          </div>
           <Button variant="secondary" className="w-full" onClick={handleLogin}>
            Sign In with Twitter (X)
          </Button>
        </CardContent>
        <CardFooter className="flex-col items-start text-xs">
           <p className="text-muted-foreground">
            By signing in, you agree to our Terms of Service and Privacy Policy.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
