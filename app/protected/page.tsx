import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function ProtectedPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Panel de control</h1>
      <p className="mt-2 text-muted-foreground">
        Resumen general de la producción, la calidad y el estado de la planta.
      </p>
      <p className="mt-6 rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
        El panel está en construcción. Sesión iniciada como{" "}
        <strong className="text-foreground">
          {String(data.claims.email ?? "")}
        </strong>
        .
      </p>
    </div>
  );
}
