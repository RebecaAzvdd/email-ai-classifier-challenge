from app.services.llm_client import LLMClient


class EmailResponderService:
    @staticmethod
    def generate(category: str) -> str:
        return LLMClient.generate_reply(category)
