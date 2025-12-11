import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import {
  Briefcase,
  GraduationCap,
  Users,
  Home,
  AlertTriangle,
  Copy,
  RefreshCw,
  Star,
  FileText,
  Check,
  Sparkles,
  AlertCircle,
  BrainCircuit,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  { id: "work", label: "Work", icon: Briefcase },
  { id: "school", label: "School", icon: GraduationCap },
  { id: "social", label: "Social", icon: Users },
  { id: "family", label: "Family", icon: Home },
  { id: "emergency", label: "Emergency", icon: AlertTriangle },
] as const;

const tones = [
  { id: "professional", label: "Professional" },
  { id: "casual", label: "Casual" },
  { id: "urgent", label: "Urgent" },
  { id: "apologetic", label: "Apologetic" },
  { id: "emotional", label: "Emotional" },
] as const;

type Category = (typeof categories)[number]["id"];
type Tone = (typeof tones)[number]["id"];

interface ExcuseResult {
  excuse: string;
  category: Category;
  tone: Tone;
  believability: number;
}

interface ExcuseGeneratorProps {
  onGenerate: (params: {
    category: Category;
    context: string;
    tone: Tone;
    believability: number;
  }) => Promise<ExcuseResult>;
  onSave?: (excuse: ExcuseResult) => void;
  onGenerateProof?: (excuse: ExcuseResult) => void;
  similarExcuse?: string | null;
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-2 p-4">
      <motion.div 
        className="p-2 rounded-lg gradient-primary"
        animate={{ 
          boxShadow: [
            "0 0 10px rgba(139, 92, 246, 0.3)",
            "0 0 20px rgba(139, 92, 246, 0.5)",
            "0 0 10px rgba(139, 92, 246, 0.3)",
          ]
        }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <BrainCircuit className="h-5 w-5 text-white" />
      </motion.div>
      <div className="flex items-center gap-1">
        <span className="text-muted-foreground text-sm">AI is thinking</span>
        <div className="flex gap-1 ml-1">
          <motion.span 
            className="w-1.5 h-1.5 rounded-full bg-primary"
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0 }}
          />
          <motion.span 
            className="w-1.5 h-1.5 rounded-full bg-primary"
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
          />
          <motion.span 
            className="w-1.5 h-1.5 rounded-full bg-primary"
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
          />
        </div>
      </div>
    </div>
  );
}

export function ExcuseGenerator({
  onGenerate,
  onSave,
  onGenerateProof,
  similarExcuse,
}: ExcuseGeneratorProps) {
  const [category, setCategory] = useState<Category>("work");
  const [context, setContext] = useState("");
  const [tone, setTone] = useState<Tone>("professional");
  const [believability, setBelievability] = useState([70]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<ExcuseResult | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setResult(null);
    try {
      const excuse = await onGenerate({
        category,
        context,
        tone,
        believability: believability[0],
      });
      setResult(excuse);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result.excuse);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleRegenerate = () => {
    handleGenerate();
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <motion.div 
      className="max-w-3xl mx-auto space-y-6"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <motion.div 
        className="text-center space-y-2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <motion.div 
            className="p-2 rounded-lg gradient-primary"
            animate={{ 
              boxShadow: [
                "0 0 15px rgba(139, 92, 246, 0.3)",
                "0 0 25px rgba(139, 92, 246, 0.5)",
                "0 0 15px rgba(139, 92, 246, 0.3)",
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Sparkles className="h-6 w-6 text-white" />
          </motion.div>
        </div>
        <h1 className="font-heading text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
          Generate Excuse
        </h1>
        <p className="text-muted-foreground">
          Create a believable, context-aware excuse for any situation
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="border-border/50 backdrop-blur-sm overflow-visible">
          <CardHeader>
            <CardTitle className="font-heading text-xl flex items-center gap-2">
              <BrainCircuit className="h-5 w-5 text-primary" />
              Excuse Details
            </CardTitle>
            <CardDescription>
              Customize your excuse by selecting category, tone, and context
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Label className="flex items-center gap-2">
                Category
              </Label>
              <div className="grid grid-cols-5 gap-2">
                {categories.map((cat, index) => (
                  <motion.div
                    key={cat.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                  >
                    <Button
                      variant={category === cat.id ? "default" : "outline"}
                      className={`flex flex-col gap-1 h-auto py-3 w-full transition-all duration-200 ${
                        category === cat.id ? "gradient-primary border-0 shadow-lg shadow-primary/25" : ""
                      }`}
                      onClick={() => setCategory(cat.id)}
                      data-testid={`category-${cat.id}`}
                    >
                      <cat.icon className="h-5 w-5" />
                      <span className="text-xs">{cat.label}</span>
                    </Button>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div 
              className="space-y-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Label htmlFor="context">Situation Context</Label>
              <Textarea
                id="context"
                placeholder="Describe your situation... (e.g., I need to skip a meeting tomorrow because...)"
                value={context}
                onChange={(e) => setContext(e.target.value)}
                className="min-h-[100px] transition-all duration-200 focus:shadow-lg focus:shadow-primary/10"
                data-testid="input-context"
              />
            </motion.div>

            <motion.div 
              className="space-y-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Label>Tone</Label>
              <div className="flex flex-wrap gap-2">
                {tones.map((t, index) => (
                  <motion.div
                    key={t.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Badge
                      variant={tone === t.id ? "default" : "outline"}
                      className={`cursor-pointer px-4 py-1.5 transition-all duration-200 ${
                        tone === t.id ? "gradient-primary border-0 shadow-md" : ""
                      }`}
                      onClick={() => setTone(t.id)}
                      data-testid={`tone-${t.id}`}
                    >
                      {t.label}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              className="space-y-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center justify-between">
                <Label>Believability Level</Label>
                <motion.span 
                  className="text-sm font-medium text-primary"
                  key={believability[0]}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                >
                  {believability[0]}%
                </motion.span>
              </div>
              <Slider
                value={believability}
                onValueChange={setBelievability}
                max={100}
                step={5}
                className="w-full"
                data-testid="slider-believability"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Creative</span>
                <span>Highly Believable</span>
              </div>
            </motion.div>

            <AnimatePresence>
              {similarExcuse && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <Alert className="border-primary/30 bg-primary/5">
                    <AlertCircle className="h-4 w-4 text-primary" />
                    <AlertDescription>
                      You've used a similar excuse before. We'll generate a fresh variation for you.
                    </AlertDescription>
                  </Alert>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <Button
                className="w-full gradient-primary border-0 shadow-lg shadow-primary/25 transition-all duration-300"
                size="lg"
                onClick={handleGenerate}
                disabled={isGenerating || !context.trim()}
                data-testid="button-generate"
              >
                {isGenerating ? (
                  <motion.div 
                    className="flex items-center gap-2"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <BrainCircuit className="h-5 w-5" />
                    Generating...
                  </motion.div>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5 mr-2" />
                    Generate Excuse
                  </>
                )}
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>

      <AnimatePresence mode="wait">
        {isGenerating && !result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <Card className="border-primary/30 bg-gradient-to-r from-primary/5 to-secondary/5">
              <TypingIndicator />
            </Card>
          </motion.div>
        )}

        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ type: "spring", damping: 20 }}
          >
            <Card className="border-primary/30 overflow-visible">
              <CardHeader>
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <CardTitle className="font-heading text-xl flex items-center gap-2">
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      <Sparkles className="h-5 w-5 text-primary" />
                    </motion.div>
                    Your Excuse
                  </CardTitle>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="secondary" className="capitalize">{result.category}</Badge>
                    <Badge variant="outline" className="capitalize">{result.tone}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <motion.div 
                  className="p-4 bg-gradient-to-br from-muted to-muted/50 rounded-lg border border-border/50"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <p className="text-base leading-relaxed" data-testid="text-excuse-result">
                    {result.excuse}
                  </p>
                </motion.div>

                <motion.div 
                  className="flex items-center gap-2 flex-wrap"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Button
                    variant="outline"
                    onClick={handleCopy}
                    data-testid="button-copy"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 mr-2 text-green-500" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 mr-2" />
                        Copy
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleRegenerate}
                    data-testid="button-regenerate"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Regenerate
                  </Button>
                  {onSave && (
                    <Button
                      variant="outline"
                      onClick={() => onSave(result)}
                      data-testid="button-save-favorite"
                    >
                      <Star className="h-4 w-4 mr-2" />
                      Save
                    </Button>
                  )}
                  {onGenerateProof && (
                    <Button
                      variant="secondary"
                      className="gradient-primary border-0 text-white"
                      onClick={() => onGenerateProof(result)}
                      data-testid="button-generate-proof"
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      Generate Proof
                    </Button>
                  )}
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
