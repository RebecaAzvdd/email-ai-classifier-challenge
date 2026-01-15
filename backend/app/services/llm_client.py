class LLMClient:
    @staticmethod
    def classify(text: str) -> str:
        """
        Simula ou utiliza um modelo de linguagem para classificação.
        Pode ser substituído futuramente por OpenAI, HuggingFace, etc.
        """
        text_lower = text.lower()

        if "obrigado" in text_lower or "agradeço" in text_lower:
            return "Improdutivo"

        return "Produtivo"

    @staticmethod
    def generate_reply(category: str) -> str:
        if category == "Produtivo":
            return (
                "Olá! Recebemos sua mensagem e ela já está sendo analisada. "
                "Em breve retornaremos com mais informações."
            )

        return (
            "Olá! Agradecemos seu contato. "
            "Ficamos à disposição caso precise de algo."
        )
