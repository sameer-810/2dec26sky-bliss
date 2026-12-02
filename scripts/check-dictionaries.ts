// Fails if ar/fa differ from en in shape: missing keys or different array lengths.
import ar from "../src/i18n/dictionaries/ar.ts";
import en from "../src/i18n/dictionaries/en.ts";
import fa from "../src/i18n/dictionaries/fa.ts";

function shape(v: unknown, path = ""): string[] {
  if (Array.isArray(v)) return [`${path}[${v.length}]`, ...v.flatMap((x, i) => shape(x, `${path}[${i}]`))];
  if (v && typeof v === "object") return Object.entries(v).flatMap(([k, x]) => shape(x, `${path}.${k}`));
  return [path];
}

const base = new Set(shape(en));
let failed = false;
for (const [name, dict] of Object.entries({ ar, fa })) {
  const other = new Set(shape(dict));
  const missing = [...base].filter((p) => !other.has(p));
  const extra = [...other].filter((p) => !base.has(p));
  if (missing.length || extra.length) {
    failed = true;
    console.error(`${name}: missing ${missing.join(", ") || "none"}; extra ${extra.join(", ") || "none"}`);
  }
}
if (failed) process.exit(1);
console.log("dictionaries match en in shape");
