import { HistoryCard } from "../HistoryCard";

export default function HistoryCardExample() {
  // todo: remove mock functionality
  return (
    <div className="p-6 max-w-md">
      <HistoryCard
        id="1"
        excuse="I apologize for the late notice, but I won't be able to attend the meeting tomorrow. I have a mandatory health checkup that was just scheduled due to some concerning test results from last week."
        category="work"
        tone="professional"
        createdAt={new Date(Date.now() - 1000 * 60 * 60 * 24 * 2)}
        isFavorite={false}
        onView={() => console.log("View triggered")}
        onRegenerate={() => console.log("Regenerate triggered")}
        onDelete={() => console.log("Delete triggered")}
        onToggleFavorite={() => console.log("Toggle favorite triggered")}
      />
    </div>
  );
}
