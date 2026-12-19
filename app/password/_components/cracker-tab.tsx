"use client";

import { useState, useRef, useEffect } from "react";
import { Unlock, UploadCloud, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TabsContent } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { HASH_ALGORITHMS } from "@/lib/password/crack";
import { disposePasswordWorker, runPasswordCrack } from "@/lib/password/process";
import { OperationStatus } from "@/components/tool-kit/operation-status";
import { WorkerCancelledError } from "@/lib/workers/tool-worker";

interface CrackerTabProps {
  dbContent: string | null;
}

function getStartIndexForLength(length: number, charsetLength: number): bigint {
  const base = BigInt(charsetLength);
  let startIdx = BigInt(0);
  let maxForLength = base;
  for (let i = 1; i < length; i++) {
    startIdx += maxForLength;
    maxForLength *= base;
  }
  return startIdx;
}

function formatEstimatedTime(combinations: number, hashesPerSecond: number = 1_000_000): string {
  const seconds = combinations / hashesPerSecond;
  if (seconds < 1) return "Instantly";
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  const minutes = seconds / 60;
  if (minutes < 60) return `${Math.round(minutes)} minutes`;
  const hours = minutes / 60;
  if (hours < 24) return `${Math.round(hours)} hours`;
  const days = hours / 24;
  if (days < 365) return `${Math.round(days)} days`;
  const years = days / 365;
  if (years < 100) return `${Math.round(years)} years`;
  if (years < 1000) return `${Math.round(years / 100)} centuries`;
  return "Millions of years";
}

export function CrackerTab({ dbContent }: CrackerTabProps) {
  const [crackMode, setCrackMode] = useState<"dictionary" | "bruteforce">("dictionary");
  const [targetHash, setTargetHash] = useState("");
  const [crackAlgo, setCrackAlgo] = useState<string>(HASH_ALGORITHMS[0]);
  const [bruteCharset, setBruteCharset] = useState("abcdefghijklmnopqrstuvwxyz0123456789");
  const [bruteMinLen, setBruteMinLen] = useState([1]);
  
  const [crackResult, setCrackResult] = useState<string | null>(null);
  const [crackProgress, setCrackProgress] = useState(0);
  const [currentAttempt, setCurrentAttempt] = useState<string>("");
  const [isCracking, setIsCracking] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  
  const [customDictionary, setCustomDictionary] = useState<string | null>(null);
  const [customDictName, setCustomDictName] = useState<string | null>(null);

  useEffect(() => () => disposePasswordWorker(), []);

  const handleDictUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCustomDictName(file.name);
      const reader = new FileReader();
      reader.onload = (ev) => {
        setCustomDictionary(ev.target?.result as string);
      };
      reader.readAsText(file);
    }
  };

  const handleCrack = async () => {
    if (!targetHash) return;
    const targetClean = targetHash.trim().toLowerCase();
    if (!/^[0-9a-f]+$/.test(targetClean)) {
      setCrackResult("Error: Hash must be a valid hexadecimal string.");
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setIsCracking(true);
    setCrackResult(null);
    setCrackProgress(0);
    setCurrentAttempt("");

    try {
      const result = crackMode === "dictionary"
        ? await runPasswordCrack(
            {
              kind: "dictionary",
              algorithm: crackAlgo,
              targetHex: targetClean,
              words: customDictionary || dbContent || "",
            },
            {
              signal: controller.signal,
              onProgress: (info) => {
                setCrackProgress(Math.floor(info.progress * 100));
                if (info.message) setCurrentAttempt(info.message);
              },
            }
          )
        : await runPasswordCrack(
            {
              kind: "bruteforce",
              algorithm: crackAlgo,
              targetHex: targetClean,
              charset: bruteCharset,
              startIdx: Number(getStartIndexForLength(bruteMinLen[0], bruteCharset.length)),
              limit: Number(getStartIndexForLength(bruteMinLen[0], bruteCharset.length)) + 1_000_000_000,
              batchSize: 100_000,
            },
            {
              signal: controller.signal,
              onProgress: (info) => {
                setCrackProgress(Math.floor(info.progress * 100));
                if (info.message) setCurrentAttempt(info.message);
              },
            }
          );

      if (result.found) {
        setCrackResult(result.password);
        setCrackProgress(100);
      } else {
        setCrackResult("NOT_FOUND");
      }
    } catch (err) {
      if (err instanceof WorkerCancelledError || controller.signal.aborted) {
        setCrackResult(null);
      } else {
        setCrackResult(err instanceof Error ? `Error: ${err.message}` : "Error: Worker execution failed.");
      }
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
      setIsCracking(false);
    }
  };

  const stopCracking = () => {
    abortRef.current?.abort();
    setIsCracking(false);
  };

  return (
    <TabsContent value="cracker" className="m-0 p-6">
      <div className="max-w-3xl mx-auto w-full mt-4 space-y-6">
        <div className="text-center space-y-2 mb-8">
          <div className="mx-auto size-12 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mb-4">
            <Unlock className="size-6" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight">Offline Hash Cracker</h2>
          <p className="text-sm text-muted-foreground">Perform a dictionary attack using our local 10,000-word password database, or upload your own.</p>
        </div>

        <div className="bg-card border rounded-xl p-6 shadow-sm space-y-6">
          <div className="flex bg-muted/50 p-1 rounded-lg w-fit mx-auto mb-6">
            <button
              onClick={() => setCrackMode("dictionary")}
              className={cn("text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-md transition-all", crackMode === "dictionary" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground")}
            >
              Dictionary Attack
            </button>
            <button
              onClick={() => setCrackMode("bruteforce")}
              className={cn("text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-md transition-all", crackMode === "bruteforce" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground")}
            >
              Brute Force
            </button>
          </div>

          <div className="space-y-4">
            {crackMode === "dictionary" && (
              <div className="space-y-2 border border-dashed border-muted-foreground/30 rounded-xl p-4 flex flex-col items-center justify-center text-center bg-muted/5">
                <input type="file" accept=".txt" onChange={handleDictUpload} className="hidden" id="dict-upload" />
                <Label htmlFor="dict-upload" className="cursor-pointer flex flex-col items-center gap-2">
                  <div className="p-3 bg-primary/10 rounded-full text-primary">
                    <UploadCloud className="size-5" />
                  </div>
                  <div>
                    <span className="text-sm font-bold text-foreground hover:underline">Upload Custom Dictionary</span>
                    <p className="text-xs text-muted-foreground mt-1">
                      {customDictName ? `Loaded: ${customDictName}` : "Supports any .txt wordlist"}
                    </p>
                  </div>
                </Label>
              </div>
            )}
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Target Hash</Label>
              <input
                type="text"
                value={targetHash}
                onChange={(e) => setTargetHash(e.target.value)}
                placeholder="Paste any supported hash here..."
                className="w-full h-10 px-3 rounded-lg bg-background border border-muted/50 focus:border-primary/50 outline-none transition-all text-sm font-mono shadow-sm"
                disabled={isCracking}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Hash Algorithm</Label>
              <Select
                value={crackAlgo}
                onValueChange={(val) => setCrackAlgo(val)}
                disabled={isCracking}
              >
                <SelectTrigger className="w-full h-10 bg-background shadow-sm text-sm overflow-hidden">
                  <SelectValue placeholder="Select algorithm" />
                </SelectTrigger>
                <SelectContent className="w-[var(--radix-select-trigger-width)]">
                  {HASH_ALGORITHMS.map(algo => (
                    <SelectItem key={algo} value={algo}>{algo}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {crackMode === "bruteforce" && (
              <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Charset</Label>
                  <input
                    type="text"
                    value={bruteCharset}
                    onChange={(e) => setBruteCharset(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg bg-background border border-muted/50 focus:border-primary/50 outline-none transition-all text-sm font-mono shadow-sm"
                    disabled={isCracking}
                  />
                </div>
                <div className="space-y-4 pt-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Start Length</Label>
                    <span className="text-sm font-mono bg-muted px-2 py-0.5 rounded-md">{bruteMinLen[0]} chars</span>
                  </div>
                  <Slider
                    min={1}
                    max={12}
                    step={1}
                    value={bruteMinLen}
                    onValueChange={setBruteMinLen}
                    disabled={isCracking}
                  />
                  <div className="flex flex-col gap-2 pt-2 border-t text-[10px] text-muted-foreground mt-2">
                    <div className="flex justify-between items-center">
                      <span>Total Combinations:</span>
                      <span className="font-mono">{Math.pow(bruteCharset.length, bruteMinLen[0]).toLocaleString('en-US')}</span>
                    </div>
                    
                    <div className="space-y-1 mt-2">
                      <span className="font-bold uppercase tracking-wider text-[9px]">Big O Time Complexity</span>
                      
                      <div className="flex justify-between items-center">
                        <span>Best Case <span className="font-mono opacity-80">O(1)</span></span>
                        <span className="font-bold text-foreground">Instantly</span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span>Average Case <span className="font-mono opacity-80">O(Bᴸ / 2)</span></span>
                        <span className="font-bold text-foreground">{formatEstimatedTime(Math.pow(bruteCharset.length, bruteMinLen[0]) / 2)}</span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span>Worst Case <span className="font-mono opacity-80">O(Bᴸ)</span></span>
                        <span className="font-bold text-foreground">{formatEstimatedTime(Math.pow(bruteCharset.length, bruteMinLen[0]))}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-[9px] text-muted-foreground pt-1 text-center">B = Charset Size, L = Password Length. Limited to ~10 million guesses for browser demo.</p>
                </div>
              </div>
            )}
          </div>

          <div className="pt-2">
            {!isCracking ? (
              <Button
                variant="default"
                size="lg"
                className="w-full font-bold"
                onClick={handleCrack}
                disabled={!targetHash || (crackMode === "dictionary" && !dbContent)}
              >
                <Zap className="size-4 mr-2" />
                Start {crackMode === "dictionary" ? "Dictionary" : "Brute Force"} Attack
              </Button>
            ) : (
              <Button
                variant="destructive"
                size="lg"
                className="w-full font-bold"
                onClick={stopCracking}
              >
                Stop Attack
              </Button>
            )}
          </div>

          {isCracking && (
            <OperationStatus
              phase="processing"
              progress={crackProgress / 100}
              message={currentAttempt ? `Testing: ${currentAttempt}` : "Cracking in progress…"}
              onCancel={stopCracking}
            />
          )}

          {crackResult && (
            <div className={cn(
              "mt-6 p-4 rounded-xl border flex items-center justify-center animate-in zoom-in-95 duration-300",
              crackResult === "NOT_FOUND"
                ? "bg-destructive/10 border-destructive/20 text-destructive"
                : "bg-success/10 border-success/20 text-success"
            )}>
              <div className="text-center">
                <p className="text-xs font-bold uppercase tracking-widest mb-1 opacity-80">
                  {crackResult === "NOT_FOUND" ? "Result" : "Password Cracked!"}
                </p>
                <p className={cn(
                  "font-mono text-xl",
                  crackResult === "NOT_FOUND" ? "font-medium" : "font-bold select-all"
                )}>
                  {crackResult === "NOT_FOUND" ? "Not found in 10k dictionary." : crackResult}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </TabsContent>
  );
}
