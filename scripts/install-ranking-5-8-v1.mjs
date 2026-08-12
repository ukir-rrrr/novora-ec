import sharp from "sharp";
import path from "node:path";
import { mkdir } from "node:fs/promises";

const srcDir = path.join(
  process.env.USERPROFILE || "",
  ".cursor",
  "projects",
  "c-Users-riku-projects-novora",
  "assets"
);

const jobs = [
  { src: "skincare_01V1.jpg", dest: "products/skincare/01V1.jpg" },
  { src: "skincare_01V1_2.jpg", dest: "products/skincare/01V1_2.jpg" },
  { src: "skincare_01V1_3.jpg", dest: "products/skincare/01V1_3.jpg" },
  { src: "hairbody_02V1.jpg", dest: "products/hairbody/02V1.jpg" },
  { src: "hairbody_02V1_2.jpg", dest: "products/hairbody/02V1_2.jpg" },
  { src: "hairbody_02V1_3.jpg", dest: "products/hairbody/02V1_3.jpg" },
  { src: "skincare_02V1.jpg", dest: "products/skincare/02V1.jpg" },
  { src: "skincare_02V1_2.jpg", dest: "products/skincare/02V1_2.jpg" },
  { src: "skincare_02V1_3.jpg", dest: "products/skincare/02V1_3.jpg" },
  { src: "hairbody_03V1.jpg", dest: "products/hairbody/03V1.jpg" },
  { src: "hairbody_03V1_2.jpg", dest: "products/hairbody/03V1_2.jpg" },
  { src: "hairbody_03V1_3.jpg", dest: "products/hairbody/03V1_3.jpg" },
];

for (const job of jobs) {
  const input = path.join(srcDir, job.src);
  const output = path.join("public", "images", job.dest);
  await mkdir(path.dirname(output), { recursive: true });
  await sharp(input).resize(1000, 1000, { fit: "cover" }).jpeg({ quality: 85 }).toFile(output);
  console.log("wrote", output);
}
