# Diario de prompts

> Una entrada por sesión de clase (o por tarea importante). Este diario **cuenta para la nota** (bloque «Proceso»): demuestra que diriges a la IA y no al revés.
> Copia la plantilla, rellénala y deja la más reciente arriba.

---

## Plantilla

### Sesión N · dd/mm/aaaa · Sprint X
**Objetivo de la sesión:** _qué querías conseguir_

**Prompts principales** (copia literal de los 2–3 más importantes):
```
...
```

**Resultado:** ✅ Funciona / ⚠️ Funciona a medias / ❌ No funciona
_Qué hizo la IA, en tus palabras._

**Problemas y cómo los resolví:**
_Error → qué le dije a la IA → solución. Si la IA se equivocó o inventó algo, apúntalo._

**Lo que he aprendido:** _un concepto nuevo explicado en 1–2 frases (p. ej. qué es una variable de entorno)._

**Commits:** `feat: ...`, `fix: ...`

---

<!-- Tus entradas empiezan aquí -->

### Sesión 11 · 11/12/2026 · Cierre
**Objetivo de la sesión:** Completar el entregable del README con una descripción útil, una URL pública comprobada y una infografía de arquitectura; dejar constancia del trabajo en el diario.

**Prompts principales** (copiados y resumidos):
```
Hazme una web bonita y una portada profesional para TXIRBIL.
Pulir la portada, los formularios, las páginas de error y el uso en tablet.
Hazme este apartado: URL pública navegable, todo en español, README apartado 1 y 3, al menos 6 commits y diario actualizado.
Necesito una infografía sobre mi web que solo aparezca en el README.
```

**Resultado:** ✅ Funciona
Se rellenaron el apartado 1 y el apartado 3 del README. La URL pública de Vercel respondió 200 en portada y inicio de sesión. La infografía Mermaid explica navegador, Next.js, Supabase, IA y variables secretas sin mostrar claves.

**Problemas y cómo los resolví:**
Al principio no había una URL pública escrita en el README. Consulté los metadatos del repositorio en GitHub y encontré la dirección `digi-txirbil-project-mu.vercel.app`; comprobé con `curl` que la portada y el login respondían.

El proyecto tenía cambios locales que no quería mezclar con el entregable. Preparé únicamente el README y el diario, sin tocar claves, archivos generados ni cambios ajenos.

**Lo que he aprendido:** La arquitectura separa responsabilidades. Next.js sirve la interfaz y las rutas de servidor; Supabase gestiona usuarios y datos con RLS; Gemini solo recibe peticiones desde el servidor. Las variables secretas deben mantenerse fuera del navegador y no deben aparecer en Git.

**Commits:** `docs: completa descripción y arquitectura del proyecto`, `docs: registra el pulido final en el diario`
