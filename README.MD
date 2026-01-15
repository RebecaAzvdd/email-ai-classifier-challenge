# Email AI Classifier

Aplicação web que utiliza **Inteligência Artificial e NLP** para **classificar emails automaticamente** como **Produtivos** ou **Improdutivos** e **sugerir respostas automáticas**, ajudando empresas a reduzir o tempo gasto com triagem manual de emails.

---

## Visão Geral

Empresas do setor financeiro lidam diariamente com um alto volume de emails, muitos deles repetitivos ou não acionáveis.
Esta aplicação automatiza a **leitura, análise e resposta inicial** desses emails, liberando tempo da equipe para atividades mais estratégicas.

### Funcionalidades principais:

* 📄 Upload de arquivos `.txt` ou `.pdf`
* ✍️ Inserção direta de texto do email
* 🤖 Classificação automática (Produtivo / Improdutivo)
* 💬 Sugestão de resposta automática baseada na classificação
* 🌐 Interface web simples e intuitiva
* ⚡ Backend rápido e escalável com FastAPI

---

## Como a Inteligência Artificial é utilizada

A aplicação utiliza uma abordagem híbrida de **Processamento de Linguagem Natural (NLP)** e **camada de IA desacoplada**, preparada para integração com LLMs (Large Language Models).

### Processamento de Texto (NLP)

* Normalização do texto
* Remoção de caracteres especiais
* Lowercasing
* Limpeza semântica básica
* Extração de palavras-chave relevantes

### Classificação

* Análise semântica do conteúdo do email
* Regras inteligentes baseadas em palavras-chave
* Camada de *guard rails* para reforçar decisões críticas
* Classificação final em:

  * **Produtivo**: requer ação ou resposta
  * **Improdutivo**: não requer ação imediata

### Geração de Resposta

* Respostas automáticas adequadas ao contexto da classificação
* Linguagem profissional e apropriada para empresas do setor financeiro

> **Observação:**
> A arquitetura foi projetada para permitir a fácil substituição da lógica atual por APIs externas como **OpenAI GPT** ou **Hugging Face Transformers**, sem impacto na interface ou nas rotas do backend.

---

## Requisitos

### Backend

* Python **3.10+**
* pip
* Virtualenv (recomendado)

### Frontend

* Node.js **18+**
* npm ou yarn

---

## Como executar o projeto localmente

### 1. Clonar o repositório

```bash
git clone https://github.com/seu-usuario/email-ai-classifier.git
cd email-ai-classifier
```

---

## Backend (FastAPI)

### 2️. Criar e ativar o ambiente virtual

```bash
cd backend
python -m venv venv
```

**Ativar o ambiente virtual:**

Windows:

```bash
venv\Scripts\activate
```

Linux / macOS:

```bash
source venv/bin/activate
```

---

### 3️. Instalar dependências

```bash
pip install -r requirements.txt
```

---

### 4️. Executar o servidor

```bash
uvicorn app.main:app --reload
```

Backend disponível em:

```
http://127.0.0.1:8000
```

Documentação Swagger:

```
http://127.0.0.1:8000/docs
```

---

## Frontend (React)

### 5️. Instalar dependências

```bash
cd ../frontend
npm install
```

---

### 6️. Executar o frontend

```bash
npm run dev
```

Frontend disponível em:

```
http://localhost:5173
```

---

## Integração Frontend ↔ Backend

O frontend se comunica com o backend via HTTP usando **Axios**, enviando:

* Texto digitado **OU**
* Arquivo `.txt` / `.pdf`

Endpoint principal:

```
POST /analyze
```

---

## Exemplo de resposta da API

```json
{
  "category": "Produtivo",
  "suggested_reply": "Olá! Recebemos sua mensagem e ela já está sendo analisada. Em breve retornaremos com mais informações."
}
```

---

## Possíveis melhorias futuras

* Integração com OpenAI / Hugging Face
* Score de confiança da classificação
* Histórico de emails analisados
* Autenticação de usuários
* Classificações adicionais (Urgente, Financeiro, Suporte, etc.)

---

## Autora

**Rebeca Pereira de Azevedo**
Desenvolvedora Full Stack
Projeto desenvolvido como desafio técnico com foco em **IA aplicada, arquitetura limpa e experiência do usuário**.

---
