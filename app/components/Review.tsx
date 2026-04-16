"use client";

import { Card } from "@/app/components/card/Card";
import { SuperMemoGrade, type Card as CardType } from "../lib/types";
import { Button } from "@/app/components/common/Button";
import { useState } from "react";
import { actionReviewCard } from "../lib/actions/review";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Review({ cards }: { cards: CardType[] }) {
  const [queue, setQueue] = useState(cards);
  const path = usePathname();

  const handleReview = async (grade: SuperMemoGrade) => {
    const [currentCard, ...rest] = queue;

    await actionReviewCard(currentCard.id, grade);

    if (grade === 0) {
      setQueue([...rest, currentCard]);
    } else {
      setQueue(rest);
    }
  };

  if (queue.length === 0) {
    return (
      <div className="w-full h-screen flex justify-center items-center flex-col">
        <h1 className="text-2xl">All done.</h1>
        <h1 className="text-2xl">
          <Link
            href={`${path.replace("review", "deck")}`}
            className="underline"
          >
            Return to deck
          </Link>
        </h1>
      </div>
    );
  }

  const currentCard = queue[0];

  return (
    <div className="w-full h-screen flex flex-col gap-4 justify-center items-center">
      <p>Cards remaining: {queue.length}</p>
      <Card
        key={currentCard.id}
        id={currentCard.id}
        front={currentCard.front}
        back={currentCard.back}
        type="review"
      />
      <div className="flex gap-2">
        <Button className="bg-slate-300" onClick={() => handleReview(0)}>
          Again
        </Button>
        <Button className="bg-green-300" onClick={() => handleReview(5)}>
          Easy
        </Button>
        <Button className="bg-yellow-300" onClick={() => handleReview(3)}>
          Medium
        </Button>
        <Button className="bg-red-300" onClick={() => handleReview(1)}>
          Hard
        </Button>
      </div>
    </div>
  );
}
