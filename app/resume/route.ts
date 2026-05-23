import { readFile } from "node:fs/promises";
import path from "node:path";

export async function GET() {
  const resumePath = path.join(process.cwd(), "Elavarasan - Resume.pdf");
  const resume = await readFile(resumePath);

  return new Response(new Uint8Array(resume), {
    headers: {
      "Content-Disposition": 'inline; filename="K-Elavarasan-Resume.pdf"',
      "Content-Type": "application/pdf",
    },
  });
}
