import { useState } from 'react';
import axios from 'axios';
import { Upload, Loader2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type ReportData = {
  indicator_name: string;
  cutoff_date: string;
  filename: string;
  upload_time: string;
  total_rows: number;
  cumplimiento_porcentaje: number;
  columns: string[];
  data: any[];
};

interface ExcelUploaderProps {
  onReportLoaded: (report: ReportData) => void;
}

export function ExcelUploader({ onReportLoaded }: ExcelUploaderProps) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (!selectedFile.name.toLowerCase().endsWith('.xlsx') && 
          !selectedFile.name.toLowerCase().endsWith('.xls')) {
        setError('Solo se permiten archivos .xlsx o .xls');
        setFile(null);
        return;
      }
      setFile(selectedFile);
      setError(null);
      setSuccessMessage(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post('http://localhost:8000/upload-excel/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const reportData: ReportData = {
        indicator_name: response.data.indicator_name,
        cutoff_date: response.data.cutoff_date,
        filename: response.data.filename,
        upload_time: response.data.upload_time,
        total_rows: response.data.total_rows,
        cumplimiento_porcentaje: response.data.cumplimiento_porcentaje,
        columns: response.data.columns,
        data: response.data.data,
      };

      onReportLoaded(reportData);
      setSuccessMessage(`Reporte cargado: ${file.name}`);
      setFile(null); // Limpia el input después de éxito
    } catch (err: any) {
      console.error(err);
      const msg = err.response?.data?.detail || 'Error al subir el archivo. Intenta nuevamente.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardContent className="pt-6 space-y-6">
        <div className="space-y-2">
          <Label htmlFor="excel-file" className="text-lg font-medium">
            Subir reporte semanal (Excel)
          </Label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
            <Input
              id="excel-file"
              type="file"
              accept=".xlsx,.xls"
              onChange={handleFileChange}
              className="hidden"
            />
            <label
              htmlFor="excel-file"
              className="cursor-pointer flex flex-col items-center gap-2"
            >
              <Upload className="h-10 w-10 text-muted-foreground" />
              <div className="text-sm">
                {file ? (
                  <span className="font-medium text-primary">{file.name}</span>
                ) : (
                  <>
                    Arrastra y suelta tu archivo Excel aquí o{' '}
                    <span className="text-primary underline">selecciona desde tu equipo</span>
                  </>
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Solo .xlsx / .xls • Máximo recomendado: ~5 MB
              </p>
            </label>
          </div>
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {successMessage && (
          <Alert variant="default" className="bg-green-50 border-green-200">
            <Upload className="h-4 w-4 text-green-600" />
            <AlertTitle>Éxito</AlertTitle>
            <AlertDescription>{successMessage}</AlertDescription>
          </Alert>
        )}

        <div className="flex justify-center">
          <Button
            onClick={handleUpload}
            disabled={!file || loading}
            size="lg"
            className="min-w-[200px]"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Procesando...
              </>
            ) : (
              'Cargar Reporte'
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}