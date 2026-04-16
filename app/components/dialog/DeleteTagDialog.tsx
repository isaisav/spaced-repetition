"use client";

import { Tag } from "@/app/lib/types";
import { Button } from "../common/Button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { actionDeleteTag } from "@/app/lib/actions/tag";
import { useTagStore } from "@/app/stores/useTagStore";
import { Dispatch, SetStateAction } from "react";

export function DeleteTagDialog({
  id: tag_id_to_delete,
  name: tag_name_to_delete,
  onOpenChange,
  open,
}: Tag & {
  onOpenChange: Dispatch<SetStateAction<boolean>>;
  open: boolean;
}) {
  const { tags, setTags } = useTagStore();

  const handleDeleteTag = async () => {
    const res = await actionDeleteTag(tag_id_to_delete);

    if (res) {
      onOpenChange(false);
      setTags(tags.filter((tag) => tag.id !== tag_id_to_delete));
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <div className="flex justify-center items-center">
        <DialogContent className="w-xs">
          <form action={handleDeleteTag}>
            <DialogHeader>
              <DialogTitle>
                Are you sure you want to delete the tag "{tag_name_to_delete}
                "?
              </DialogTitle>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button>Cancel</Button>
              </DialogClose>
              <Button variant="destructive" type="submit">
                Delete
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </div>
    </Dialog>
  );
}
