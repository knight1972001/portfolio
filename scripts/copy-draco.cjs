const fs = require("node:fs");
const path = require("node:path");

// Keep the glTF decoder in sync with the installed Three.js version.
const source = path.resolve("node_modules/three/examples/jsm/libs/draco/gltf");
const target = path.resolve("public/draco");
fs.mkdirSync(target, { recursive: true });
for (const file of [
  "draco_decoder.js",
  "draco_decoder.wasm",
  "draco_wasm_wrapper.js",
]) {
  fs.copyFileSync(path.join(source, file), path.join(target, file));
}
