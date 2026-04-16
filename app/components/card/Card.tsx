"use client";

import type { Card, Tag } from "@/app/lib/types";
import { CardTextArea } from "./CardTextArea";
import { Check, EllipsisVertical, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { actionDeleteCard } from "@/app/lib/actions/card";
import { useState } from "react";
import { Button } from "../common/Button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../ui/command";
import {
  actionApplyTagToCard,
  actionCreateTag,
  actionDeleteTag,
  actionGetCardTags,
  actionRemoveTagFromCard,
} from "@/app/lib/actions/tag";
import { useTagStore } from "@/app/stores/useTagStore";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { DeleteTagDialog } from "../dialog/DeleteTagDialog";

export function Card({
  id,
  front,
  back,
  type = "normal",
  handleDeleteCard,
  handleUpdateCardFaces,
  handleUpdateCardTags,
}: Card & {
  type: "normal" | "review";
  handleDeleteCard?: (card_id: string) => void;
  handleUpdateCardFaces?: (
    card_id: string,
    face: "front" | "back",
    new_value: unknown,
  ) => void;
  handleUpdateCardTags?: (
    card_id: string,
    new_tag_id: string,
    what: "add" | "remove",
  ) => void;
}) {
  const { tags, setTags, addTag } = useTagStore();
  const [tagQuery, setTagQuery] = useState("");
  const [cardTags, setCardTags] = useState<Tag[]>([]);
  const [deleteTagDialogOpen, setDeleteTagDialogOpen] = useState(false);
  const [tagToDelete, setTagToDelete] = useState<Tag>({ id: "", name: "" });
  const [cardRevealed, setCardRevealed] = useState(false);

  const handleCardDeletion = async () => {
    const res = await actionDeleteCard(id);

    if (res && handleDeleteCard) {
      handleDeleteCard(id);
    }
  };

  const handleTagCreation = async () => {
    const res = await actionCreateTag(tagQuery, id);

    if (res) {
      addTag(res);
      setCardTags([...cardTags, { id: res.id, name: res.name }]);
      setTagQuery("");

      handleUpdateCardTags && handleUpdateCardTags(id, res.id, "add");
    }
  };

  const handleTagApplication = async (tag_id: string, tag_name: string) => {
    const status = await actionApplyTagToCard(tag_id, id);

    if (status.success) {
      setCardTags([...cardTags, { id: tag_id, name: tag_name }]);
      handleUpdateCardTags && handleUpdateCardTags(id, tag_id, "add");
    } else if (status.error === "Tag already applied.") {
      const res = await actionRemoveTagFromCard(tag_id, id);

      if (res) {
        setCardTags(cardTags.filter((ct) => ct.id !== tag_id));
        handleUpdateCardTags && handleUpdateCardTags(id, tag_id, "remove");
      }
    }
  };

  const handleInitializeTags = async () => {
    const res = await actionGetCardTags(id);

    if (res) {
      setCardTags(res);
    }
  };

  const handleShowDeleteTagDialog = (tag: Tag) => {
    setTagToDelete(tag);
    setDeleteTagDialogOpen(true);
  };

  return (
    <div
      className="min-w-[300px] w-[300px] min-h-[350px] h-[350px] bg-slate-300 flex flex-col rounded-sm p-4 gap-2 relative"
      data-card-id={id}
      onClick={() => type === "review" && setCardRevealed(true)}
    >
      <div className="w-8 h-8 absolute right-4 top-4 z-10">
        <DropdownMenu onOpenChange={handleInitializeTags}>
          <DropdownMenuTrigger className="autline-none bg-transparent hover:bg-slate-600/20 w-full h-full flex justify-center items-center rounded-sm transition-all duration-150 cursor-pointer">
            <EllipsisVertical />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Apply tag</DropdownMenuSubTrigger>
              <DropdownMenuSubContent className="p-0">
                <Command>
                  <CommandInput
                    placeholder="Filter tags..."
                    autoFocus={true}
                    className="h-9"
                    value={tagQuery}
                    onInput={(e) => setTagQuery(e.currentTarget.value)}
                  />
                  <CommandList>
                    <CommandEmpty>
                      {tagQuery.length > 0 && (
                        <Button onClick={handleTagCreation}>
                          Create tag {tagQuery}
                        </Button>
                      )}
                    </CommandEmpty>
                    <CommandGroup>
                      {tags.map((tag) => (
                        <CommandItem
                          key={tag.id}
                          value={tag.name}
                          onSelect={() =>
                            handleTagApplication(tag.id, tag.name)
                          }
                        >
                          {tag.name}
                          <Check
                            className={`ml-auto
                              ${cardTags.find((c) => c.id === tag.id)
                                ? "opacity-100"
                                : "opacity-0"
                              }
                                `}
                          />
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
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
                <DeleteTagDialog
                  id={tagToDelete.id}
                  name={tagToDelete.name}
                  onOpenChange={setDeleteTagDialogOpen}
                  open={deleteTagDialogOpen}
                />
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            {type === "normal" && (
              <DropdownMenuItem
                variant="destructive"
                onSelect={handleCardDeletion}
              >
                Delete card
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <CardTextArea
        cardId={id}
        face="front"
        value={front}
        type={type}
        revealed={cardRevealed}
        handleUpdateCardFaces={handleUpdateCardFaces}
      />
      <hr className="w-[80%] self-center rounded-sm"></hr>
      <CardTextArea
        cardId={id}
        face="back"
        value={back}
        type={type}
        revealed={cardRevealed}
        handleUpdateCardFaces={handleUpdateCardFaces}
      />
    </div>
  );
}
