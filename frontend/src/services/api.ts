import { httpClient } from "./httpClient";
import type { AnalyzeEmailPayload, EmailAnalysisResult } from "../types/classifier";

export async function analyzeEmail(
  payload: AnalyzeEmailPayload
): Promise<EmailAnalysisResult> {
  const formData = new FormData();

  if (payload.text) {
    formData.append("text", payload.text);
  }

  if (payload.file) {
    formData.append("file", payload.file);
  }

  const { data } = await httpClient.post<EmailAnalysisResult>(
    "/analyze",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return data;
}