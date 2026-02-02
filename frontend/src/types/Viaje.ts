import type { ReactNode } from "react";

export interface Viaje {
titulo: ReactNode;
estado_display: ReactNode;
plazas_ocupadas: ReactNode;
id: number;
name: string;
fecha_inicio: string;
fecha_fin: string;
}