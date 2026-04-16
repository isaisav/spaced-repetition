"use client";

import { useEffect, useState } from "react";
import { Button } from "../common/Button";
import { Card } from "./Card";
import { Input } from "../common/Input";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { useTagStore } from "@/app/stores/useTagStore";
import { generateText, JSONContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { actionCreateCard } from "@/app/lib/actions/card";
import { actionGetTags } from "@/app/lib/actions/tag";
import { Tag } from "@/app/lib/types";
import { Trash2 } from "lucide-react";
import { DeleteTagDialog } from "../dialog/DeleteTagDialog";

export function CardContainer({
  cards,
  deckId,
  error,
}: {
  cards: {
    id: string;
    front: unknown;
    back: unknown;
    appliedTagIds: string[];
  }[];
} & {
  deckId: string;
  error?: string;
}) {
  const [localCards, setLocalCards] = useState(cards);
  const [filteredCards, setFilteredCards] = useState(cards);
  const path = usePathname();
  const { tags, userTagsInitialized, setTags, setUserTagsInitialized } =
    useTagStore();
  const isFiltered = filteredCards.length !== localCards.length;

  const [filterTags, setFilterTags] = useState<Record<string, boolean>>({});
  const [filterText, setFilterText] = useState("");

  const [deleteTagDialogOpen, setDeleteTagDialogOpen] = useState(false);
  const [tagToDelete, setTagToDelete] = useState<Tag>({ id: "", name: "" });

  const toggleTagFilter = (id: string) => {
    setFilterTags((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  useEffect(() => {
    if (!userTagsInitialized) {
      async function getTags() {
        const tags = await actionGetTags();

        if (tags) {
          setTags(tags);
          setUserTagsInitialized(true);
          const initialTags = tags.reduce(
            (acc, tag) => {
              acc[tag.id] = false;
              return acc;
            },
            {} as Record<string, boolean>,
          );
          setFilterTags(initialTags);
        }
      }
      getTags();
    }
  }, []);

  useEffect(() => {
    const activeTagIds = Object.keys(filterTags).filter((id) => filterTags[id]);
    const text = filterText.toLowerCase();

    const filtered = localCards.filter((card) => {
      const matchesText =
        !text ||
        generateText(card.front as JSONContent, [StarterKit])
          .toLowerCase()
          .includes(text) ||
        generateText(card.back as JSONContent, [StarterKit])
          .toLowerCase()
          .includes(text);

      const matchesTags =
        activeTagIds.length === 0 ||
        activeTagIds.every((tag_id) => card.appliedTagIds.includes(tag_id));

      return matchesText && matchesTags;
    });

    setFilteredCards(filtered);
  }, [filterTags, filterText, localCards]);

  const handleCardCreation = async () => {
    const newCardId = await actionCreateCard(deckId);

    if (newCardId) {
      setLocalCards([
        { id: newCardId.id, front: null, back: null, appliedTagIds: [] },
        ...localCards,
      ]);
    }
  };

  const handleCardDeletion = (card_id: string) => {
    setLocalCards((prevLocalCards) =>
      prevLocalCards.filter((card) => card.id !== card_id),
    );
  };

  const handleUpdateCardFaces = (
    card_id: string,
    face: "front" | "back",
    new_value: unknown,
  ) => {
    console.log(card_id, face, new_value);
    if (face === "front") {
      setLocalCards((prevLocalCards) =>
        prevLocalCards.map((card) =>
          card.id === card_id ? { ...card, front: new_value } : card,
        ),
      );
    } else {
      setLocalCards((prevLocalCards) =>
        prevLocalCards.map((card) =>
          card.id === card_id ? { ...card, back: new_value } : card,
        ),
      );
    }
  };

  const handleUpdateCardTags = (
    card_id: string,
    new_tag_id: string,
    what: "add" | "remove",
  ) => {
    setLocalCards((prevLocalCards) =>
      prevLocalCards.map((card) => {
        if (card.id !== card_id) return card;

        if (what === "add") {
          if (card.appliedTagIds.includes(new_tag_id)) return card;

          return {
            ...card,
            appliedTagIds: [...card.appliedTagIds, new_tag_id],
          };
        } else {
          return {
            ...card,
            appliedTagIds: card.appliedTagIds.filter((id) => id !== new_tag_id),
          };
        }
      }),
    );
  };

  const handleShowDeleteTagDialog = (tag: Tag) => {
    setTagToDelete(tag);
    setDeleteTagDialogOpen(true);
  };

  const handleClearFilters = () => {
    setFilterTags({});
    setFilterText("");
  };

  return (
    <div className="w-full h-fit flex flex-col items-center gap-2">
      <div className="w-fit h-20 bg-slate-300 rounded-2xl flex items-center gap-4 p-6 mt-4">
        <label htmlFor="filter">Filter: </label>
        <Input
          id="filter"
          className="w-fit h-fit"
          value={filterText}
          onInput={(e) => setFilterText(e.currentTarget.value)}
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="default">
              Filter by tags (
              {Object.values(filterTags).filter((val) => val === true).length})
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            {tags.map((tag) => (
              <DropdownMenuCheckboxItem
                key={tag.id}
                checked={filterTags[tag.id]}
                onCheckedChange={() => toggleTagFilter(tag.id)}
                className="flex justify-between"
              >
                {tag.name}
                <div
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleShowDeleteTagDialog(tag);
                  }}
                  className="w-8 h-8 flex justify-center items-center hover:bg-destructive/20 rounded-sm transition-colors"
                >
                  <Trash2 size={64} color="var(--destructive)" />
                </div>
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
          <DeleteTagDialog
            id={tagToDelete.id}
            name={tagToDelete.name}
            onOpenChange={setDeleteTagDialogOpen}
            open={deleteTagDialogOpen}
          />
        </DropdownMenu>
        <Button onClick={handleClearFilters} variant="default">
          Clear all filters
        </Button>
        <Button>
          <Link href={`${path.replace("deck", "review")}`}>Study now</Link>
        </Button>
        <Button onClick={handleCardCreation} className="bg-slate-400">
          Create a card
        </Button>
      </div>
      {error && localCards.length === 0 && (
        <p className="flex justify-center items-center mt-20">{error}</p>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 mt-8">
        {(isFiltered ? filteredCards : localCards).map((card) => {
          return (
            <Card
              key={card.id}
              id={card.id}
              front={card.front}
              back={card.back}
              type="normal"
              handleDeleteCard={handleCardDeletion}
              handleUpdateCardFaces={handleUpdateCardFaces}
              handleUpdateCardTags={handleUpdateCardTags}
            />
          );
        })}
      </div>
    </div>
  );
}
