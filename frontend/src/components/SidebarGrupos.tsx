"use client"

import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Menu } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { cn } from "@/lib/utils"
import { GRUPOS, Grupo, SubGrupo } from "@/data/gruposColumnas"

interface SidebarGruposProps {
  selectedGrupos: Set<string>
  onToggleGrupo: (grupoId: string) => void
  onReset: () => void
  isCollapsed: boolean
  onToggleCollapse: () => void
}

export function SidebarGrupos({
  selectedGrupos,
  onToggleGrupo,
  onReset,
  isCollapsed,
  onToggleCollapse,
}: SidebarGruposProps) {
  return (
    <>
      {/* Botón hamburguesa en móvil */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 lg:hidden"
        onClick={onToggleCollapse}
      >
        <Menu className="h-6 w-6" />
      </Button>

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-72 bg-background border-r transform transition-transform duration-300 lg:translate-x-0 lg:relative lg:w-72",
          isCollapsed ? "-translate-x-full" : "translate-x-0"
        )}
      >
        <div className="flex flex-col h-full">
          <div className="p-4 border-b flex items-center justify-between">
            <h2 className="text-lg font-semibold">Grupos de columnas</h2>
            <Button variant="ghost" size="sm" onClick={onReset}>
              Resetear
            </Button>
          </div>

          <ScrollArea className="flex-1 px-3 py-4">
            <div className="space-y-4">
              {GRUPOS.map((grupo) => (
                <div key={grupo.id} className="space-y-2">
                  {grupo.subgrupos ? (
                    // Grupo con subgrupos (Accordion)
                    <Accordion type="single" collapsible>
                      <AccordionItem value={grupo.id} className="border-none">
                        <AccordionTrigger className="hover:no-underline py-2">
                          <div className="flex items-center gap-3">
                            <grupo.icon className="h-5 w-5 text-muted-foreground" />
                            <span className="font-medium">{grupo.label}</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pb-2 pl-8 space-y-2">
                          {grupo.subgrupos.map((sub) => (
                            <div key={sub.id} className="flex items-center space-x-2">
                              <Checkbox
                                id={sub.id}
                                checked={selectedGrupos.has(sub.id)}
                                onCheckedChange={() => onToggleGrupo(sub.id)}
                              />
                              <Label
                                htmlFor={sub.id}
                                className="text-sm cursor-pointer hover:text-foreground"
                              >
                                {sub.label}
                              </Label>
                            </div>
                          ))}
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  ) : (
                    // Grupo simple (checkbox directo)
                    <div className="flex items-center space-x-2 py-2">
                      <Checkbox
                        id={grupo.id}
                        checked={selectedGrupos.has(grupo.id)}
                        onCheckedChange={() => onToggleGrupo(grupo.id)}
                      />
                      <Label
                        htmlFor={grupo.id}
                        className="flex items-center gap-3 cursor-pointer hover:text-foreground"
                      >
                        <grupo.icon className="h-5 w-5 text-muted-foreground" />
                        <span>{grupo.label}</span>
                      </Label>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>

      {/* Overlay móvil cuando sidebar está abierto */}
      {!isCollapsed && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={onToggleCollapse}
        />
      )}
    </>
  )
}