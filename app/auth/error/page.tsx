import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Suspense } from "react";

async function ErrorContent({
  searchParams,
}: {
  searchParams: Promise<{ error: string }>;
}) {
  const params = await searchParams;

  return (
    <>
      {params?.error ? (
        <p className="text-sm text-muted-foreground">
          No se pudo confirmar el correo. Comprueba que el enlace no haya
          caducado y vuelve a intentarlo.
        </p>
      ) : (
        <p className="text-sm text-muted-foreground">
          Se ha producido un error. Inténtalo de nuevo más tarde.
        </p>
      )}
    </>
  );
}

export default function Page({
  searchParams,
}: {
  searchParams: Promise<{ error: string }>;
}) {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">
                No se pudo completar la solicitud
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Suspense>
                <ErrorContent searchParams={searchParams} />
              </Suspense>
              <Link
                href="/auth/login"
                className="mt-4 inline-block text-sm underline underline-offset-4"
              >
                Volver a iniciar sesión
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
