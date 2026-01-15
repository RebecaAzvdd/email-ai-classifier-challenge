from fastapi import UploadFile


class EmailReaderService:
    """
    Serviço responsável por extrair o texto do email,
    seja via texto direto ou via upload de arquivo.
    """
    @staticmethod
    async def read(file: UploadFile | None, text: str | None) -> str:
        has_file = file is not None and file.filename not in (None, "")
        has_text = text is not None and text.strip() != ""

        if not has_file and not has_text:
            raise ValueError("É necessário enviar um texto ou um arquivo.")

        if has_text:
            return text.strip()

        if has_file:
            if not file.filename.endswith(".txt"):
                raise ValueError("Apenas arquivos .txt são suportados.")

            content = await file.read()
            if not content:
                raise ValueError("O arquivo enviado está vazio.")

            return content.decode("utf-8").strip()

        raise ValueError("Entrada inválida.")