# TXIRBIL Planta 4.0

> Plataforma web de gestión de planta para **TXIRBIL Mecanizados S.L.** (empresa ficticia)
> Proyecto de **Digitalización aplicada a los sectores productivos** · 2ª evaluación

| | |
|---|---|
| **Autor/a** | Ibon Burgueno |
| **Web publicada** | [https://digi-txirbil-project-mu.vercel.app](https://digi-txirbil-project-mu.vercel.app) |
| **Usuarios de prueba** | Consulta las cuentas de entrega en el aula virtual. Nunca se deben publicar contraseñas en el repositorio. |

---

## 1. Qué es
**TXIRBIL Planta 4.0** es una plataforma web para digitalizar la gestión de un taller de mecanizado de precisión. Sustituye el papel y las hojas de cálculo dispersas por una herramienta única para consultar órdenes de fabricación, registrar partes e incidencias, controlar la calidad y consultar indicadores de la planta.

Está diseñada para los distintos perfiles de una empresa industrial: dirección y jefatura de producción, operarios, personal de calidad y clientes. La portada explica la propuesta a visitantes públicos; tras iniciar sesión, los usuarios autorizados acceden a las áreas privadas de producción y calidad.

La aplicación ayuda a responder preguntas como qué máquinas producen más paradas, qué turnos tienen más rechazo, qué pedidos se entregan tarde y cómo evoluciona la no calidad. El objetivo es convertir datos diarios de taller en decisiones simples, medibles y accesibles desde un ordenador o una tablet.

## 2. Funcionalidades
_Marca lo que está terminado y añade capturas en `docs/capturas/`._

- [ ] Portada e identidad visual
- [ ] Inicio de sesión y roles (dirección, calidad, operario, cliente)
- [ ] Consulta de órdenes de fabricación
- [ ] Formulario de parte de producción e incidencias
- [ ] Panel de control con KPI (OEE, rechazo, OTD, no calidad)
- [ ] Clasificador de incidencias con IA
- [ ] Asistente «Pregunta a la planta»
- [ ] Aviso legal, privacidad y cookies

## 3. Arquitectura
La siguiente infografía resume la comunicación entre los componentes de TXIRBIL. Aparece únicamente en este README y no forma parte de la interfaz pública.

```mermaid
flowchart LR
    Visitante["Visitante o operario<br/>móvil / tablet / ordenador"]
    Web["Next.js en Vercel<br/>App Router + React"]
    Auth["Supabase Auth<br/>correo y contraseña"]
    Datos[("Supabase PostgreSQL<br/>partes, máquinas, OF y calidad")]
    IA["Servidor Next.js<br/>ruta API protegida"]
    Gemini["Google Gemini<br/>clasificación y asistente"]
    Vercel["Variables de entorno de Vercel"]
    Local[".env.local sin compartir"]

    Visitante -->|"Navega y realiza consultas"| Web
    Web -->|"Inicio de sesión"| Auth
    Auth -->|"Sesión válida"| Web
    Web -->|"Consulta con permisos RLS"| Datos
    Datos -->|"Datos autorizados"| Web
    Web -->|"Solicitud autenticada"| IA
    IA -->|"Datos mínimos necesarios"| Gemini
    Gemini -->|"Respuesta de IA"| IA
    IA -->|"Resultado al navegador"| Web
    Vercel -.->|"Claves secretas solo en servidor"| IA
    Local -.->|"Variables locales"| Web

    style Visitante fill:#E8F5F0,stroke:#167A55,color:#10231C
    style Web fill:#14252F,stroke:#41D6A3,color:#FFFFFF
    style Auth fill:#F5F7FA,stroke:#5C7A8A,color:#14252F
    style Datos fill:#E9F0F4,stroke:#3E6476,color:#14252F
    style IA fill:#FFF2CF,stroke:#D49A19,color:#14252F
    style Gemini fill:#F2EBFF,stroke:#8065B2,color:#14252F
    style Vercel fill:#F5F7FA,stroke:#94A3B8,color:#14252F
    style Local fill:#F5F7FA,stroke:#94A3B8,color:#14252F
```

**Ruta de una petición:**

1. El navegador abre la portada o inicia sesión.
2. Next.js gestiona las páginas públicas y privadas.
3. Supabase Auth identifica al usuario.
4. PostgreSQL aplica RLS para mostrar solo los datos permitidos.
5. Solo las rutas de servidor se comunican con Gemini.
6. Las claves secretas se guardan en Vercel o en `.env.local`; nunca llevan el prefijo `NEXT_PUBLIC_`.

## 4. Datos y analítica
_Tablas usadas, KPI calculados y las 3 conclusiones de negocio más importantes que has descubierto._

## 5. Seguridad
_Roles, políticas RLS, gestión de secretos y resumen de la auditoría (enlace a `docs/checklist-seguridad.md`)._

## 6. Inteligencia artificial
_Qué hace la IA, qué modelo se usa, qué datos se le envían y cuáles no, el system prompt, la precisión medida y la clasificación de riesgo según el AI Act._

## 7. Proceso
- Diario de prompts: [`docs/diario-de-prompts.md`](docs/diario-de-prompts.md)
- Fichas de sprint: [`docs/sprints/`](docs/sprints/)

## 8. Tecnologías
Next.js · TypeScript · Tailwind CSS · shadcn/ui · Supabase · Vercel · Recharts · Vercel AI SDK · Google Gemini · GitHub Copilot

---
<sub>Plantilla basada en el *Next.js + Supabase Starter* (MIT). Para la puesta en marcha, consulta [`docs/00-guia-de-arranque.md`](docs/00-guia-de-arranque.md).</sub>
