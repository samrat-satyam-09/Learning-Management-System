"use client";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface ProtectedProps {
  children: React.ReactNode;
}

export default function Protected({ children }: ProtectedProps) {
  const router = useRouter();

  // we assume `auth` slice contains: { user, loading }
  const { user, loading } = useSelector((state: any) => state.auth);

  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // wait until redux finishes hydration
    if (!loading) {
      if (!user) {
        router.replace("/"); // redirect only AFTER checking
      }
      setChecking(false);
    }
  }, [user, loading, router]);

  // While checking auth, don't render or redirect
  if (loading || checking) {
    return null; // you can add a loader here
  }

  // User is authenticated
  return <>{children}</>;
}