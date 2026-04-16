import Review from "@/app/components/Review";
import { actionGetCardsForReview } from "@/app/lib/actions/review";
import { auth } from "@/app/lib/auth";
import { getDeckNameId } from "@/app/lib/utils";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { deck_id } = getDeckNameId(slug);

  const session = await auth.api.getSession({ headers: await headers() });

  if (session == null) {
    redirect("/signup");
  }

  const cardsToReview = await actionGetCardsForReview(
    deck_id,
    session.session.userId,
  );

  if (!cardsToReview.success) {
    return <p>Error?: {cardsToReview.error}</p>;
  }

  return <Review cards={cardsToReview.data!} />;
}
