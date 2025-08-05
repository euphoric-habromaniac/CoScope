import { useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Key, Lock } from "lucide-react";
import { signInWithGoogle, handleRedirect } from "@/lib/auth";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";

export default function Auth() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Handle redirect result
    handleRedirect().then((result: any) => {
      if (result?.user) {
        // User signed in successfully
        setLocation("/age-selection");
      }
    }).catch((error: any) => {
      console.error("Sign-in error:", error);
    });

    // Listen for auth state changes
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setLocation("/age-selection");
      }
    });

    return () => unsubscribe();
  }, [setLocation]);

  const handleSignIn = async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error("Sign-in error:", error);
    }
  };

  const handleSkip = () => {
    setLocation("/age-selection");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-warm-blue via-gentle-mint to-warm-coral flex items-center justify-center py-20 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 right-10 w-28 h-28 bg-white/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 left-10 w-36 h-36 bg-primary-light/20 rounded-full blur-2xl"></div>
      </div>
      
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Card className="shadow-2xl bg-white/95 backdrop-blur-sm border-0">
          <CardContent className="p-10">
            <div className="text-center mb-10">
              <div className="bg-gradient-to-br from-primary-light to-primary-medium p-4 rounded-2xl w-fit mx-auto mb-6">
                <Key className="text-white text-4xl" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-4">Keep Your Journey Safe</h2>
              <p className="text-gray-600 text-lg leading-relaxed">Would you like to sign in to save and track your progress over time? This helps us support your family's ongoing journey.</p>
            </div>
            
            <div className="space-y-6">
              <Button 
                onClick={handleSignIn}
                className="w-full bg-gradient-to-r from-primary-medium to-primary-light hover:from-primary-dark hover:to-primary-medium text-white font-semibold py-6 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <div className="flex items-center justify-center">
                  <svg className="mr-3 h-6 w-6" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span className="text-lg">Sign In with Google</span>
                </div>
              </Button>
              
              <Button 
                variant="outline"
                onClick={handleSkip}
                className="w-full border-2 border-gray-300 text-gray-700 hover:border-primary-medium hover:text-primary-medium hover:bg-primary-medium/5 font-semibold py-6 px-8 rounded-2xl transition-all duration-300 backdrop-blur-sm bg-white/50"
              >
                <span className="text-lg">Continue Without Signing In</span>
              </Button>
            </div>
            
            <div className="mt-8 p-6 bg-gradient-to-r from-warm-blue to-gentle-mint rounded-2xl">
              <div className="flex items-start">
                <Lock className="text-primary-medium h-5 w-5 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    <span className="font-semibold">Your privacy matters.</span> Whether you sign in or continue anonymously, your responses are always protected with enterprise-grade security.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
