from pydantic import BaseModel
from .enums import EmailCategory


class EmailAnalysisResult(BaseModel):
    category: EmailCategory
    suggested_reply: str
