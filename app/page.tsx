import { Footer } from "@/components/footer";
import { SiteHeader } from "@/components/site-header";
import {
  ArrowDown,
  ArrowUpRight,
  BarChart3,
  Boxes,
  Factory,
  Gauge,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const sectores = [
  {
    nombre: "Eólico",
    descripcion: "Piezas mecanizadas para equipos de generación eólica.",
  },
  {
    nombre: "Ferroviario",
    descripcion: "Componentes de precisión para aplicaciones ferroviarias.",
  },
  {
    nombre: "Aeronáutico",
    descripcion: "Fabricación a plano para un sector de tolerancias exigentes.",
  },
  {
    nombre: "Hidráulico",
    descripcion: "Mecanizado de componentes para sistemas hidráulicos.",
  },
  {
    nombre: "Sanitario",
    descripcion: "Piezas de precisión para equipos y aplicaciones sanitarias.",
  },
];

const maquinas = [
  { codigo: "TC-01", nombre: "Torno CNC · 2 ejes", anio: 2012, turnos: 2 },
  {
    codigo: "TC-02",
    nombre: "Torno CNC · herramienta motorizada",
    anio: 2019,
    turnos: 3,
  },
  {
    codigo: "TC-03",
    nombre: "Torno CNC · cabezal móvil",
    anio: 2021,
    turnos: 3,
  },
  {
    codigo: "CM-01",
    nombre: "Centro de mecanizado · 3 ejes",
    anio: 2015,
    turnos: 2,
  },
  {
    codigo: "CM-02",
    nombre: "Centro de mecanizado · 3 ejes",
    anio: 2020,
    turnos: 3,
  },
  {
    codigo: "CM-03",
    nombre: "Centro de mecanizado · 5 ejes",
    anio: 2009,
    turnos: 3,
  },
  {
    codigo: "RE-01",
    nombre: "Rectificadora cilíndrica CNC",
    anio: 2014,
    turnos: 2,
  },
  { codigo: "FC-01", nombre: "Fresadora convencional", anio: 1998, turnos: 1 },
];

const pilares = [
  {
    icono: BarChart3,
    titulo: "Producción con contexto",
    texto: "Partes de turno y órdenes de fabricación, conectados.",
  },
  {
    icono: Gauge,
    titulo: "Calidad que se entiende",
    texto: "Seguimiento de piezas buenas, rechazos e inspecciones.",
  },
  {
    icono: Wrench,
    titulo: "Máquinas bajo control",
    texto: "Incidencias y mantenimiento para aprender de cada parada.",
  },
];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <SiteHeader />

      <div className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 lg:px-8">
        <section className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-700/15 bg-emerald-700/[0.06] px-3.5 py-2 text-sm font-medium text-emerald-800 dark:border-emerald-300/20 dark:bg-emerald-300/10 dark:text-emerald-200">
              <Factory className="size-4" aria-hidden="true" />
              Mecanizado de precisión · Bizkaia
            </div>
            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
              La experiencia de taller,{" "}
              <span className="text-emerald-700 dark:text-emerald-400">
                conectada.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground sm:text-xl">
              TXIRBIL Planta 4.0 transforma los datos de producción, calidad y
              mantenimiento en información clara para tomar mejores decisiones.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/auth/login"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-primary px-5 py-3 font-semibold text-white shadow-lg shadow-slate-950/10 transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 dark:text-slate-950"
              >
                Acceso a planta
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href="#planta"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-3 font-medium transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
              >
                Conocer la planta
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-5 text-sm text-muted-foreground">
              Una empresa familiar. Un equipo experto. Una forma más conectada
              de trabajar.
            </p>
          </div>

          <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#101b25] p-6 text-white shadow-2xl shadow-slate-950/15 sm:p-9">
            <div
              className="pointer-events-none absolute -right-20 -top-24 -z-10 size-72 rounded-full bg-emerald-400/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
              aria-hidden="true"
            />
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-emerald-300">
                  TXIRBIL · PLANTA 4.0
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Una planta, mejor conectada.
                </h2>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-3 text-emerald-300">
                <Boxes className="size-6" aria-hidden="true" />
              </div>
            </div>

            <div className="my-6 overflow-hidden rounded-xl border border-white/10 bg-slate-950/30 p-2 sm:p-3">
              <Image
                src="/centro-mecanizado.svg"
                alt=""
                aria-hidden="true"
                width={840}
                height={300}
                className="block h-auto w-full"
              />
            </div>

            <div className="mt-8 space-y-3">
              {[
                {
                  icono: BarChart3,
                  nombre: "Producción",
                  detalle: "Partes · órdenes · turnos",
                },
                {
                  icono: ShieldCheck,
                  nombre: "Calidad",
                  detalle: "Inspecciones · conformidad",
                },
                {
                  icono: Wrench,
                  nombre: "Mantenimiento",
                  detalle: "Incidencias · máquinas",
                },
              ].map(({ icono: Icono, nombre, detalle }) => (
                <div
                  key={nombre}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4"
                >
                  <div className="rounded-xl bg-emerald-300/10 p-2.5 text-emerald-300">
                    <Icono className="size-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-medium">{nombre}</p>
                    <p className="mt-0.5 text-sm text-slate-300">{detalle}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 text-sm text-slate-300">
              <span>Decisiones basadas en datos</span>
              <span className="font-medium text-emerald-300">Desde 1994</span>
            </div>
          </div>
        </section>

        <section
          aria-label="Cifras destacadas"
          className="grid gap-3 border-y border-border py-6 sm:grid-cols-3 sm:gap-6 sm:py-8"
        >
          <article className="rounded-2xl bg-card px-5 py-4 sm:px-6">
            <p className="text-3xl font-semibold tracking-tight text-brand-primary sm:text-4xl">
              30+
            </p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              años de experiencia desde 1994
            </p>
          </article>
          <article className="rounded-2xl bg-card px-5 py-4 sm:px-6">
            <p className="text-3xl font-semibold tracking-tight text-brand-primary sm:text-4xl">
              8
            </p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              máquinas en el parque de TXIRBIL
            </p>
          </article>
          <article className="rounded-2xl bg-card px-5 py-4 sm:px-6">
            <p className="text-3xl font-semibold tracking-tight text-brand-primary sm:text-4xl">
              0,005 mm
            </p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              tolerancia mínima registrada en las piezas de ejemplo
            </p>
          </article>
        </section>

        <section
          id="planta"
          className="scroll-mt-8 border-t border-border py-16 sm:py-20"
        >
          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-primary">
                Quiénes somos
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Oficio de siempre. Mirada de futuro.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-7 text-muted-foreground sm:text-lg">
              <p>
                TXIRBIL Mecanizados es un taller familiar de mecanizado de
                precisión por subcontratación, fundado en 1994 en la margen
                izquierda de Bizkaia.
              </p>
              <p>
                Nuestro equipo fabrica piezas a plano para sectores exigentes.
                La plataforma nace para dejar atrás el papel y el Excel
                disperso, y acercar la información útil a las personas que la
                necesitan.
              </p>
            </div>
          </div>
        </section>

        <section
          id="sectores"
          className="scroll-mt-8 border-t border-border py-16 sm:py-20"
        >
          <div className="mb-9 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-primary">
              Sectores a los que servimos
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Precisión para industrias exigentes.
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sectores.map((sector) => (
              <article
                key={sector.nombre}
                className="rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-950/5"
              >
                <Factory
                  className="mb-4 size-5 text-brand-primary"
                  aria-hidden="true"
                />
                <h3 className="font-semibold">{sector.nombre}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {sector.descripcion}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-border py-16 sm:py-20">
          <div className="mb-9 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-primary">
              Una plataforma para el taller
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Del dato diario a una visión más clara.
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              La información de cada turno ayuda a entender qué ocurre en
              producción y dónde merece la pena poner atención.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {pilares.map(({ icono: Icono, titulo, texto }, indice) => (
              <article
                key={titulo}
                className="rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-950/5"
              >
                <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                  <Icono className="size-5" aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  0{indice + 1} · TXIRBIL 4.0
                </p>
                <h3 className="mt-2 text-lg font-semibold">{titulo}</h3>
                <p className="mt-2 leading-6 text-muted-foreground">{texto}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="maquinas"
          className="scroll-mt-8 border-t border-border py-16 sm:py-20"
        >
          <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-primary">
                Parque de máquinas
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Ocho máquinas. Un equipo de precisión.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted-foreground">
              Nuestro parque combina tornos CNC, centros de mecanizado,
              rectificado y fresado.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {maquinas.map((maquina) => (
              <article
                key={maquina.codigo}
                className="rounded-2xl border border-border bg-card p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-semibold text-brand-primary">
                    {maquina.codigo}
                  </span>
                  <Factory
                    className="size-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-4 min-h-12 font-medium leading-6">
                  {maquina.nombre}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground">
                  Año {maquina.anio}{" "}
                  <span aria-hidden="true">·</span> {maquina.turnos}{" "}
                  {maquina.turnos === 1 ? "turno" : "turnos"}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-4 rounded-2xl border border-border bg-secondary/60 p-5 sm:flex sm:items-center sm:gap-5">
            <ShieldCheck
              className="mb-3 size-6 shrink-0 text-brand-primary sm:mb-0"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-semibold">Inspección y control dimensional</h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Seguimiento de cotas, tolerancias e inspecciones de calidad.
              </p>
            </div>
          </div>
        </section>

        <section
          id="contacto"
          className="mb-12 grid gap-7 rounded-[2rem] border border-border bg-card p-6 shadow-sm sm:mb-16 sm:grid-cols-[1fr_auto] sm:items-center sm:p-10"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-primary">
              Contacto
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              ¿Tienes dudas sobre TXIRBIL Planta 4.0?
            </h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              TXIRBIL es una empresa ficticia creada con fines educativos. Para
              consultas sobre el proyecto, dirígete al equipo docente
              responsable.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:items-end">
            <p className="font-semibold">TXIRBIL Mecanizados S.L.</p>
            <p className="text-sm text-muted-foreground">
              Margen izquierda de Bizkaia · Fundada en 1994
            </p>
            <Link
              href="/auth/login"
              className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-primary px-5 py-3 font-semibold text-white transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 dark:text-slate-950"
            >
              Acceso a planta
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
