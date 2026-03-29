"use client";

import { useState } from "react";
import { generateText } from "ai";
import { createDeepSeek } from "@ai-sdk/deepseek";

function getDeepSeekClient() {
  return createDeepSeek({
    apiKey: "sk-48987c1a1dc246ecb1b52a01647e8b16",
  });
}

export default function GriefGuidePage() {
  const [form, setForm] = useState({
    lossType: "",
    relationshipToLoss: "",
    timeSinceLoss: "",
    currentSymptoms: "",
    culturalContext: "",
    supportSystem: "",
    whatHasHelped: "",
    professionalSupport: "",
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");

    try {
      const { text } = await generateText({
        model: getDeepSeekClient()("deepseek-chat"),
        system: `You are a compassionate grief counselor and thanatology-informed guide. You specialize in helping people navigate grief in all its forms — death, divorce, job loss, miscarriage, health loss, and ambiguous loss. You draw from the Dual Process Model (Stroebe & Schut), Kübler-Ross stages (as a map, not a prescription), Meaning Reconstruction theory (Neimeyer), and continuing bonds research. Be warm, validating, and non-prescriptive. Never claim grief follows a linear path. Format output with clear markdown headers and structured sections.`,
        prompt: `Generate a comprehensive grief processing and life-after-loss support plan based on the following information:

**Type of Loss:** ${form.lossType || "Not specified"}
**Relationship to the Loss:** ${form.relationshipToLoss || "Not specified"}
**Time Since Loss:** ${form.timeSinceLoss || "Not specified"}
**Current Symptoms and Challenges:** ${form.currentSymptoms || "Not specified"}
**Cultural or Religious Context:** ${form.culturalContext || "Not specified"}
**Support System Available:** ${form.supportSystem || "Not specified"}
**What Has Helped and What Hasn't:** ${form.whatHasHelped || "Not specified"}
**Professional Support Already in Place:** ${form.professionalSupport || "Not specified"}

Please generate a complete grief support package including:

# Grief Processing & Life After Loss Guide

## 1. Loss Acknowledgment Statement
A validating, personal acknowledgment of the loss and what it means.

## 2. Grief Type & Framework Guide
What type of grief this is, and which frameworks best fit this situation.

## 3. Dual Process Model Navigation Tips
How to oscillate healthily between loss-oriented coping (confronting the pain) and restoration-oriented coping (building a new life). Practical strategies for each mode.

## 4. Kübler-Ross Stage Awareness
A non-linear map of common grief experiences — validating without prescribing a sequence.

## 5. Meaning-Making Exercises
Personalized exercises to help reconstruct meaning from the loss — drawing on the relationship, what was learned, and what endures.

## 6. Ritual Ideas (Personalized to the Relationship)
Specific, personalized ritual ideas for honoring the loss — from memorial practices to private rituals.

## 7. Anniversary & Milestone Preparation Plan
How to prepare emotionally for anniversaries, birthdays, holidays, and other triggering dates.

## 8. "New Normal" Navigation Guide
How to rebuild a sense of identity, routine, and purpose after a significant loss.

## 9. Warning Signs Requiring Professional Support
Specific symptoms (prolonged denial, self-harm ideation, complete withdrawal, etc.) that indicate it's time to seek professional help.

## 10. Resource Recommendations
Books, communities, helplines, and professional resources appropriate for this type of loss.

## 11. Ongoing Check-In Questions
Questions to ask yourself regularly to track healing without rushing it.
`,
      });
      setOutput(text);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen text-white"
      style={{ background: "linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 100%)" }}
    >
      <header className="border-b border-purple-500/20 px-6 py-5">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold text-purple-300">
            🕊️ Grief Processing & Life After Loss Guide
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            A compassionate guide for navigating grief and rebuilding after loss
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <form onSubmit={handleSubmit} className="space-y-6 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Type of Loss *
              </label>
              <select
                name="lossType"
                value={form.lossType}
                onChange={handleChange}
                required
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              >
                <option value="">Select type of loss</option>
                <option value="death of person">Death of a loved one</option>
                <option value="divorce">Divorce / Relationship breakup</option>
                <option value="job loss">Job loss / Career ending</option>
                <option value="miscarriage">Miscarriage / Fertility loss</option>
                <option value="health loss">Health loss / Chronic illness diagnosis</option>
                <option value="ambiguous loss">Ambiguous loss (missing, dementia, etc.)</option>
                <option value="other">Other significant loss</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Relationship to the Loss *
              </label>
              <input
                type="text"
                name="relationshipToLoss"
                value={form.relationshipToLoss}
                onChange={handleChange}
                required
                placeholder="e.g., Father passed away, marriage ended after 15 years"
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Time Since Loss *
              </label>
              <select
                name="timeSinceLoss"
                value={form.timeSinceLoss}
                onChange={handleChange}
                required
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              >
                <option value="">Select timeframe</option>
                <option value="days">Days</option>
                <option value="weeks">Weeks</option>
                <option value="1-6 months">1–6 months</option>
                <option value="6-12 months">6–12 months</option>
                <option value="1-3 years">1–3 years</option>
                <option value="3+ years">3+ years</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Professional Support
              </label>
              <select
                name="professionalSupport"
                value={form.professionalSupport}
                onChange={handleChange}
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              >
                <option value="">Select status</option>
                <option value="none">No professional support yet</option>
                <option value="therapist">Therapist / Counselor</option>
                <option value="support group">Support group</option>
                <option value="both">Therapist + Support group</option>
                <option value="past">Had support in the past</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Current Symptoms and Challenges *
              </label>
              <textarea
                name="currentSymptoms"
                value={form.currentSymptoms}
                onChange={handleChange}
                required
                rows={3}
                placeholder="How are you feeling? What are the hardest moments or symptoms you're experiencing?"
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Cultural or Religious Context
              </label>
              <textarea
                name="culturalContext"
                value={form.culturalContext}
                onChange={handleChange}
                rows={2}
                placeholder="Any cultural, spiritual, or religious traditions or frameworks that are important to you during grief?"
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Support System Available
              </label>
              <textarea
                name="supportSystem"
                value={form.supportSystem}
                onChange={handleChange}
                rows={2}
                placeholder="Who is in your support system? Family, friends, community, online groups?"
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                What Has Helped and What Hasn't
              </label>
              <textarea
                name="whatHasHelped"
                value={form.whatHasHelped}
                onChange={handleChange}
                rows={2}
                placeholder="Are there specific things that have brought comfort, or things that haven't helped?"
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors text-sm"
          >
            {loading ? "Generating Your Grief Support Guide..." : "Generate Grief Support Guide"}
          </button>
        </form>

        {error && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-500/50 rounded-lg text-red-300 text-sm">
            {error}
          </div>
        )}

        {output && (
          <div className="bg-gray-900/50 border border-purple-500/30 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-purple-300 mb-4">Your Grief Support Guide</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
