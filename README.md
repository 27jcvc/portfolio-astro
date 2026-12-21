# Portfolio de Julio Vazquez

[Visitar el portfolio](https://juliovzq.cv/) · [LinkedIn](https://www.linkedin.com/in/juliovzq/) · [GitHub](https://github.com/27jcvc)

Soy técnico en Sistemas Microinformáticos y Redes y estudio Desarrollo de Aplicaciones Web. En este portfolio reúno mis proyectos con Java y PHP, mi formación y mi experiencia en soporte informático.

![Portada del portfolio de Julio Vazquez con el selector de idioma y los accesos a proyectos y CV](docs/portada.jpg)

**Currículum en PDF** · [Español](public/Julio-Vazquez-CV-es.pdf) · [English](public/Julio-Vazquez-CV-en.pdf) · [Italiano](public/Julio-Vazquez-CV-it.pdf)

## Proyectos destacados

| Proyecto | Qué hace | Tecnologías |
| --- | --- | --- |
| [Persistencia API JSON](https://github.com/27jcvc/Persistencia-API-JSON) | Sincroniza datos de la API de Brawlify y de un archivo JSON local con una base de datos H2. Permite consultar, editar y eliminar registros desde la consola. | Java, H2, Maven |
| [ProjectCiro](https://github.com/27jcvc/ProjectCiro) | Tienda de joyería en castellano y catalán con catálogo, cuentas de cliente, panel de administración y API JSON. [Ver demo](https://projectciro.up.railway.app/index.php?action=home) | PHP, MariaDB, MVC |

## Cómo está construido

Adapté una plantilla de **Astro 5** para generar tres páginas estáticas con los mismos componentes. Uso **TypeScript** para organizar el contenido, **Tailwind CSS 4** para los estilos y **Lucide** a través de Astro Icon para los iconos.

- **Idiomas.** Cada versión tiene su propia ruta (`/`, `/en/` y `/it/`) y ofrece el CV en el idioma seleccionado.
- **Accesibilidad.** La portada adapta el fundido a la preferencia de movimiento reducido. Los enlaces a redes y correo incluyen texto visible.
- **SEO y datos estructurados.** Cada página incluye una URL canónica, enlaces entre idiomas con `hreflang`, metadatos Open Graph y JSON-LD que relaciona mi perfil con los repositorios de los proyectos.

## Ejecutar en local

Para desarrollar en local, recomiendo Node.js 24 y npm 10 o superior.

```bash
git clone https://github.com/27jcvc/portfolio-astro.git
cd portfolio-astro
npm ci
npm run dev
```

Abre [localhost:4321](http://localhost:4321/) o la dirección que indique Astro en la terminal.

## Actualizar el contenido

| Archivo | Qué editar |
| --- | --- |
| [personal.ts](src/data/personal.ts) | Nombre, correo y perfiles públicos |
| [copy.ts](src/data/copy.ts) | Presentación, formación, experiencia, competencias y traducciones |
| [projects.ts](src/data/projects.ts) | Proyectos, tecnologías, enlaces y descripciones por idioma |
| [locales.ts](src/data/locales.ts) | Idiomas, rutas y regiones de Open Graph |
| [Seo.astro](src/components/Seo.astro) | Metadatos y datos estructurados |
| [global.css](src/styles/global.css) | Estilos compartidos y transiciones |

Los CV se guardan en [public/](public/) con el patrón `Julio-Vazquez-CV-{idioma}.pdf`. Astro publica los archivos de esta carpeta sin modificarlos. Antes de reemplazar un PDF, revisa su contenido y sus metadatos.

## Compilar y publicar

```bash
npm run build
npm run preview
```

El primer comando genera el sitio en `dist/`. El segundo sirve esa compilación en local para revisar las tres rutas, las descargas y los enlaces antes de publicar.

Para desplegar en Netlify, usa `npm run build` como comando de compilación y `dist` como directorio de publicación. El dominio se configura en [astro.config.mjs](astro.config.mjs) y se utiliza para generar las URL canónicas, el [mapa del sitio](src/pages/sitemap.xml.ts) y la referencia al mapa en [robots.txt](src/pages/robots.txt.ts).
