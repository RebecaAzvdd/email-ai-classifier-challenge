KEYWORDS_PRODUTIVO = [
    "status",
    "solicitação",
    "pedido",
    "andamento",
    "prazo",
    "retorno",
    "suporte",
    "problema",
    "chamado",
    "caso",
]

def reinforce_classification(text: str, ai_label: str) -> str:
    text_lower = text.lower()

    if any(keyword in text_lower for keyword in KEYWORDS_PRODUTIVO):
        return "Produtivo"

    if ai_label not in ["Produtivo", "Improdutivo"]:
        return "Produtivo" 

    return ai_label
