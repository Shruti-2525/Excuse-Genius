import { ExcuseGenerator } from "@/components/ExcuseGenerator";
import { useLocation } from "wouter";
import { motion } from "framer-motion";

interface GeneratePageProps {
  onGenerate: (params: {
    category: string;
    context: string;
    tone: string;
    believability: number;
  }) => Promise<{
    excuse: string;
    category: any;
    tone: any;
    believability: number;
  }>;
}

export default function GeneratePage({ onGenerate }: GeneratePageProps) {
  const [, setLocation] = useLocation();

  return (
    <motion.div 
      className="p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <ExcuseGenerator
        onGenerate={onGenerate}
        onSave={(excuse) => {
          console.log("Saved to favorites:", excuse);
        }}
        onGenerateProof={() => {
          setLocation("/proofs");
        }}
      />
    </motion.div>
  );
}
