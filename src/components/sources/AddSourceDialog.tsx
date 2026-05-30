"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

export default function AddSourceDialog() {
  return (
    <Dialog>
      <DialogTrigger>
  Add Source
</DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Choose Source Type
          </DialogTitle>
        </DialogHeader>

        <div className="grid gap-3">
          <Button variant="outline">
            PDF Upload
          </Button>

          <Button variant="outline" disabled>
            Confluence
          </Button>

          <Button variant="outline" disabled>
            Notion
          </Button>

          <Button variant="outline" disabled>
            Database
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}