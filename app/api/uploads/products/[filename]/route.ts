
import { NextRequest, NextResponse } from "next/server";
import path from "path";
import { readFile } from "fs/promises";

const safeFilenamePattern =
  /^(?:\d+-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|[a-zA-Z0-9_-]+)\.(jpg|jpeg|webp)$/i;

const mimeTypes: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
};

export async function GET(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{
      filename: string;
    }>;
  }
) {
  try {
    const { filename } = await params;

    // Validate filename
    if (
      !filename ||
      filename.includes("/") ||
      filename.includes("\\") ||
      filename.includes("..") ||
      !safeFilenamePattern.test(filename)
    ) {
      return new NextResponse("Invalid filename", {
        status: 400,
      });
    }

    // Resolve storage path
    const filePath = path.join(
      process.cwd(),
      "storage",
      "products",
      filename
    );

    // Read file
    const file = await readFile(filePath);

    const extension = path.extname(filename).slice(1).toLowerCase();
    const contentType = mimeTypes[extension];

    return new NextResponse(new Uint8Array(file), {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
        "Content-Disposition": "inline",
      },
    });
  } catch (error) {
    console.error("Error serving product image:", error);

    return new NextResponse("Image not found", {
      status: 404,
    });
  }
}
