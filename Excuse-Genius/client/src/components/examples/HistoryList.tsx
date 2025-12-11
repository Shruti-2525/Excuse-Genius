import { HistoryList } from "../HistoryList";

export default function HistoryListExample() {
  // todo: remove mock functionality
  const mockExcuses = [
    {
      id: "1",
      excuse: "I apologize for the late notice, but I won't be able to attend the meeting tomorrow. I have a mandatory health checkup that was just scheduled.",
      category: "work" as const,
      tone: "professional",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
      isFavorite: true,
    },
    {
      id: "2",
      excuse: "I'm sorry but I need to skip class today. My car broke down and I'm waiting for the tow truck. I'll catch up on the notes from a classmate.",
      category: "school" as const,
      tone: "casual",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
      isFavorite: false,
    },
    {
      id: "3",
      excuse: "Something urgent came up with my family that requires my immediate attention. I won't be able to make it to the party tonight.",
      category: "social" as const,
      tone: "apologetic",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
      isFavorite: false,
    },
    {
      id: "4",
      excuse: "I'm feeling under the weather and won't be able to come to the family dinner. Doctor advised rest for the next couple of days.",
      category: "family" as const,
      tone: "emotional",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
      isFavorite: true,
    },
  ];

  return (
    <div className="p-6 bg-background min-h-screen">
      <HistoryList
        excuses={mockExcuses}
        onView={(id) => console.log("View:", id)}
        onRegenerate={(id) => console.log("Regenerate:", id)}
        onDelete={(id) => console.log("Delete:", id)}
        onToggleFavorite={(id) => console.log("Toggle favorite:", id)}
      />
    </div>
  );
}
