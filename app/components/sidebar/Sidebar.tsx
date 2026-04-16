"use client";

import {
  actionCreateCollection,
  actionGetCollections,
} from "@/app/lib/actions/collection";
import { Button } from "../common/Button";
import { Input } from "../common/Input";
import { SidebarBody } from "./SidebarBody";
import { SidebarFooter } from "./SidebarFooter";
import { SidebarGroup } from "./SidebarGroup";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/components/ui/dialog";
import { useEffect, useState, useTransition } from "react";
import { useSidebarStore } from "@/app/stores/useSidebarStore";
import { SidebarClose, SidebarIcon, SidebarOpen } from "lucide-react";

export function Sidebar() {
  const { isOpen, toggleSidebar } = useSidebarStore();

  const [dialogOpen, setDialogOpen] = useState(false);

  const [collections, setCollections] = useState<
    { id: string; name: string }[]
  >([]);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    startTransition(async () => {
      const cols = await actionGetCollections();

      if (cols) {
        setCollections(cols);
      }
    });
  }, []);

  const handleCollectionCreation = async (formData: FormData) => {
    startTransition(async () => {
      const newCollection = await actionCreateCollection(null, formData);

      if (newCollection) {
        setCollections([
          ...collections,
          { id: newCollection.id, name: newCollection.name },
        ]);
        setDialogOpen(false);
      }
    });
  };

  return (
    <nav
      className={`fixed left-0 top-0 h-screen bg-slate-300 flex flex-col ${isOpen ? "w-64" : "w-14"
        } transition-all duration-100 overflow-hidden`}
    >
      <SidebarBody>
        <SidebarIcon
          onClick={toggleSidebar}
          className="ml-4 mt-4 cursor-pointer"
        />
        {isOpen && (
          <>
            {collections.map((group) => {
              return (
                <SidebarGroup key={group.id} id={group.id} name={group.name} />
              );
            })}
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <div className="flex justify-center items-center">
                <DialogTrigger asChild className="mt-4">
                  <Button variant="ghost">Create a collection</Button>
                </DialogTrigger>
                <DialogContent className="w-xs">
                  <form action={handleCollectionCreation} className="flex flex-col gap-6">
                    <DialogHeader>
                      <DialogTitle>Create a collection</DialogTitle>
                    </DialogHeader>
                    <div className="">
                      <Input name="name" />
                    </div>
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
          </>
        )}
      </SidebarBody>
      {isOpen && <SidebarFooter />}
    </nav>
  );
}
