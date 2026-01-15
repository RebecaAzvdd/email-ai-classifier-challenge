import { useState } from "react";
import { useEmailClassifier } from "../../hooks/useEmailClassifier";

type Tab = "text" | "file";

export function ClassifierCard() {
  const [activeTab, setActiveTab] = useState<Tab>("text");
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const { classify, result, loading, error } = useEmailClassifier();

  function handleSubmit() {
    if (activeTab === "text" && !text.trim()) {
      return;
    }

    if (activeTab === "file" && !file) {
      return;
    }

    classify({
      text: activeTab === "text" ? text : undefined,
      file: activeTab === "file" ? file ?? undefined : undefined,
    });
  }

  return (
    <section className="flex justify-center px-4 py-20">
      <div className="w-full max-w-3xl rounded-2xl border border-white/10 bg-[#111] p-8 shadow-xl transition-all">
        <h2 className="text-2xl font-semibold text-white mb-1">
          Email Classifier
        </h2>
        <p className="text-sm text-gray-400 mb-6">
          Analise emails automaticamente com IA.
        </p>

        {/* Tabs */}
        <div className="flex gap-2 mb-4">
          {["text", "file"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as Tab)}
              className={`px-4 py-2 rounded-lg text-sm transition ${
                activeTab === tab
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {tab === "text" ? "Paste Text" : "Upload File"}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === "text" && (
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={6}
            placeholder="Cole o conteúdo do email aqui..."
            className="w-full mb-4 rounded-lg border border-white/10 bg-[#0a0a0a] p-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        )}

        {activeTab === "file" && (
          <label className="mb-4 flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-white/10 bg-[#0a0a0a] p-6 text-gray-400 text-sm hover:border-emerald-500/40 transition">
            <input
              type="file"
              accept=".txt,.pdf"
              className="hidden"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
            {file ? file.name : "Clique ou arraste um arquivo (.txt ou .pdf)"}
          </label>
        )}

        {/* Button */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full rounded-lg bg-emerald-500 py-3 font-medium text-black hover:bg-emerald-400 disabled:opacity-50 transition"
        >
          {loading ? "Analyzing..." : "Classify Email"}
        </button>

        {/* Error */}
        {error && (
          <div className="mt-4 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="mt-6 rounded-xl border border-white/10 bg-[#0a0a0a] p-6 animate-fade-in">
            <span className="inline-block mb-3 rounded-full bg-emerald-500/10 px-3 py-1 text-sm text-emerald-400">
              {result.category}
            </span>

            <p className="text-sm text-gray-300 mb-2">
              Suggested reply:
            </p>

            <p className="rounded-lg bg-[#111] p-4 text-sm text-white">
              {result.suggested_reply}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
