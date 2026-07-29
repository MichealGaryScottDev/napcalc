"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";

interface NapSuggestion {
  duration: number;
  type: string;
  benefits: string;
  bestFor: string;
}

const napData: NapSuggestion[] = [
  {
    duration: 10,
    type: "Power Nap",
    benefits: "Quick energy boost, improved alertness",
    bestFor: "Busy schedules, mid-afternoon slumps",
  },
  {
    duration: 20,
    type: "Recovery Nap",
    benefits: "Enhanced focus, reduced fatigue",
    bestFor: "Post-workout recovery, study breaks",
  },
  {
    duration: 30,
    type: "Extended Power Nap",
    benefits: "Memory consolidation, creativity boost",
    bestFor: "Learning retention, creative work",
  },
  {
    duration: 60,
    type: "Slow-Wave Sleep Nap",
    benefits: "Physical restoration, immune support",
    bestFor: "Sleep debt recovery, illness recovery",
  },
  {
    duration: 90,
    type: "Full Cycle Nap",
    benefits: "Complete sleep cycle, enhanced learning, emotional balance",
    bestFor: "Major sleep deficit, complex problem-solving",
  },
];

const caffeineNapData: NapSuggestion[] = [
  {
    duration: 20,
    type: "Caffeine Nap",
    benefits: "Maximum alertness from combined caffeine + nap",
    bestFor: "Long drives, night shifts, critical focus needs",
  },
];

export function Calculator() {
  const [timeAvailable, setTimeAvailable] = useState<string>("");
  const [sleepDebt, setSleepDebt] = useState<string>("moderate");
  const [goal, setGoal] = useState<string>("energy");
  const [caffeineMode, setCaffeineMode] = useState<boolean>(false);
  const [suggestions, setSuggestions] = useState<NapSuggestion[]>([]);

  const calculateNaps = () => {
    const minutes = parseInt(timeAvailable);
    if (isNaN(minutes) || minutes < 10) {
      setSuggestions([]);
      return;
    }

    if (caffeineMode) {
      if (minutes >= 20) {
        setSuggestions(caffeineNapData);
      } else {
        setSuggestions([]);
      }
      return;
    }

    let filtered = napData.filter((nap) => nap.duration <= minutes);

    // Prioritize based on goal and sleep debt
    if (goal === "energy" && sleepDebt === "low") {
      filtered = filtered.filter((nap) => nap.duration <= 30);
    } else if (goal === "recovery" || sleepDebt === "high") {
      filtered = filtered.filter((nap) => nap.duration >= 30);
    } else if (goal === "learning") {
      filtered = filtered.filter((nap) => nap.duration >= 60);
    }

    // Sort by duration descending for best results
    filtered.sort((a, b) => b.duration - a.duration);

    setSuggestions(filtered.slice(0, 3));
  };

  useEffect(() => {
    if (timeAvailable) {
      calculateNaps();
    }
  }, [timeAvailable, sleepDebt, goal, caffeineMode]);

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8">
      <Card className="p-6">
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="time">Time Available (minutes)</Label>
            <Input
              id="time"
              type="number"
              min="10"
              max="120"
              placeholder="e.g., 30"
              value={timeAvailable}
              onChange={(e) => setTimeAvailable(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="debt">Current Sleep Debt</Label>
            <select
              id="debt"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              value={sleepDebt}
              onChange={(e) => {
                setSleepDebt(e.target.value);
                setSuggestions([]);
              }}
            >
              <option value="low">Low - Well rested</option>
              <option value="moderate">Moderate - Slightly tired</option>
              <option value="high">High - Very tired</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="goal">Primary Goal</Label>
            <select
              id="goal"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              value={goal}
              onChange={(e) => {
                setGoal(e.target.value);
                setSuggestions([]);
              }}
            >
              <option value="energy">Quick Energy Boost</option>
              <option value="recovery">Physical Recovery</option>
              <option value="learning">Memory & Learning</option>
              <option value="general">General Refresh</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="caffeine"
              checked={caffeineMode}
              onChange={(e) => {
                setCaffeineMode(e.target.checked);
                setSuggestions([]);
              }}
            />
            <Label
              htmlFor="caffeine"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Caffeine Nap Mode (drink coffee before 20min nap)
            </Label>
          </div>

          <Button onClick={calculateNaps} className="w-full">
            Calculate Optimal Nap
          </Button>
        </div>
      </Card>

      {suggestions.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Recommended Naps</h2>
          {suggestions.map((nap, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold">{nap.type}</h3>
                  <Badge className="mt-2">{nap.duration} minutes</Badge>
                </div>
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>
                  <strong>Benefits:</strong> {nap.benefits}
                </p>
                <p>
                  <strong>Best for:</strong> {nap.bestFor}
                </p>
              </div>
            </Card>
          ))}

          <Card className="p-6 bg-muted/50">
            <h3 className="font-semibold mb-2">Pro Tips</h3>
            <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
              <li>Set an alarm to avoid oversleeping</li>
              <li>Nap in a cool, dark, quiet environment</li>
              <li>Best nap window: 1-3 PM for most people</li>
              <li>Avoid naps after 4 PM to protect nighttime sleep</li>
              {caffeineMode && (
                <li className="text-primary font-medium">
                  Drink coffee/tea immediately before your 20-minute nap — caffeine kicks in as you wake!
                </li>
              )}
            </ul>
          </Card>
        </div>
      )}

      {timeAvailable && suggestions.length === 0 && (
        <Card className="p-6 text-center text-muted-foreground">
          <p>
            {caffeineMode
              ? "Caffeine naps require at least 20 minutes. Try adjusting your available time."
              : "No suitable naps found. Try adjusting your available time or preferences."}
          </p>
        </Card>
      )}
    </div>
  );
}