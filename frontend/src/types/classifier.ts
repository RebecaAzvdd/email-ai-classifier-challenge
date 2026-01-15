export type EmailAnalysisResult = {
  category: "Produtivo" | "Improdutivo";
  suggested_reply: string;
};

export type AnalyzeEmailPayload = {
  text?: string;
  file?: File;
};