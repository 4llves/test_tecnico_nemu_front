import { Journey, GroupedJourney } from "@/types/types";
import { processJourneys } from "@/lib/journeyProcessor";

export interface PaginationInfo {
  limit: number;
  offset: number;
  total: number;
  returned: number;
}

export interface JourneysResponse {
  data: GroupedJourney[];
  pagination: PaginationInfo;
}

//GET /journeys with limit and offset
export async function getJourneys(limit: number = 10, offset: number = 0): Promise<JourneysResponse> {
  try {
    const url = new URL("http://localhost:3000/journeys");
    url.searchParams.append("limit", limit.toString());
    url.searchParams.append("offset", offset.toString());

    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    const data = await response.json();
    
    // Garantir que data é um array
    const journeys: Journey[] = Array.isArray(data.data) ? data.data : data.journeys || [];
    
    // Processar as jornadas com as regras de agrupamento
    const processedJourneys = processJourneys(journeys);
    
    return {
      data: processedJourneys,
      pagination: data.pagination || {
        limit,
        offset,
        total: processedJourneys.length,
        returned: processedJourneys.length,
      },
    };
  } catch (error) {
    console.error("Erro ao buscar jornadas:", error);
    throw error;
  }
}
