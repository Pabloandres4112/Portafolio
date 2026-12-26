# Plan de mejora del portafolio de Pablo Andrés Perdomo

Documento para Claude Code. Ábrelo en la carpeta del proyecto `Portafolio`.

## Instrucciones para Claude Code

1. Lee este plan y revisa el código. **No cambies nada todavía.**
2. Haz primero la fase 0 y dime qué encontraste.
3. Dime qué partes del plan se pueden hacer, cuáles no y por qué.
4. Espera mi aprobación. Después trabaja una fase a la vez, en una rama nueva (`rediseno-portafolio`), con commits pequeños.
5. No inventes datos: ni clientes, ni cifras, ni años de experiencia, ni tecnologías. Si falta algo, pregúntame.
6. No despliegues a Firebase ni hagas push a `main` sin preguntarme.

## Objetivo

Que un reclutador entienda en 10 segundos quién soy, vea dos productos reales funcionando y pueda contactarme. El segundo objetivo es que un negocio interesado llegue a Vitrina Digital o CajaSimple.

## Estado actual

Revisado el 26 de diciembre de 2026 en la rama `main` del repositorio público y en https://portafolio-2f9b8.web.app.

Stack: React 19, TypeScript, Vite 6, Tailwind 4, Framer Motion, Firebase Hosting, pnpm.

| Problema | Dónde |
|---|---|
| El sitio publicado y `main` no coinciden: el sitio muestra PollosApp, Audivox, TurnoYa y Create React Pro; `main` tiene proyectos de plantilla (E-Commerce, Task Management y Weather Dashboard repetido) | `src/components/componetesPortafoleo/Projects.tsx` |
| Los botones "Demo" apuntan a `#` | `Projects.tsx` |
| LinkedIn apunta a `linkedin.com/in/alex` | `Contact.tsx`, líneas 70 y 73 |
| GitHub, Twitter y LinkedIn llevan a la página principal de cada sitio | `Contact.tsx`, líneas 88 a 90 |
| "Descargar CV" no descarga un PDF: `public/cv/` no existe y el servidor devuelve la página principal | `Hero.tsx`, `public/` |
| Dice "cerca de medio año de experiencia" y que estoy aplicando a la universidad; ambas cosas están desactualizadas | `src/translations/translations.ts` |
| Niveles con estrellas, difíciles de defender en una entrevista | `SkillsSectionNew.tsx` |
| Emoji en lugar de foto y diseño morado con degradados, parecido a una plantilla | `Hero.tsx` |
| Código que parece no usarse: `Avatar3D.tsx` (1.112 líneas), `SkillsSection.tsx` (1.010 líneas) | `src/components/` |
| Archivos compilados antiguos guardados en el repositorio | `public/assets/`, `public/index.html` |
| `lang="en"` en una página en español, sin descripción ni imagen para compartir | `index.html` |
| README de la plantilla de Vite | `README.md` |

## Fase 0. Encontrar el código correcto

- [ ] Comparar la carpeta local con `main`: `git status`, `git stash list`, `git log --all --oneline`.
- [ ] Buscar "TurnoYa" y "PollosApp" en el código local.
- [ ] Si la versión publicada está en local, guardarla en un commit antes de tocar nada.
- [ ] Si no aparece, avisarme. No desplegar `main`: reemplazaría el sitio actual por proyectos de plantilla.
- [ ] Ejecutar `pnpm install`, `pnpm build` y `pnpm lint`, y anotar los errores que ya existen.

## Fase 1. Arreglos urgentes

- [ ] Poner los enlaces correctos:
  - LinkedIn: usar el enlace actual de mi perfil (preguntármelo, cambió hace poco)
  - GitHub: https://github.com/Pabloandres4112
- [ ] Quitar Twitter.
- [ ] Quitar todo botón que no tenga un destino real.
- [ ] Poner el PDF real en `public/cv/` u ocultar "Descargar CV" hasta tenerlo.
- [ ] Corregir los textos desactualizados en español e inglés.
- [ ] Probar que el formulario de contacto envíe el mensaje.

## Fase 2. Contenido nuevo

Orden de la página: Inicio, Proyectos, Experiencia, Sobre mí, Tecnologías, Contacto.

### Inicio

> **Pablo Andrés Perdomo**
> Desarrollador Full Stack
> Creo software para negocios: desde la idea hasta que alguien lo usa.

Botones: "Ver proyectos" y "Contactar". Foto real en lugar del emoji.

### Proyectos principales

Cada uno con capturas reales, el problema, qué hice, decisiones técnicas y enlace.

**1. Vitrina Digital**
- Qué es: catálogo digital para que pequeños negocios reciban pedidos organizados por WhatsApp.
- Incluye: catálogo público por tienda, carrito, planes y panel de administración.
- Stack: Next.js, TypeScript, Supabase (PostgreSQL), Vercel.
- Enlace: https://vitrina-digital-prod.vercel.app/

**2. CajaSimple**
- Qué es: caja registradora e inventario para Windows que funciona sin internet.
- Incluye: ventas, inventario, lector de códigos, cierre de caja, importación desde Excel, copias de seguridad y licencias.
- Stack: React 19, TypeScript, Tauri 2 (Rust), SQLite.
- Dato técnico: valida sus licencias contra Vitrina Digital.
- Enlace: https://vitrina-digital-prod.vercel.app/cajasimple

### Otros proyectos, en tarjetas pequeñas

- **TurnoYa:** turnos para pequeños negocios. React Native, NestJS, PostgreSQL, Docker. Código: https://github.com/Pabloandres4112/Nexturna
- **Audivox:** aplicación de música. React, TypeScript. Código: https://github.com/Pabloandres4112/Audivox

Quitar los proyectos de plantilla. PollosApp puede quedar si se aclara que es colaborativo y qué parte hice.

### Experiencia

> **Desarrollador Frontend Freelance · Cliente privado**
> Desarrollo y mantengo el sitio web, la tienda en línea y el panel de administración de una plataforma multi-tenant con Firebase.

Preguntarme la fecha de inicio. No nombrar al cliente ni mostrar su código o capturas.

### Sobre mí

Tecnólogo en Análisis y Desarrollo de Software (SENA) y estudiante de Ingeniería de Sistemas en la modalidad virtual. Pitalito, Huila, Colombia. Disponible en remoto.

### Tecnologías

Lista agrupada, sin estrellas ni porcentajes:
- **Frontend:** React, Next.js, TypeScript, Tailwind CSS
- **Móvil y escritorio:** React Native, Tauri
- **Backend y datos:** Node.js, NestJS, PostgreSQL, Supabase, Firebase, SQLite
- **Herramientas:** Git, Docker, Vercel

Preguntarme antes de publicar la lista: solo deben quedar las que puedo explicar.

## Fase 3. Diseño

Especificación de diseño (reemplaza cualquier indicación de estilo anterior).

### Colores (como variables CSS, sin colores sueltos en los componentes)

Tema claro:
- Fondo `#F6F7F4`
- Superficie `#FFFFFF`
- Texto `#17211C`
- Texto secundario `#56635C`
- Acento `#2F684F`
- Acento hover `#255440`
- Bordes `#DFE6E0`
- Borde de campos de formulario `#7C8A82`

Tema oscuro:
- Fondo `#111814`
- Superficie `#18211C`
- Texto `#EEF2EF`
- Texto secundario `#A9B5AE`
- Acento `#7FBF9F`
- Bordes `#2A362F`

El verde va solo en el botón principal, los enlaces y el estado activo del menú. En tema oscuro, el texto sobre el acento es `#111814`.

### Estilo

- Tipografía: Manrope en toda la página. Títulos 700, texto 400, mínimo 16 px.
- Título principal: máximo 56 px en escritorio y 36 px en celular.
- Menú fijo, pequeño y con fondo sólido.
- Un botón principal verde y uno secundario con borde. Sin degradados.
- Tarjetas con borde de 1 px, radio de 12 px y sombra mínima o ninguna.
- Iconos de Lucide. Solo GitHub y LinkedIn usan react-icons.
- Espacio entre secciones: 96 px en escritorio y 64 px en celular.
- Ancho máximo del contenido: 1100 px.
- Transiciones de 150 a 200 ms, solo en hover y al aparecer. Respeta `prefers-reduced-motion`.

### Proyectos

- Vitrina Digital y CajaSimple van grandes, con captura real y enlace.
- TurnoYa y Audivox van en una lista pequeña, sin imagen.
- Si falta una captura, deja un espacio marcado y avísame. No usar imágenes de Unsplash ni generadas por IA.

### Evitar

Degradados morados, azules o rosas, efectos de cristal, sombras fuertes, emojis como iconos, estrellas de nivel y etiquetas de más.

- [x] Inicio y Proyectos migrados al nuevo sistema de diseño (rama `rediseno-portafolio`), pendiente de revisión.
- [ ] Aplicar el mismo sistema a Sobre mí, Tecnologías y Contacto.
- [ ] Reemplazar los espacios de "Captura pendiente" en Vitrina Digital y CajaSimple con capturas reales.
- [ ] Diseñar primero para celular (360 px) y después para escritorio — revisar ambos antes de seguir.
- [ ] En las capturas, usar datos de ejemplo: ningún nombre, teléfono ni código de clientes reales.

## Fase 4. Limpieza técnica

- [ ] Pasar los proyectos a un archivo de datos, por ejemplo `src/data/projects.ts`.
- [ ] Eliminar los componentes sin uso, después de comprobar que nada los importa.
- [ ] Quitar `three`, `@react-three/fiber` y `@react-three/drei` si ya nada los usa.
- [ ] Preguntarme si aún necesito las rutas `/encuesta/foodie` y `/Datos_Encuesta/dashboard`. Si se quitan, quitar también `recharts`.
- [ ] Si se quedan, cargarlas solo al abrirlas (`React.lazy`) y revisar que el panel de datos no sea público por accidente.
- [ ] Borrar los archivos compilados de `public/`.
- [ ] `lang="es"`, título, descripción y etiquetas Open Graph con imagen.
- [ ] README propio: qué es, captura, stack y cómo ejecutarlo.

## Fase 5. Verificación

- [ ] `pnpm build` y `pnpm lint` sin errores.
- [ ] Todos los enlaces abren el destino correcto.
- [ ] El CV se descarga como PDF.
- [ ] La página se ve bien a 360, 768 y 1440 px, en los dos temas y los dos idiomas.
- [ ] Lighthouse en móvil: 90 o más en rendimiento, accesibilidad y SEO.
- [ ] Mostrarme una vista previa (`firebase hosting:channel:deploy preview`) antes de publicar.

## Lo que Pablo debe entregar

- [ ] Una foto de frente, con buena luz.
- [ ] El CV en PDF.
- [ ] De 3 a 5 capturas de Vitrina Digital y CajaSimple con datos de ejemplo.
- [ ] La fecha de inicio del trabajo freelance.
- [ ] El enlace actual de LinkedIn.