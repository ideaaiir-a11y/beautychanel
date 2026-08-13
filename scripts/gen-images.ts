import ZAI from "z-ai-web-dev-sdk";
import fs from "fs";
import path from "path";

const OUT = "/home/z/my-project/public/images";

const jobs: { prompt: string; file: string; size: string }[] = [
  {
    prompt:
      "Luxury Chanel-style perfume bottle, rectangular clear glass with amber liquid, black cap, elegant minimal label, soft studio lighting, pink and gold gradient background, premium product photography, high detail, centered",
    file: `${OUT}/products/perfume.png`,
    size: "1024x1024",
  },
  {
    prompt:
      "Luxury red lipstick in gold metal case, elegant, premium product photography, soft pink background, studio lighting, high detail, centered, minimal",
    file: `${OUT}/products/lipstick.png`,
    size: "1024x1024",
  },
  {
    prompt:
      "Luxury skincare cream jar, black and gold, elegant minimal design, soft studio lighting, pink and cream gradient background, premium product photography, high detail, centered",
    file: `${OUT}/products/cream.png`,
    size: "1024x1024",
  },
  {
    prompt:
      "Luxury eyeshadow palette, black case open showing colorful eyeshadow pans, elegant, premium product photography, soft purple gradient background, studio lighting, high detail, centered",
    file: `${OUT}/products/eyeshadow.png`,
    size: "1024x1024",
  },
  {
    prompt:
      "Luxury compact foundation powder, black round case with mirror open, elegant, premium product photography, soft gold gradient background, studio lighting, high detail, centered",
    file: `${OUT}/products/foundation.png`,
    size: "1024x1024",
  },
  {
    prompt:
      "Luxury face serum bottle with dropper, clear glass with golden serum, black cap, elegant minimal, premium product photography, soft cyan gradient background, studio lighting, high detail, centered",
    file: `${OUT}/products/serum.png`,
    size: "1024x1024",
  },
  {
    prompt:
      "Elegant beauty model woman with flawless makeup, soft pink lipstick, glowing skin, dark hair, pearl earrings, hand near face, luxury fashion photography, soft pink studio background, high fashion, high detail, portrait",
    file: `${OUT}/hero/model.png`,
    size: "768x1344",
  },
  {
    prompt:
      "Luxury makeup brush set, black handles with white bristles, elegant, premium product photography, soft pink gradient background, studio lighting, high detail, centered",
    file: `${OUT}/products/brush.png`,
    size: "1024x1024",
  },
];

async function main() {
  const zai = await ZAI.create();
  for (const job of jobs) {
    try {
      console.log(`→ generating ${job.file}`);
      const res = await zai.images.generations.create({
        prompt: job.prompt,
        size: job.size as any,
      });
      const b64 = res.data[0].base64;
      fs.mkdirSync(path.dirname(job.file), { recursive: true });
      fs.writeFileSync(job.file, Buffer.from(b64, "base64"));
      console.log(`✓ saved ${job.file}`);
    } catch (e: any) {
      console.error(`✗ failed ${job.file}: ${e.message}`);
    }
  }
  console.log("DONE");
}

main();
