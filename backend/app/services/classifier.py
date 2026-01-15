from app.services.llm_client import LLMClient
from app.services.classification_guard import reinforce_classification

class EmailClassifierService:
    @staticmethod
    def classify(text: str) -> str:
        ai_label = LLMClient.classify(text)
        return reinforce_classification(text, ai_label)
