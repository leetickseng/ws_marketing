import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h1 className="text-4xl font-bold text-whatsapp-dark mb-4">WA Master</h1>
      <p className="text-xl text-gray-600 mb-8 text-center max-w-md">
        The complete WhatsApp Marketing Automation Platform for your business.
      </p>
      <div className="flex gap-4">
        <Link href="/login">
          <Button size="lg">Get Started</Button>
        </Link>
        <Link href="/dashboard">
          <Button variant="outline" size="lg">Dashboard</Button>
        </Link>
      </div>
    </div>
  );
}
