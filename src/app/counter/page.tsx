"use client";
import { useState } from "react";
import { Button } from "@/src/components/ui/Button";

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between bg-white px-16 py-32 sm:items-start dark:bg-black">
        <Button
          onClick={() => setCount((current) => current + 1)}
        >{`Click to increment: ${count}`}</Button>
      </main>
    </div>
  );
}
