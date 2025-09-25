"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function useAuth() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");

    // لو مفيش توكن، رجّعه على صفحة تسجيل الدخول
    if (!token) {
      router.push("/signin");
    }
  }, [router]);
}
