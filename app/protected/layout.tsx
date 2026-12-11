import { Footer } from "@/components/footer";
import { ProtectedNavigation } from "@/components/protected-navigation";

// Todo lo que esté dentro de /protected exige haber iniciado sesión
// (lo controla proxy.ts + lib/supabase/proxy.ts).
export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col md:pl-72">
      <ProtectedNavigation />
      <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:px-6 sm:py-8 lg:px-8">
        {children}
      </main>
      <Footer />
    </div>
  );
}
