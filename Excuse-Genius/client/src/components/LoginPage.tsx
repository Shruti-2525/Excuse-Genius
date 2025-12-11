import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Shield, Clock, Sparkles, Bot, BrainCircuit } from "lucide-react";
import { motion } from "framer-motion";

export function LoginPage() {
  const features = [
    {
      icon: Zap,
      title: "AI-Powered Generation",
      description: "Context-aware excuses for any scenario",
    },
    {
      icon: Shield,
      title: "Proof Documents",
      description: "Generate supporting evidence",
    },
    {
      icon: Clock,
      title: "Excuse History",
      description: "Track and reuse past excuses",
    },
    {
      icon: Sparkles,
      title: "Smart Variations",
      description: "Never repeat the same excuse twice",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="min-h-screen flex relative overflow-hidden">
      <div className="ai-orb ai-orb-1" />
      <div className="ai-orb ai-orb-2" />
      
      <div className="hidden lg:flex lg:w-1/2 gradient-ai items-center justify-center p-12 relative">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div 
            className="absolute top-20 left-20 opacity-20"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <BrainCircuit className="w-32 h-32 text-primary" />
          </motion.div>
          <motion.div 
            className="absolute bottom-32 right-20 opacity-15"
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Bot className="w-24 h-24 text-secondary" />
          </motion.div>
        </div>
        
        <motion.div 
          className="max-w-md space-y-8 relative z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="space-y-4" variants={itemVariants}>
            <motion.div 
              className="flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
            >
              <motion.div 
                className="p-3 rounded-xl gradient-primary shadow-lg"
                animate={{ 
                  boxShadow: [
                    "0 0 20px rgba(139, 92, 246, 0.3)",
                    "0 0 40px rgba(139, 92, 246, 0.5)",
                    "0 0 20px rgba(139, 92, 246, 0.3)",
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="h-8 w-8 text-white" />
              </motion.div>
              <h1 className="font-heading text-4xl font-bold tracking-tight bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                ExcuseAI
              </h1>
            </motion.div>
            <p className="text-lg text-muted-foreground">
              The intelligent excuse generator that helps you craft believable, context-aware excuses for any situation.
            </p>
          </motion.div>
          
          <motion.div className="space-y-4" variants={containerVariants}>
            {features.map((feature, index) => (
              <motion.div 
                key={feature.title}
                className="flex items-center gap-4 p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50"
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.02, 
                  backgroundColor: "rgba(139, 92, 246, 0.1)",
                  transition: { duration: 0.2 }
                }}
              >
                <motion.div 
                  className="p-2.5 rounded-lg bg-primary/10 border border-primary/20"
                  whileHover={{ rotate: 5 }}
                >
                  <feature.icon className="h-5 w-5 text-primary" />
                </motion.div>
                <div>
                  <p className="font-medium">{feature.title}</p>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
      
      <div className="flex-1 flex items-center justify-center p-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full max-w-md"
        >
          <Card className="border-border/50 shadow-xl backdrop-blur-sm">
            <CardHeader className="space-y-1 text-center pb-2">
              <motion.div 
                className="lg:hidden mb-4 flex items-center justify-center gap-2"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
              >
                <div className="p-2 rounded-lg gradient-primary">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <h1 className="font-heading text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  ExcuseAI
                </h1>
              </motion.div>
              <CardTitle className="font-heading text-2xl">Welcome</CardTitle>
              <CardDescription>
                Sign in to start generating intelligent excuses
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <motion.div 
                className="flex flex-col items-center gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <p className="text-sm text-muted-foreground text-center">
                  Use your account to access your personalized excuse workspace
                </p>
                
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full"
                >
                  <Button 
                    className="w-full h-12 text-base gradient-primary border-0 shadow-lg"
                    onClick={() => window.location.href = '/api/login'}
                    data-testid="button-login"
                  >
                    <Sparkles className="mr-2 h-5 w-5" />
                    Sign In to Continue
                  </Button>
                </motion.div>

                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <Shield className="h-4 w-4" />
                  <span>Secure authentication powered by Replit</span>
                </div>
              </motion.div>
              
              <motion.div 
                className="pt-4 border-t border-border/50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <BrainCircuit className="h-4 w-4 text-primary" />
                  <span>Powered by GPT-5 AI</span>
                </div>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
