import { ChevronUp, Plus } from "lucide-react";
import { useEffect, useState, useTransition } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Button } from "../common/Button";
import { Input } from "../common/Input";
import { actionCreateDeck, actionGetDecks } from "@/app/lib/actions/deck";
import { SidebarGroupItem } from "./SidebarGroupItem";
import Link from "next/link";
import { useDeckStore } from "@/app/stores/useDeckStore";
import { Deck } from "@/app/lib/types";
import { encodeDeckNameId } from "@/app/lib/utils";

export function SidebarGroup({ id, name }: { id: string; name: string }) {
  const [collapsed, setCollapsed] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const { decks, setDecks, addDeck } = useDeckStore();

  const collectionDecks = decks.filter((d) => d.collection_id === id);

  useEffect(() => {
    startTransition(async () => {
      const result = await actionGetDecks(id);

      if (result) {
        setDecks(id, result as Deck[]);
      }
    });
  }, []);

  const handleCreateDeck = async (formData: FormData) => {
    startTransition(async () => {
      formData.append("collection_id", id);
      const newDeck = await actionCreateDeck(null, formData);

      if (newDeck) {
        addDeck(newDeck);
        setDialogOpen(false);
      }
    });
  };

  return (
    <div className="pl-6 pr-6 pt-6" data-collection-id={id}>
      <div className="flex gap-2">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setCollapsed((prev) => !prev)}
        >
          <p className="text-lg font-bold">{name}</p>
        </div>
        <div className="flex items-center grow">
          <div className="w-fit h-8 flex justify-around items-center rounded-sm gap-1">
            <div
              className="w-6 h-6 flex justify-center items-center hover:ring hover:ring-slate-700 rounded-sm transition-all duration-150 cursor-pointer"
              onClick={() => setCollapsed((prev) => !prev)}
            >
              <ChevronUp
                size={16}
                className={`transition-transform duration-150 ${collapsed ? "rotate-180" : "rotate-0"
                  }`}
              />
            </div>
            <div className="w-6 h-6 flex justify-center items-center hover:ring hover:ring-slate-700 rounded-sm transition-all duration-150 cursor-pointer">
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <div className="flex justify-center items-center">
                  <DialogTrigger asChild>
                    <Plus size={16} />
                  </DialogTrigger>
                  <DialogContent className="w-xs">
                    <form action={handleCreateDeck} className="flex flex-col gap-6">
                      <DialogHeader>
                        <DialogTitle>Create a deck</DialogTitle>
                      </DialogHeader>
                      <Input name="name" />
                      <DialogFooter>
                        <DialogClose asChild>
                          <Button variant="destructive">Cancel</Button>
                        </DialogClose>
                        <Button variant="default" type="submit">
                          Create
                        </Button>
                      </DialogFooter>
                    </form>
                  </DialogContent>
                </div>
              </Dialog>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${collapsed ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        {collectionDecks &&
          collectionDecks.map((deck) => (
            <Link
              href={`/deck/${encodeDeckNameId(deck.name, deck.id)}`}
              key={deck.id}
            >
              <SidebarGroupItem>{deck.name}</SidebarGroupItem>
            </Link>
          ))}
      </div>
    </div>
  );
}
