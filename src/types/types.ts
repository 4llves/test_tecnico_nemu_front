export interface RawEvent {
  channel: string | null;
  campaign: string | null;
  medium: string | null;
  content: string | null;
  session_id: string | null;
  created_at: string | null;
}

export interface ProcessedEvent {
  channel: string;
  campaign: string | null;
  medium: string | null;
  content: string | null;
  created_at: string;
}

export interface Journey {
  session_id: string;
  events: RawEvent[];
  processed_events?: ProcessedEvent[];
}

export interface GroupedJourney {
  session_id: string;
  jornada_path: string[];
  touchpoints: number;
  campaign: string | null;
  medium: string | null;
  content: string | null;
  valor_total: number;
  ticket_medio: number;
  vendas: number;
  quantidade_jornadas: number;
  percentual_quantidade: number;
  tempo_conversao_minutos: number;
}
