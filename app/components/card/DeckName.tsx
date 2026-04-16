"use client";

import { actionUpdateDeckName } from "@/app/lib/actions/deck";
import { encodeDeckNameId } from "@/app/lib/utils";
import { useDeckStore } from "@/app/stores/useDeckStore";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function DeckName({
  deckName,
  deckId,
}: {
  deckName: string;
  deckId: string;
}) {
  const [name, setName] = useState(decodeURIComponent(deckName));
  const { decks, updateDeckName } = useDeckStore();
  const router = useRouter();

  const handleDeckNameChange = async () => {
    const res = await actionUpdateDeckName(deckId, name);

    if (res) {
      router.replace(encodeDeckNameId(name, deckId));
    }
  };

  return (
    <input
      className="text-2xl outline-none w-min text-center"
      onInput={(e) => {
        setName(e.currentTarget.value);
        updateDeckName(deckId, e.currentTarget.value);
      }}
      onBlur={handleDeckNameChange}
      value={name}
    />
  );
}
