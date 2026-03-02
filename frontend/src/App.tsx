import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ExcelUploader } from "@/components/ExcelUploader";
import { ReportViewer } from "@/components/ReportViewer";
import { ThemeToggle } from "@/components/ThemeToggle";

type ReportData = {
  /* el mismo tipo de antes */
};

function App() {
  const [report, setReport] = useState<ReportData | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="min-h-screen w-full px-3 sm:px-4 lg:px-6 py-6 lg:py-8 bg-background">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Visor de Indicadores Semanales
        </h1>

        {!report ? (
          <div className="max-w-2xl mx-auto">
            <ExcelUploader onReportLoaded={setReport} />
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h2 className="text-2xl font-semibold">
                {report.indicator_name}
              </h2>
              <Button variant="outline" onClick={() => setReport(null)}>
                Cargar otro reporte
              </Button>
            </div>
            <ReportViewer report={report} />
          </div>
        )}
      </div>
      {/* Botón flotante */}
      <ThemeToggle />
    </div>
  );
}

export default App;
