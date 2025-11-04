import { Frown } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4 pt-16">
      <Frown className="h-24 w-24 text-primary mb-6" />
      <h1 className="text-5xl font-bold text-gray-900 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-700 mb-8 text-center">
        Oups ! La page que vous recherchez est introuvable.
      </h2>
      <p className="text-lg text-gray-600 mb-8 text-center">
        Il semblerait que l&apos;objet que vous cherchez se soit égaré.
      </p>
      <Link
        href="/"
        className="px-6 py-3 bg-primary text-white rounded-md hover:bg-secondary transition-colors text-lg font-medium"
      >
        Retour au tableau de bord
      </Link>
    </div>
  );
}
