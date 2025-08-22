"use client";

import { useState } from "react";
import { getMathFacts } from "@/ai/flows/math-facts";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { Lightbulb } from "lucide-react";
import { Skeleton } from "./ui/skeleton";

type MathFactsDialogProps = {
  equation: string | null;
};

export function MathFactsDialog({ equation }: MathFactsDialogProps) {
  const [open, setOpen] = useState(false);
  const [facts, setFacts] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFetchFacts = async () => {
    if (!equation) {
      toast({
          title: "No equation found",
          description: "Please perform a calculation first to get math facts.",
          variant: "destructive",
      });
      return;
    }
    
    setOpen(true);
    setIsLoading(true);
    setFacts(null);
    try {
      const result = await getMathFacts({ equation });
      setFacts(result.mathFacts);
    } catch (error) {
      console.error("Failed to fetch math facts:", error);
      toast({
        title: "An error occurred",
        description: "Could not fetch math facts. Please try again later.",
        variant: "destructive",
      });
      setOpen(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="lg"
          variant="secondary"
          className="text-2xl active:scale-95 transition-transform"
          onClick={handleFetchFacts}
          aria-label="Get math facts"
        >
          <Lightbulb className="h-7 w-7" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Math Facts for: {equation}</DialogTitle>
          <DialogDescription>
            Here are some interesting facts related to your calculation, powered by AI.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-72 w-full rounded-md border p-4">
          {isLoading && (
            <div className="space-y-2">
              <Skeleton className="h-4 w-[250px]" />
              <Skeleton className="h-4 w-[200px]" />
              <Skeleton className="h-4 w-[220px]" />
              <Skeleton className="h-4 w-[180px]" />
            </div>
          )}
          {facts && <p className="whitespace-pre-wrap">{facts}</p>}
        </ScrollArea>
        <DialogFooter>
            <Button onClick={() => setOpen(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
