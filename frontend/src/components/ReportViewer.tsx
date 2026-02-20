import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getSortedRowModel,
  SortingState,
} from "@tanstack/react-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type ReportData = {
  indicator_name: string;
  cutoff_date: string;
  total_rows: number;
  cumplimiento_porcentaje: number;
  columns: string[];
  data: any[];
};

interface ReportViewerProps {
  report: ReportData | null;
}

export function ReportViewer({ report }: ReportViewerProps) {
  const [showOnlyIncumplidos, setShowOnlyIncumplidos] = useState(false);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(25);

  if (!report) {
    return (
      <p className="text-center text-muted-foreground py-10">
        No hay reporte cargado
      </p>
    );
  }

  // 1. Aplicar filtro de incumplidos
  let filteredData = report.data;
  if (showOnlyIncumplidos) {
    filteredData = report.data.filter((row) => row.Estado === 0);
  }

  // 2. Calcular paginación manual (esto es lo que faltaba)
  const startRow = pageIndex * pageSize;
  const endRow = startRow + pageSize;
  const paginatedData = filteredData.slice(startRow, endRow);

  // 3. Número total de páginas
  const pageCount = Math.ceil(filteredData.length / pageSize);

  const columns: ColumnDef<any>[] = [
    { accessorKey: "DNI o CNV", header: "DNI / CNV" },
    { accessorKey: "Nombres", header: "Nombres" },
    { accessorKey: "Ape_Paterno", header: "Ape. Paterno" },
    { accessorKey: "Ape_Materno", header: "Ape. Materno" },
    { accessorKey: "Fec_Nac", header: "Fec. Nac." },
    { accessorKey: "EESS_Nacimiento", header: "EESS Nacimiento" },
    { accessorKey: "NomApellMadre", header: "Nombre y Apellido Madre" },
    { accessorKey: "DNIMadre", header: "DNI Madre" },
    { accessorKey: "Celular", header: "Celular" },
    {
      accessorKey: "Estado",
      header: "Cumple",
      cell: ({ row }) => {
        const value = row.getValue("Estado");
        return (
          <Badge variant={value === 1 ? "default" : "destructive"}>
            {value === 1 ? "Sí" : "No"}
          </Badge>
        );
      },
    },
  ];

  const table = useReactTable({
    data: paginatedData,
    columns,
    state: {
      sorting,
      pagination: { pageIndex, pageSize },
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    manualPagination: true,
    pageCount,
  });

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{report.indicator_name}</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Fecha de corte</p>
            <p className="text-lg font-medium">{report.cutoff_date || "—"}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Registros totales</p>
            <p className="text-lg font-medium">{report.total_rows}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">% Cumplimiento</p>
            <p className="text-lg font-medium">
              {report.cumplimiento_porcentaje}%
            </p>
          </div>
          <div className="flex items-end">
            <Button
              variant={showOnlyIncumplidos ? "default" : "outline"}
              onClick={() => {
                setShowOnlyIncumplidos(!showOnlyIncumplidos);
                setPageIndex(0); // resetear a primera página al cambiar filtro
              }}
            >
              {showOnlyIncumplidos ? "Mostrar todos" : "Solo incumplidos"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Controles de paginación arriba */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">
            Filas por página:
          </span>
          <Select
            value={pageSize.toString()}
            onValueChange={(value) => {
              setPageSize(Number(value));
              setPageIndex(0);
            }}
          >
            <SelectTrigger className="w-20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[10, 25, 50, 100, filteredData.length].map((size) => (
                <SelectItem key={size} value={size.toString()}>
                  {size === filteredData.length ? "Todos" : size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPageIndex(0)}
            disabled={pageIndex === 0}
          >
            Primera
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPageIndex((old) => Math.max(old - 1, 0))}
            disabled={pageIndex === 0}
          >
            Anterior
          </Button>

          <span className="text-sm">
            Página {pageIndex + 1} de {pageCount || 1}
          </span>

          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              setPageIndex((old) => Math.min(old + 1, pageCount - 1))
            }
            disabled={pageIndex >= pageCount - 1}
          >
            Siguiente
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPageIndex(pageCount - 1)}
            disabled={pageIndex >= pageCount - 1}
          >
            Última
          </Button>
        </div>
      </div>

      {/* Tabla */}
      <div className="rounded-md border overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className="whitespace-nowrap">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody className="divide-y divide-border">
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  className={cn(
                    row.original.Obs_General === 0
                      ? "bg-red-950/70 hover:bg-red-950/90 border-l-4 border-l-red-500"
                      : "",
                  )}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-32 text-center"
                >
                  No hay resultados.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Información de paginación abajo */}
      <div className="text-sm text-muted-foreground text-center">
        Mostrando {startRow + 1}–{Math.min(endRow, filteredData.length)} de{" "}
        {filteredData.length} registros
      </div>
    </div>
  );
}
