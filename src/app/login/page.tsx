import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Rocket } from "lucide-react";
import Link from "next/link";

function GoogleIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M21.35 11.1h-9.1v2.73h5.23c-.22 1.45-1.3 3.44-5.23 3.44-3.14 0-5.7-2.6-5.7-5.7s2.56-5.7 5.7-5.7c1.73 0 3.03.73 3.73 1.4l2.33-2.33C15.4 3.34 13.03 2 10.25 2 5.75 2 2 5.74 2 10.24s3.75 8.24 8.25 8.24c4.8 0 8.04-3.34 8.04-8.34 0-.55-.05-1.08-.14-1.6z"
      />
    </svg>
  );
}

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-15rem)] py-12">
      <Card className="w-full max-w-md mx-auto">
        <CardHeader className="text-center space-y-2">
          <Rocket className="mx-auto h-8 w-8 text-primary" />
          <CardTitle className="text-2xl">Access the Ecosystem</CardTitle>
          <CardDescription>
            Sign in to track your points, complete tasks, and climb the leaderboard.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button variant="outline" className="w-full h-12 text-base">
            <GoogleIcon />
            Sign in with Google
          </Button>
          <p className="px-8 text-center text-sm text-muted-foreground">
            By signing in, you agree to our{" "}
            <Link
              href="/terms"
              className="underline underline-offset-4 hover:text-primary"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="underline underline-offset-4 hover:text-primary"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
