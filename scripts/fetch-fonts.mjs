// Satoshi's licence allows self-hosting but not redistribution through a repository,
// so the files are downloaded here and stay git-ignored.
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";

const CDN = "https://cdn.fontshare.com/wf/";
const FONTS = {
  400: ["TTX2Z3BF3P6Y5BQT3IV2VNOK6FL22KUT/7QYRJOI3JIMYHGY6CH7SOIFRQLZOLNJ6/KFIAZD4RUMEZIYV6FQ3T3GP5PDBDB6JY", "50dca57f0b77918e0fb7dac998c3f5ef6b0c2a29657da97658a04f98ac532fc5"],
  500: ["P2LQKHE6KA6ZP4AAGN72KDWMHH6ZH3TA/ZC32TK2P7FPS5GFTL46EU6KQJA24ZYDB/7AHDUZ4A7LFLVFUIFSARGIWCRQJHISQP", "af02a72246f53ad49c44a591921edbd39ec8258a03d8cc2e0532aa1e497e85b4"],
  700: ["LAFFD4SDUCDVQEXFPDC7C53EQ4ZELWQI/PXCT3G6LO6ICM5I3NTYENYPWJAECAWDD/GHM6WVH6MILNYOOCXHXB5GTSGNTMGXZR", "353a7fbfb4475f0c31470a7449226006cb64211c71055ca9db860a8acdaa9f68"],
  900: ["NHPGVFYUXYXE33DZ75OIT4JFGHITX5PE/PSUTMASCDJTVPERDYJZPN23BVUFUCQIF/J64QX5IPOHK56I2KYUNBQ5M2XWZEYKYX", "bd11b5820231420e78046c611aebdd628dc17ad67788258ffe3fe902253efd3b"],
};

const dir = new URL("../src/fonts/", import.meta.url);
const sha = (buffer) => createHash("sha256").update(buffer).digest("hex");

async function download(url) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(15_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (error) {
      if (attempt === 3) throw new Error(`Could not download ${url}`, { cause: error });
    }
  }
}

await mkdir(dir, { recursive: true });
await Promise.all(
  Object.entries(FONTS).map(async ([weight, [path, hash]]) => {
    const file = new URL(`satoshi-${weight}.woff2`, dir);
    const existing = await readFile(file).catch(() => null);
    if (existing && sha(existing) === hash) return;
    const data = await download(`${CDN}${path}.woff2`);
    if (sha(data) !== hash) throw new Error(`Satoshi ${weight} changed upstream: update the hash after checking it`);
    await writeFile(file, data);
  }),
);
