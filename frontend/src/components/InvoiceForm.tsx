import { 
  useState, 
  type ChangeEvent 
} from 'react';
import { 
  Card, CardContent, Button, Typography, Box, 
  CircularProgress, Alert, Dialog, DialogContent 
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import axios from 'axios';
import type { Invoice } from '../types';

interface Props {
  onUploadSuccess: (data: Invoice) => void;
}

export const InvoiceForm = ({ onUploadSuccess }: Props) => {
  const [file, setFile] = useState<File | null>(null);
  const [openModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

const preview = file && file.type.startsWith('image/') 
    ? URL.createObjectURL(file) 
    : null;

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setFile(event.target.files[0]);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);

    setLoading(true);
    try {
      const response = await axios.post<Invoice>('http://localhost:8000/upload', formData);
      onUploadSuccess(response.data);
      setFile(null); 
    } catch {
      setError("Error al procesar el documento. Intenta con otro archivo.");
    } finally {
      setLoading(false);
    }
  };

  return (
<Card variant="outlined" sx={{ borderRadius: 3 }}>
      <CardContent sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="h6" gutterBottom>Cargar Factura</Typography>
        
        {preview && (
          <Box sx={{ mb: 2, display: 'flex', justifyContent: 'center' }}>
            <img 
              src={preview} 
              alt="Preview" 
              onClick={() => setOpenModal(true)} 
              style={{ 
                maxWidth: '100%', 
                maxHeight: '200px', 
                borderRadius: '8px',
                border: '1px solid #ddd',
                cursor: 'zoom-in', 
                transition: 'transform 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            />
          </Box>
        )}

        <Dialog 
          open={openModal} 
          onClose={() => setOpenModal(false)}
          maxWidth="md"
        >
          <DialogContent sx={{ p: 0, display: 'flex', justifyContent: 'center', bgcolor: 'black' }}>
            <img 
              src={preview || ''} 
              alt="Zoomed" 
              style={{ maxWidth: '100%', height: 'auto' }} 
              onClick={() => setOpenModal(false)} 
            />
          </DialogContent>
        </Dialog>

        <Button
          component="label"
          variant="contained"
          startIcon={<CloudUploadIcon />}
          sx={{ mb: 2 }}
        >
          {file ? 'Cambiar Archivo' : 'Seleccionar PDF o Imagen'}
          <input type="file" hidden accept="image/*,application/pdf" onChange={handleFileChange} />
        </Button>

        {file && (
          <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
            Listo para procesar: <strong>{file.name}</strong>
          </Typography>
        )}

        <Box sx={{ mt: 1 }}>
          <Button
            onClick={handleUpload}
            variant="outlined"
            disabled={!file || loading}
            fullWidth
            size="large"
          >
            {loading ? <CircularProgress size={24} /> : "Analizar con IA"}
          </Button>
        </Box>

        {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      </CardContent>
    </Card>
  );
};