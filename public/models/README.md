# Modelos 3D del showroom

Coloca aquí tus modelos `.glb` (o `.gltf`) y se cargarán en el showroom
en el modo **"Modelo 3D"**.

## Cómo añadir tu modelo

1. Copia tu archivo aquí, p. ej. `public/models/salon-estudio.glb`.
2. Edita `app/components/showroom/modelConfig.ts`:
   ```ts
   export const SHOWROOM_MODEL = {
     url: "/models/salon-estudio.glb",
     label: "Salón — proyecto",
     position: [-0.4, 0, -1.6], // ajusta para apoyarlo en el suelo
     scale: 1,                  // ajusta al tamaño real (en metros)
   };
   ```
3. Abre el showroom y pulsa **"Modelo 3D"**.

## Recomendaciones

- **Sin assets externos**: el modelo se sirve desde el propio proyecto.
- **Tamaño**: exporta en metros y a escala real; afina con `scale`/`position`.
- **Peso**: idealmente < 5–8 MB. Comprime con **Meshopt** (recomendado)
  o **Draco**. Si usas **Draco**, hay que alojar el decoder localmente en
  `public/draco/` (dímelo y lo configuro: drei lo busca en un CDN por
  defecto, y aquí no usamos CDNs externos).
- **Materiales**: si usas PBR metálico, conviene un *environment map*
  (ahora la escena se ilumina con luces directas; puedo añadir IBL ligero).
- Si el archivo no existe o falla, el showroom **vuelve solo** a la escena
  conceptual (no se rompe).

## Ejemplo incluido

`example-pouf.glb` es un modelo de demostración generado por código con
`scripts/make-example-glb.mjs` (sin descargas). Reemplázalo por modelos
reales del estudio.
