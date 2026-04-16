import { DeckName } from "@/app/components/card/DeckName";
import { actionGetCards } from "@/app/lib/actions/card";
import { auth } from "@/app/lib/auth";
import { getDeckNameId } from "@/app/lib/utils";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { CardContainer } from "@/app/components/card/CardContainer";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { deck_name, deck_id } = getDeckNameId(slug);

  const session = await auth.api.getSession({ headers: await headers() });

  if (session == null) {
    redirect("/signup");
  }

  const cards = await actionGetCards(deck_id, session.session.userId);

  if (!cards.success) {
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <p className="text-xl">{cards.error}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 w-full h-fit justify-center items-center mt-10">
      <DeckName deckName={deck_name} deckId={deck_id} />
      <div className="grow">
        {cards.data && (
          <CardContainer
            cards={cards.data!}
            deckId={deck_id}
            error={cards.error}
          />
        )}
      </div>
    </div>
  );
}
