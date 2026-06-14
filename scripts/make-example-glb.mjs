/**
 * Genera un GLB de ejemplo (un pouf/taburete sobrio) usando el GLTFExporter
 * de three, sin assets externos. Sirve para demostrar la carga de modelos
 * propios en el showroom. Reemplázalo por modelos reales del estudio.
 *
 *   node scripts/make-example-glb.mjs
 */
import { writeFileSync } from "node:fs";

// Polyfill mínimo de FileReader para que GLTFExporter (ruta binaria)
// funcione en Node. Blob ya es global en Node 18+.
globalThis.FileReader = class {
  readAsArrayBuffer(blob) {
    blob
      .arrayBuffer()
      .then((buf) => {
        this.result = buf;
        if (this.onloadend) this.onloadend();
      })
      .catch((err) => {
        if (this.onerror) this.onerror(err);
      });
  }
};

import {
  Group,
  Mesh,
  CylinderGeometry,
  MeshStandardMaterial,
  Color,
} from "three";
// Ruta directa al ejemplo (three no expone /examples en su mapa de exports)
import { GLTFExporter } from "../node_modules/three/examples/jsm/exporters/GLTFExporter.js";

const group = new Group();
group.name = "PoufEjemplo";

const body = new Mesh(
  new CylinderGeometry(0.46, 0.5, 0.46, 48),
  new MeshStandardMaterial({ color: new Color("#c4b193"), roughness: 0.92 })
);
body.position.y = 0.23;

const top = new Mesh(
  new CylinderGeometry(0.47, 0.47, 0.1, 48),
  new MeshStandardMaterial({ color: new Color("#d7ccb8"), roughness: 0.95 })
);
top.position.y = 0.5;

group.add(body, top);

const exporter = new GLTFExporter();
exporter.parse(
  group,
  (result) => {
    const buffer = Buffer.from(result);
    writeFileSync("public/models/example-pouf.glb", buffer);
    console.log("OK · public/models/example-pouf.glb (" + buffer.length + " bytes)");
  },
  (error) => {
    console.error("Error exportando GLB:", error);
    process.exit(1);
  },
  { binary: true }
);
