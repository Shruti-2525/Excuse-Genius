import { ExcuseGenerator } from "../ExcuseGenerator";

export default function ExcuseGeneratorExample() {
  // todo: remove mock functionality
  const handleGenerate = async (params: {
    category: string;
    context: string;
    tone: string;
    believability: number;
  }) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return {
      excuse:
        "I apologize for the late notice, but I won't be able to attend the meeting tomorrow. I have a mandatory health checkup that was just scheduled due to some concerning test results from last week. The doctor specifically requested I come in during their limited morning availability. I'll make sure to catch up on any notes and action items from the meeting immediately after.",
      category: params.category as any,
      tone: params.tone as any,
      believability: params.believability,
    };
  };

  return (
    <div className="p-6 bg-background min-h-screen">
      <ExcuseGenerator
        onGenerate={handleGenerate}
        onSave={(excuse) => console.log("Save triggered:", excuse)}
        onGenerateProof={(excuse) => console.log("Generate proof triggered:", excuse)}
      />
    </div>
  );
}
