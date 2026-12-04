import { demoStore } from "@/app/lib/demo-store";
import type { Banner } from "./banner.types";

export async function findAllBanners(): Promise<Banner[]> {
  return demoStore.banner.findMany({
    orderBy: {
      id: "desc",
    },
  });
}

export async function createBanner(
  data: { url: string }
): Promise<Banner> {
  return demoStore.banner.create({
    data,
  });
}

export async function deleteBanner(
  id: number
): Promise<Banner> {
  return demoStore.banner.delete({
    where: {
      id,
    },
  });
}