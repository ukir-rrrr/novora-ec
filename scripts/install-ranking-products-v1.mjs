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
  { src: "innercare_01V1.jpg", dest: "products/innercare/01V1.jpg" },
  { src: "innercare_01V1_2.jpg", dest: "products/innercare/01V1_2.jpg" },
  { src: "innercare_01V1_3.jpg", dest: "products/innercare/01V1_3.jpg" },
  { src: "hairbody_01V1.jpg", dest: "products/hairbody/01V1.jpg" },
  { src: "hairbody_01V1_2.jpg", dest: "products/hairbody/01V1_2.jpg" },
  { src: "hairbody_01V1_3.jpg", dest: "products/hairbody/01V1_3.jpg" },
  { src: "skincare_04V1.jpg", dest: "products/skincare/04V1.jpg" },
  { src: "skincare_04V1_2.jpg", dest: "products/skincare/04V1_2.jpg" },
  { src: "skincare_04V1_3.jpg", dest: "products/skincare/04V1_3.jpg" },
  { src: "innercare_04V1.jpg", dest: "products/innercare/04V1.jpg" },
  { src: "innercare_04V1_2.jpg", dest: "products/innercare/04V1_2.jpg" },
  { src: "innercare_04V1_3.jpg", dest: "products/innercare/04V1_3.jpg" },
];

for (const job of jobs) {
  const input = path.join(srcDir, job.src);
  const output = path.join("public", "images", job.dest);
  await mkdir(path.dirname(output), { recursive: true });
  await sharp(input).resize(1000, 1000, { fit: "cover" }).jpeg({ quality: 85 }).toFile(output);
  console.log("wrote", output);
}
