from fastapi import FastAPI, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session
from .database import SessionLocal, Invoice
from .services import extract_invoice_data
import shutil
import os
from datetime import datetime 
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/upload")
async def upload_invoice(file: UploadFile = File(...), db: Session = Depends(get_db)):
    temp_path = f"temp_{file.filename}"
    
    # Guardar el archivo 
    try:
        with open(temp_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al guardar archivo temporal: {e}")

    try:
        # Extraer datos con la IA
        data = extract_invoice_data(temp_path)
        
        # Validación y Conversión de Fecha
        try:
            fecha_str = data.get("fecha_emision")
            fecha_obj = datetime.strptime(fecha_str, "%Y-%m-%d").date()
        except (ValueError, TypeError, KeyError):
            print(f"Advertencia: No se pudo parsear la fecha. Usando fecha actual.")
            fecha_obj = datetime.now().date()
        
        # Guardar en DB
        new_invoice = Invoice(
            fecha_emision=fecha_obj, 
            valor_total=data.get('valor_total', 0.0)
        )
        
        db.add(new_invoice)
        db.commit()
        db.refresh(new_invoice)
        
        return new_invoice

    except Exception as e:
        error_msg = str(e)
        print(f"ERROR CRÍTICO: {error_msg}")
        
        # Manejo del error de cuota 429
        if "429" in error_msg:
            raise HTTPException(status_code=429, detail="Limite alcanzado")
            
        raise HTTPException(status_code=500, detail=f"Error procesando factura: {error_msg}")
    
    finally:
        if os.path.exists(temp_path):
            try:
                os.remove(temp_path)
            except Exception as e:
                print(f"No se pudo borrar el temporal (Windows lo bloqueó): {e}")
                
@app.get("/invoices")
def get_invoices(db: Session = Depends(get_db)):
    # Consulta todos los registros de la tabla
    invoices = db.query(Invoice).all()
    return invoices

@app.delete("/invoices/{invoice_id}")
def delete_invoice(invoice_id: int, db: Session = Depends(get_db)):
    # Elimina un registro de la tabla invoices
    invoice = db.query(Invoice).filter(Invoice.id == invoice_id).first()
    if not invoice:
        raise HTTPException(status_code=404, detail="Factura no encontrada")
    
    db.delete(invoice)
    db.commit()
    return {"message": "Factura eliminada correctamente"}