from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
from io import BytesIO
import re
from datetime import datetime

app = FastAPI(title="Procesador de Indicadores Excel")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
  
def make_serializable(obj):
    """Convierte Timestamp y otros objetos no-JSON a string"""
    if isinstance(obj, pd.Timestamp):
        return obj.isoformat()
    if isinstance(obj, (pd.Timedelta, datetime)):
        return str(obj)
    if pd.isna(obj):
        return None
    return obj


@app.post("/upload-excel/")
async def upload_excel(file: UploadFile = File(...)):
    if not file.filename.lower().endswith(('.xlsx', '.xls')):
        raise HTTPException(400, "Solo se permiten archivos Excel (.xlsx / .xls)")

    try:
        contents = await file.read()
        excel_file = BytesIO(contents)

        # Leer metadatos (D7 y D9) - asumiendo primera hoja
        df_meta = pd.read_excel(excel_file, header=None, nrows=10)
        indicator_name = str(df_meta.iloc[6, 3]).strip() if pd.notna(df_meta.iloc[6, 3]) else "Sin nombre"
        cutoff_raw = df_meta.iloc[8, 3]
        cutoff_date = str(cutoff_raw).strip() if pd.notna(cutoff_raw) else "Sin fecha"

        # Resetear el buffer para leer la tabla
        excel_file.seek(0)

        # Leer la tabla real
        df = pd.read_excel(
            excel_file,
            sheet_name="Detalle_Ate",
            skiprows=9,
            engine="openpyxl"
        )

        # Columnas que nos interesan
        # desired = [
        #     "DNI o CNV", "Nombres", "Ape_Paterno", "Ape_Materno",
        #     "Fec_Nac", "EESS_Nacimiento", "NomApellMadre", "DNIMadre",
        #     "Celular", "Estado"
        # ]
                
        # available = [col for col in desired if col in df.columns]
        #df_filtered = df[available].copy()
        df_filtered = df.copy()

        # Convertir Estado a entero si es posible
        if "Estado" in df_filtered.columns:
            df_filtered["Estado"] = pd.to_numeric(
                df_filtered["Estado"], errors='coerce'
            ).fillna(0).astype(int)

        # Hacer todo serializable a JSON
        data_clean = [
            {k: make_serializable(v) for k, v in row.items()}
            for row in df_filtered.to_dict(orient="records")
        ]

        # Calcular porcentaje de cumplimiento
        cumplimiento_porcentaje = 0.0
        if "Estado" in df_filtered.columns and len(df_filtered) > 0:
            cumplen = (df_filtered["Estado"] == 1).sum()
            cumplimiento_porcentaje = round((cumplen / len(df_filtered)) * 100, 1)

        # Limpiar nombre de archivo
        clean_filename = re.sub(r'\s*\(\d+\)\s*$', '', file.filename).strip()

        return {
            "filename": clean_filename,
            "indicator_name": indicator_name,
            "cutoff_date": cutoff_date,
            "upload_time": datetime.utcnow().isoformat(),
            "total_rows": len(data_clean),
            "cumplimiento_porcentaje": cumplimiento_porcentaje,
            "columns": list(df_filtered.columns),
            "data": data_clean
        }

    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(400, f"Error al procesar el Excel: {str(e)}")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)