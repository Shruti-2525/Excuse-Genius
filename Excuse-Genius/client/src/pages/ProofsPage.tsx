import { ProofGenerator } from "@/components/ProofGenerator";

interface ProofsPageProps {
  excuse?: string;
}

export default function ProofsPage({ excuse }: ProofsPageProps) {
  const handleDownload = (type: string, data: Record<string, string>) => {
    console.log("Downloading proof:", type, data);
    // todo: implement actual PDF generation
  };

  return (
    <div className="p-6">
      <ProofGenerator excuse={excuse} onDownload={handleDownload} />
    </div>
  );
}
