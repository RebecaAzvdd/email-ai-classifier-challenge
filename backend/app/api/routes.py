from fastapi import APIRouter, UploadFile, Form, HTTPException, File
from app.services.email_reader import EmailReaderService
from app.services.text_preprocessor import TextPreprocessor
from app.services.classifier import EmailClassifierService
from app.services.responder import EmailResponderService
from app.services.classification_guard import reinforce_classification
from app.domain.models import EmailAnalysisResult

router = APIRouter()


@router.post(
    "/analyze",
    response_model=EmailAnalysisResult,
    summary="Analisa um email e sugere uma resposta automática",
    description=(
        "Você pode enviar um texto digitado ou fazer upload de um arquivo "
        "(.txt ou .pdf). Pelo menos um dos dois é obrigatório."
    ),
)
async def analyze_email(
    file: UploadFile | None = File(
        default=None,
        description="Arquivo de email (.txt ou .pdf) para análise",
    ),
    text: str | None = Form(
        default=None,
        description="Texto do email para análise",
    ),
):
    try:
        raw_text = await EmailReaderService.read(file, text)

        clean_text = TextPreprocessor.preprocess(raw_text)
        
        category = EmailClassifierService.classify(clean_text)

        reply = EmailResponderService.generate(category)


        return EmailAnalysisResult(
            category=category,
            suggested_reply=reply
        )

    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
