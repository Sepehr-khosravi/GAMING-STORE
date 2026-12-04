import { cookies } from "next/headers";
import { demoStore } from "../demo-store";

export async function getCurrentUser() {
  const cookieStore = await cookies();

  const sessionId = cookieStore.get("session")?.value;

  if (!sessionId) {
    return null;
  }

  const session = await demoStore.session.findUnique({
    where: {
      id: sessionId,
    },
    include: {
      user: true,
    },
  });

  if (!session) {
    return null;
  }

  if (session.expiresAt <= new Date()) {
    await demoStore.session.delete({
      where: {
        id: session.id,
      },
    });

    return null;
  }

  return session.user;
}