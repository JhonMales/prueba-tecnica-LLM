import { useState, useEffect } from 'react';
import { Container, Typography, Box, Stack } from '@mui/material';
import axios from 'axios';
import type { Invoice } from './types';
import { InvoiceForm } from './components/InvoiceForm';
import { InvoiceResults } from './components/InvoiceResults';
import { InvoiceTable } from './components/InvoiceTable';

const API_URL = 'http://localhost:8000';

const App = () => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [lastResult, setLastResult] = useState<Invoice | null>(null);

  const fetchInvoices = async () => {
    try {
      const response = await axios.get<Invoice[]>(`${API_URL}/invoices`);
      setInvoices(response.data);
    } catch (err) {
      console.error("Error cargando historial", err);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  const handleUploadSuccess = (newInvoice: Invoice) => {
    setLastResult(newInvoice);
    fetchInvoices();
  };

  const handleDelete = async (id: number) => {
  if (window.confirm("¿Estás seguro de eliminar esta factura?")) {
    try {
      await axios.delete(`http://localhost:8000/invoices/${id}`);
      setInvoices(invoices.filter(inv => inv.id !== id));
    } catch {
      alert("No se pudo eliminar la factura");
    }
  }
};
  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Stack spacing={4}>
        <Box sx={{ textAlign:"center" }}>
          <Typography variant="h3" color="primary" gutterBottom sx={{ fontWeight:"800" }}>
            Extracción de datos de facturas con LLM
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Modelo gemini-3-flash
          </Typography>
        </Box>

        <InvoiceForm onUploadSuccess={handleUploadSuccess} />

        {lastResult && <InvoiceResults data={lastResult} />}

       <InvoiceTable invoices={invoices} onDelete={handleDelete} />
      </Stack>
    </Container>
  );
};

export default App;