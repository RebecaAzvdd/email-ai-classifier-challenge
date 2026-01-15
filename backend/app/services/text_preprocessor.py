import re
import unicodedata

STOPWORDS = {
    "de", "do", "da", "e", "o", "a", "um", "uma", "para", "por", "com"
}

class TextPreprocessor:
    @staticmethod
    def preprocess(text: str) -> str:
        text = unicodedata.normalize("NFKD", text)
        text = "".join(c for c in text if not unicodedata.combining(c))

        text = text.lower()

        text = re.sub(r"[^\w\s]", "", text)

        tokens = text.split()
        tokens = [t for t in tokens if t not in STOPWORDS]

        return " ".join(tokens)
