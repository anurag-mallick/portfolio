"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Send, Terminal, Mail, MapPin, MessageSquare, Activity, FileText } from "lucide-react";

function SignalPulse() {
  return (
    <div className="relative flex items-center justify-center">
      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
        className="absolute w-8 h-8 rounded-full border border-primary/50"
      />
      <motion.div
        animate={{ scale: [1, 2, 1], opacity: [0.2, 0, 0.2] }}
        transition={{ duration: 2, delay: 0.5, repeat: Infinity, ease: "easeOut" }}
        className="absolute w-8 h-8 rounded-full border border-primary/30"
      />
      <Terminal size={14} className="relative z-10" />
    </div>
  );
}

function DataStream() {
  const [streams, setStreams] = useState<string[]>([]);
  
  useEffect(() => {
    const chars = "01ABCDEF";
    const generateStream = () => {
      let s = "";
      for(let i=0; i<20; i++) s += chars[Math.floor(Math.random() * chars.length)];
      return s;
    };
    setStreams(Array.from({ length: 8 }).map(generateStream));
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none opacity-[0.03] flex flex-wrap gap-12 p-12 overflow-hidden select-none font-mono text-[10px]">
      {streams.map((s, i) => (
        <motion.div
          key={i}
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 1000, opacity: [0, 1, 0] }}
          transition={{ duration: Math.random() * 10 + 10, repeat: Infinity, delay: Math.random() * 10 }}
          className="text-primary vertical-text"
          style={{ writingMode: 'vertical-rl' }}
        >
          {s}
        </motion.div>
      ))}
    </div>
  );
}

function SentimentAnalyzer({ message }: { message: string }) {
  const [sentiment, setSentiment] = useState<{ label: string; color: string; score: number }>({
    label: "Neutral",
    color: "text-muted-foreground",
    score: 0
  });

  useEffect(() => {
    if (!message.trim()) {
      setSentiment({ label: "Ready", color: "text-muted-foreground", score: 0 });
      return;
    }

    const positive = ["interested", "opportunity", "love", "great", "excellent", "project", "hiring", "collaboration"];
    const professional = ["system", "payroll", "ai", "enterprise", "integration", "workflow", "optimize", "scale"];
    const urgent = ["urgent", "soon", "asap", "immediate", "deadline"];

    const words = message.toLowerCase().split(/\s+/);
    const pCount = words.filter(w => positive.includes(w)).length;
    const profCount = words.filter(w => professional.includes(w)).length;
    const uCount = words.filter(w => urgent.includes(w)).length;

    if (uCount > 0) {
      setSentiment({ label: "Urgent Inquiry", color: "text-amber-500", score: 0.8 });
    } else if (profCount > 1 || (profCount > 0 && pCount > 0)) {
      setSentiment({ label: "High-Impact Professional", color: "text-primary", score: 1 });
    } else if (pCount > 0) {
      setSentiment({ label: "Positive Alignment", color: "text-green-500", score: 0.6 });
    } else {
      setSentiment({ label: "Neutral / Objective", color: "text-blue-400", score: 0.3 });
    }
  }, [message]);

  return (
    <div className="flex items-center justify-center gap-2 mt-2 px-3 py-2 min-h-[44px] rounded-lg bg-background/50 border border-border/50">
      <div className="flex gap-1 h-1.5 w-16 bg-white/5 rounded-full overflow-hidden">
        <motion.div 
          animate={{ width: `${sentiment.score * 100}%` }}
          className={cn("h-full", sentiment.color.replace("text-", "bg-"))} 
        />
      </div>
      <span className={cn("text-[10px] sm:text-xs font-bold uppercase tracking-widest", sentiment.color)}>
        AI Tone: {sentiment.label}
      </span>
      <Sparkles size={12} className={cn("animate-pulse", sentiment.color)} />
    </div>
  );
}

import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
    botcheck: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const [lastSubmitTime, setLastSubmitTime] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Rate limiting: 30 second cooldown
    const now = Date.now();
    if (now - lastSubmitTime < 30000) {
      alert("Slow down! Please wait a moment before sending another message.");
      return;
    }
    setLastSubmitTime(now);

    // Honeypot check
    if (formState.botcheck) {
      console.warn("Bot detected.");
      setIsSent(true); // Silently "success" to fool the bot
      return;
    }

    setIsSubmitting(true);

    try {
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

      if (!accessKey) {
        console.warn("Web3Forms Access Key not found. Using simulation.");
        await new Promise((resolve) => setTimeout(resolve, 1500));
      } else {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            ...formState,
            access_key: accessKey,
            subject: `New Portfolio Message from ${formState.name}`,
            from_name: "Anurag Mallick Portfolio",
          }),
        });

        const result = await response.json();
        if (!response.ok || !result.success)
          throw new Error(result.message || "Failed to send message");
      }

      setIsSent(true);
    } catch (error) {
      console.error("Error sending message:", error);
      alert(
        "Sorry, there was an error sending your message. Please try again later.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="theme-section bg-background relative overflow-hidden"
    >
      <DataStream />
      <div className="absolute inset-0 bg-primary/2 blur-[150px] rounded-full pointer-events-none" />

      <div className="theme-container relative z-10">
        <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-12">
              <div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2 text-primary font-mono text-xs mb-4"
                >
                  <SignalPulse /> ESTABLISH_CONNECTION
                </motion.div>
                <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tighter text-foreground mb-4 sm:mb-6">
                  Get in <span className="text-primary">Touch</span>
                </h2>
                <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-md">
                  Currently scaling global systems in Bangalore. Open for
                  collaborations, speaking engagements, or discussing the future
                  of AI in fintech.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4 group">
                  <div className="p-3 rounded-xl bg-primary/5 border border-border group-hover:border-primary/50 transition-all">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">
                      Email Interface
                    </p>
                    <p className="text-foreground font-medium">
                      anurag.mallick@iiml.org
                    </p>
                  </div>
                </div>

                 <div className="flex items-center gap-4 group">
                   <div className="p-3 rounded-xl bg-primary/5 border border-border group-hover:border-primary/50 transition-all">
                     <MapPin className="w-6 h-6 text-primary" />
                   </div>
                   <div>
                     <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">
                       Location
                     </p>
                     <p className="text-foreground font-medium">
                       Bangalore, India
                     </p>
                   </div>
                 </div>

                 <div className="flex items-center gap-4 group">
                   <div className="p-3 rounded-xl bg-primary/5 border border-border group-hover:border-primary/50 transition-all">
                     <FileText className="w-6 h-6 text-primary" />
                   </div>
                   <div>
                     <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">
                       Resume
                     </p>
                     <a
                       href="https://drive.google.com/file/d/1KmV8TzTGY9cDsypeo5xT9ZcNRcoKeg9F/view?usp=drive_link"
                       target="_blank"
                       rel="noopener noreferrer"
                       className="text-foreground font-medium hover:text-primary transition-colors"
                     >
                       Download PDF
                     </a>
                   </div>
                 </div>
              </div>
            </div>

            {/* Form Card */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="h-full"
              >
                <Card className="theme-card p-8 md:p-10 relative group h-full">
                  <AnimatePresence mode="wait">
                    {isSent ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center py-12"
                      >
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                          <MessageSquare className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold text-foreground mb-2">
                          Message Transmitted
                        </h3>
                        <p className="text-muted-foreground mb-8">
                          Thanks for reaching out. I&apos;ll get back to you
                          soon.
                        </p>
                        <Button
                          variant="outline"
                          onClick={() => setIsSent(false)}
                        >
                          Send Another Message
                        </Button>
                      </motion.div>
                    ) : (
                      <form
                        key="form"
                        onSubmit={handleSubmit}
                        className="space-y-6"
                      >
                        {/* Honeypot Field (Hidden from users) */}
                        <input
                          type="checkbox"
                          name="botcheck"
                          className="hidden"
                          style={{ display: "none" }}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              botcheck: e.target.checked ? "checked" : "",
                            })
                          }
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label htmlFor="contact-name" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">
                              Full Name
                            </label>
                            <input
                              id="contact-name"
                              type="text"
                              required
                              value={formState.name}
                              onChange={(e) =>
                                setFormState({
                                  ...formState,
                                  name: e.target.value,
                                })
                              }
                              placeholder="John Doe"
                              className="w-full bg-muted border border-border rounded-xl px-4 py-3 sm:py-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted-foreground/30 min-h-[44px] text-base"
                            />
                          </div>
                          <div className="space-y-2">
                            <label htmlFor="contact-email" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">
                              Email Address
                            </label>
                            <input
                              id="contact-email"
                              type="email"
                              required
                              value={formState.email}
                              onChange={(e) =>
                                setFormState({
                                  ...formState,
                                  email: e.target.value,
                                })
                              }
                              placeholder="john@example.com"
                              className="w-full bg-muted border border-border rounded-xl px-4 py-3 sm:py-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted-foreground/30 min-h-[44px] text-base"
                            />
                          </div>
                        </div>

                          <div className="space-y-2">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                              <label htmlFor="contact-message" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">
                                Message
                              </label>
                              <SentimentAnalyzer message={formState.message} />
                            </div>
                            <textarea
                              id="contact-message"
                              required
                              value={formState.message}
                              onChange={(e) =>
                                setFormState({
                                  ...formState,
                                  message: e.target.value,
                                })
                              }
                              placeholder="What's on your mind? (e.g., Let's discuss a payroll AI integration project...)"
                              rows={4}
                              className="w-full bg-muted border border-border rounded-xl px-4 py-3 sm:py-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none placeholder:text-muted-foreground/30 text-base"
                            />
                            {formState.message.length > 0 && formState.message.length < 20 && (
                              <p className="text-[10px] text-amber-500/70 font-medium ml-1">
                                Tip: Add more context for a personalized AI-generated reply.
                              </p>
                            )}
                          </div>

                        <Button
                          type="submit"
                          size="lg"
                          variant="neon"
                          className="w-full font-bold tracking-widest uppercase text-xs h-14"
                          isLoading={isSubmitting}
                        >
                          {!isSubmitting && <Send className="w-4 h-4 mr-2" />}
                          {isSubmitting ? "TRANSMITTING..." : "EXECUTE_SEND"}
                        </Button>
                      </form>
                    )}
                  </AnimatePresence>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
