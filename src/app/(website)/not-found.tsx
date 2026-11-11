import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-teal-950 text-white px-4 text-center">
      <div className="max-w-lg">
        <span className="text-[8rem] font-black leading-none text-teal-600/20 select-none">404</span>
        <h1 className="text-3xl font-bold text-white mt-2 mb-4">Page not found</h1>
        <p className="text-white/60 mb-8 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved. Try the homepage or use the navigation above.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button asChild variant="default" size="lg">
            <Link href="/"><ArrowLeft className="h-4 w-4" /> Back to Homepage</Link>
          </Button>
          <Button asChild variant="outline-white" size="lg">
            <Link href="/contact"><Search className="h-4 w-4" /> Contact Us</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
