# YeferTech · Portafolio

Portafolio profesional bilingüe con Next.js, TypeScript y CSS Modules. Gobernux es el proyecto principal.

## Desarrollo

```bash
npm ci
npm run dev
npm run lint
npx tsc --noEmit
npm run build
```

## Netlify

Rama main; configuración en netlify.toml. NEXT_PUBLIC_SITE_URL permite configurar la URL canónica cuando se conecta un dominio propio. La variable URL de Netlify se utiliza como alternativa.

## Contenido y privacidad

- Español en /, inglés en /en.
- Actividad obtenida de la API pública de GitHub. No representa contribuciones privadas ni un calendario exhaustivo.
- Las galerías solo muestran imágenes expresamente aprobadas en ProjectGallery.tsx. Colocar imágenes anonimizadas en public/img/projects/screenshots y registrar sus rutas y descripciones bilingües.
- Añadir enlace de CV únicamente tras aprobar una versión pública.
- PWA con pantalla sin conexión y caché de recursos estáticos; no promete navegación completa offline.
- No se instaló analítica de visitantes. Puede habilitarse analítica agregada en el proveedor de hosting según disponibilidad y política de privacidad.
- Dependabot y GitHub Actions permiten revisar actualizaciones y ejecutar comprobaciones. La actualización de Next.js debe incluir lockfile regenerado y pruebas antes de integrar.
