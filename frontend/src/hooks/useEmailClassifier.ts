import { useState } from "react";
import { analyzeEmail } from "../services/api";
import type { EmailAnalysisResult } from "../types/classifier";

export function useEmailClassifier() {
  const [result, setResult] = useState<EmailAnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function classify(payload: {
    text?: string;
    file?: File;
  }) {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await analyzeEmail(payload);
      setResult(data);
    } catch (err: any) {
      setError(
        err?.response?.data?.detail ||
          err.message ||
          "Erro inesperado"
      );
    } finally {
      setLoading(false);
    }
  }

  return {
    classify,
    result,
    loading,
    error,
  };
}
