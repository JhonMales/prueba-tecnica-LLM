import google.generativeai as genai
import os
import json
import pypdfium2 as pdfium
from PIL import Image
from dotenv import load_dotenv

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

def extract_invoice_data(file_path: str):
    # Manejo de Formatos (Imagen o PDF)
    if file_path.lower().endswith(".pdf"):
        pdf = pdfium.PdfDocument(file_path)
        page = pdf[0]
        bitmap = page.render(scale=2)
        img = bitmap.to_pil()
    else:
        img = Image.open(file_path)

    # Promp para procesar las imagenes del Modelo
    model = genai.GenerativeModel('gemini-3-flash-preview')
    
    prompt = """
    Analiza esta factura y extrae la información en formato JSON estricto.
    No redondees la respuesta, dame el valor exacto proporcionado por la factura
    Campos requeridos:
    - "fecha_emision": en formato YYYY-MM-DD.
    - "valor_total": el monto total a pagar como número (float).
    
    Respuesta ejemplo:
    {"fecha_emision": "2024-05-20", "valor_total": 150.50}
    """

    # Llamada al LLM
    response = model.generate_content([prompt, img])
    
    # Limpieza y parseo de la respuesta
    try:
        # Eliminacion de bloques de código markdown ```json ... ```
        clean_text = response.text.strip().removeprefix("```json").removesuffix("```").strip()
        return json.loads(clean_text)
    except Exception as e:
        # Manejo de error e informacion del error
        print(f"Error parseando JSON de Gemini: {e}")
        return {"fecha_emision": None, "valor_total": 0.0}