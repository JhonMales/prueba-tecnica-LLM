import { Card, CardContent, Typography, Divider, Stack, Box, Chip } from '@mui/material';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import type{ Invoice } from '../types';

interface Props {
  data: Invoice;
}

export const InvoiceResults = ({ data }: Props) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 2
    }).format(amount);
  };

  return (
    <Card sx={{ 
      borderRadius: 3, 
      borderLeft: '6px solid #2e7d32',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
    }}>
      <CardContent>
        <Stack direction="row" sx={{ mb: 2, justifyContent:"space-between", alignItems:"center" }}>
          <Stack direction="row" spacing={1} sx={{alignItems:"center"}}>
            <ReceiptLongIcon color="success" />
            <Typography variant="h6" sx={{ fontWeight:"bold" }}>Extracción Exitosa</Typography>
          </Stack>
          <Chip label="Sincronizado con DB" color="success" variant="outlined" size="small" />
        </Stack>
        
        <Divider sx={{ mb: 2 }} />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
          <Typography color="text.secondary">Fecha Identificada:</Typography>
          <Typography sx={{ fontWeight:"500" }}>{data.fecha_emision}</Typography>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography color="text.secondary">Total Detectado:</Typography>
          <Typography variant="h5" color="primary.main" sx={{  fontWeight:"bold" }}>
            {formatCurrency(data.valor_total)}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};