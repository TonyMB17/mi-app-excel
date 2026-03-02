"use client";

import { useMemo, useState } from "react";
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
import { cn } from "@/lib/utils";
import { SidebarGrupos } from "@/components/SidebarGrupos";
import { GRUPOS } from "@/data/gruposColumnas";

// Columnas que SIEMPRE se muestran (esenciales)
const COLUMNAS_ESENCIALES = [
  "DNI o CNV",
  "Nombres",
  "Ape_Paterno",
  "Ape_Materno",
  "Fec_Nac",
  "provincia ",
  "Distrito",
  "EESS_Nacimiento",
  "Obs_General", // o "Estado" según tu preferencia
] as const;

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

  // Selección inicial: menor + ubicación por defecto
  const [selectedGrupos, setSelectedGrupos] = useState<Set<string>>(
    new Set(["menor", "ubicacion"]),
  );

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  if (!report) {
    return (
      <p className="text-center text-muted-foreground py-10">
        No hay reporte cargado
      </p>
    );
  }

  // ───────────────────────────────────────────────
  // Columnas visibles: esenciales + seleccionadas
  // ───────────────────────────────────────────────
  const visibleColumns = useMemo(() => {
    const cols = new Set<string>(COLUMNAS_ESENCIALES);

    selectedGrupos.forEach((id) => {
      // Buscar en grupos principales
      const grupo = GRUPOS.find((g) => g.id === id);
      if (grupo) {
        grupo.columnas.forEach((c) => cols.add(c));
      }

      // Buscar en subgrupos
      for (const g of GRUPOS) {
        if (g.subgrupos) {
          const sub = g.subgrupos.find((s) => s.id === id);
          if (sub) {
            sub.columnas.forEach((c) => cols.add(c));
          }
        }
      }
    });

    return Array.from(cols);
  }, [selectedGrupos]);

  // ───────────────────────────────────────────────
  // Definición dinámica de columnas para TanStack Table
  // ───────────────────────────────────────────────
  const columns: ColumnDef<any>[] = useMemo(() => {
    return visibleColumns.map((col) => ({
      accessorKey: col,
      header: col.replace(/_/g, " "), // formato legible
      cell: ({ row }) => {
        const value = row.original[col];
        return <div className="truncate max-w-[220px]">{value ?? "—"}</div>;
      },
    }));
  }, [visibleColumns]);

  // ───────────────────────────────────────────────
  // Filtrado y paginación (tu lógica actual, solo actualizamos filteredData)
  // ───────────────────────────────────────────────
  let filteredData = report.data;
  if (showOnlyIncumplidos) {
    filteredData = report.data.filter((row) => row.Estado === 0);
  }

  const startRow = pageIndex * pageSize;
  const endRow = startRow + pageSize;
  const paginatedData = filteredData.slice(startRow, endRow);
  const pageCount = Math.ceil(filteredData.length / pageSize);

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
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <SidebarGrupos
        selectedGrupos={selectedGrupos}
        onToggleGrupo={(id) => {
          setSelectedGrupos((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
          });
        }}
        onReset={() => setSelectedGrupos(new Set(["menor", "ubicacion"]))}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      {/* Contenido principal */}
      <main
        className={cn(
          "flex-1 overflow-auto p-4 lg:p-6 transition-all duration-300",
          "px-3 sm:px-4 lg:px-6 py-4 lg:py-6",
          !isSidebarCollapsed && "lg:ml-100",
        )}
      >
        <Card className="mb-6">
          {/* <CardHeader>
            <CardTitle>{report.indicator_name}</CardTitle>
          </CardHeader> */}
          <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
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
                  setPageIndex(0);
                }}
              >
                {showOnlyIncumplidos ? "Mostrar todos" : "Solo incumplidos"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Controles de paginación */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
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
                      row.original.Estado === 0
                        ? "bg-destructive/15 hover:bg-destructive/25 dark:bg-destructive/25 dark:hover:bg-destructive/35 border-l-4 border-l-destructive text-foreground dark:text-destructive-foreground/90"
                        : "hover:bg-muted/50",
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
        <div className="text-sm text-muted-foreground text-center mt-4">
          Mostrando {startRow + 1}–{Math.min(endRow, filteredData.length)} de{" "}
          {filteredData.length} registros
        </div>
      </main>
    </div>
  );
}
