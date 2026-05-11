from pydantic import BaseModel
from datetime import date

class InvoiceBase(BaseModel):
    fecha_emision: date
    valor_total: float

class InvoiceCreate(InvoiceBase):
    pass

class InvoiceResponse(InvoiceBase):
    id: int
    class Config:
        from_attributes = True