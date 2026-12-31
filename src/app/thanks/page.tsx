import { type Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ClearCart } from "@/components/ClearCart";
import { getStripe } from "@/server/stripe";
import { Header } from "@/ui/Header";

export const metadata: Metadata = { title: "Thanks" };

async function isPaid(sessionId: unknown): Promise<boolean> {
  if (typeof sessionId !== "string" || !sessionId.startsWith("cs_")) {
    return false;
  }

  try {
    const session = await getStripe().checkout.sessions.retrieve(sessionId);

    return session.payment_status === "paid";
  } catch {
    return false;
  }
}

export default async function ThanksPage({
  searchParams,
}: {
  searchParams: Promise<{ session?: string | string[] }>;
}) {
  const { session } = await searchParams;

  if (!(await isPaid(session))) {
    redirect("/cart");
  }

  return (
    <>
      <ClearCart />
      <Header
        word="THANKS"
        tools={
          <Link className="button big" href="/">
            Back to the store
          </Link>
        }
      >
        {"It's paid. You've got good taste."}
      </Header>
    </>
  );
}
