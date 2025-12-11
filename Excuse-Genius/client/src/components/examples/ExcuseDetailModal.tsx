import { useState } from "react";
import { ExcuseDetailModal } from "../ExcuseDetailModal";
import { Button } from "@/components/ui/button";

export default function ExcuseDetailModalExample() {
  const [open, setOpen] = useState(true);

  // todo: remove mock functionality
  const mockExcuse = {
    id: "1",
    excuse:
      "I apologize for the late notice, but I won't be able to attend the meeting tomorrow. I have a mandatory health checkup that was just scheduled due to some concerning test results from last week. The doctor specifically requested I come in during their limited morning availability.",
    category: "work",
    tone: "professional",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
    isFavorite: true,
  };

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <ExcuseDetailModal
        open={open}
        onClose={() => setOpen(false)}
        excuse={mockExcuse}
        onRegenerate={() => console.log("Regenerate triggered")}
        onToggleFavorite={() => console.log("Toggle favorite triggered")}
        onGenerateProof={() => console.log("Generate proof triggered")}
      />
    </div>
  );
}
