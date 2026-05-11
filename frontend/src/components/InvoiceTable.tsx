import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, IconButton } from '@mui/material';
import type { Invoice } from '../types/index';
import DeleteIcon from '@mui/icons-material/Delete';

interface Props {
  invoices: Invoice[];
  onDelete: (id: number) => void;
}

export const InvoiceTable = ({ invoices, onDelete }: Props) => {
  return (
    <TableContainer component={Paper} sx={{ mt: 4, borderRadius: 3, overflow: 'hidden' }}>
      <Typography variant="h6" sx={{ p: 2, fontWeight: 'bold' }}>Historial de Facturas</Typography>
      <Table>
        <TableHead sx={{ bgcolor: '#f8f9fa' }}>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Fecha de Emisión</TableCell>
            <TableCell align="right">Valor Total</TableCell>
            <TableCell align="right">Acciones</TableCell> 
          </TableRow>
        </TableHead>
        <TableBody>
          {invoices.map((inv) => (
            <TableRow key={inv.id} hover>
              <TableCell>{inv.id}</TableCell>
              <TableCell>{inv.fecha_emision}</TableCell>
              <TableCell align="right">
                {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 2 }).format(inv.valor_total)}
              </TableCell>
              <TableCell align="right">
                <IconButton color="error" onClick={() => inv.id && onDelete(inv.id)}>
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
          {invoices.length === 0 && (
            <TableRow>
              <TableCell colSpan={4} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                No hay facturas registradas
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};