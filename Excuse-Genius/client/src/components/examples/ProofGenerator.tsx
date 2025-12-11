import { ProofGenerator } from "../ProofGenerator";

export default function ProofGeneratorExample() {
  return (
    <div className="p-6 bg-background min-h-screen">
      <ProofGenerator
        excuse="I have a mandatory health checkup scheduled"
        onDownload={(type, data) => console.log("Download triggered:", type, data)}
      />
    </div>
  );
}
