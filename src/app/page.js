import Navbar from "@/components/Navbar";
import { Button } from "@heroui/react";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="flex min-h-screen items-center justify-center">
        <div className="space-y-4 text-center">
          <h1 className="text-3xl font-bold">
            Social Development Platform
          </h1>

          <p>Build a better community together.</p>

          <Button variant="primary">
            Explore Events
          </Button>
        </div>
      </main>
    </>
  );
}