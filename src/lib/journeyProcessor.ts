import { Journey, ProcessedEvent, GroupedJourney } from '@/types/types';

export function processJourneys(journeys: Journey[]): GroupedJourney[] {
  // Agrupar jornadas por caminho
  const journeyMap = new Map<string, Journey[]>();

  journeys.forEach((journey) => {
    const sortedEvents = [...journey.events].sort((a, b) => {
      const dateA = a.created_at ? new Date(a.created_at).getTime() : 0;
      const dateB = b.created_at ? new Date(b.created_at).getTime() : 0;
      return dateA - dateB;
    });

    const processedEvents = removeDuplicateChannels(sortedEvents);
    const jornada_path = processedEvents.map((event) => event.channel).join(' > ');

    if (!journeyMap.has(jornada_path)) {
      journeyMap.set(jornada_path, []);
    }
    journeyMap.get(jornada_path)!.push(journey);
  });

  // Converter para array de jornadas agrupadas
  return Array.from(journeyMap.entries()).map(([jornada_path, journeyGroup]) => {
    const channels = jornada_path.split(' > ');
    const firstJourney = journeyGroup[0];
    const firstEvent = firstJourney.events[0];

    // Calcular métricas (simulado - você pode ajustar conforme sua lógica)
    const quantidade_jornadas = journeyGroup.length;
    const valor_total = quantidade_jornadas * 1000; // Exemplo
    const ticket_medio = valor_total / Math.max(quantidade_jornadas, 1);
    const vendas = quantidade_jornadas;
    const percentual_quantidade = (quantidade_jornadas / journeyGroup.length) * 100;

    // Calcular tempo de conversão
    let tempo_conversao_minutos = 0;
    if (firstJourney.events.length >= 2) {
      const firstEventDate = firstJourney.events[0].created_at;
      const lastEventDate = firstJourney.events[firstJourney.events.length - 1].created_at;
      
      if (firstEventDate && lastEventDate) {
        const firstDate = new Date(firstEventDate).getTime();
        const lastDate = new Date(lastEventDate).getTime();
        tempo_conversao_minutos = Math.floor((lastDate - firstDate) / 60000);
      }
    }

    return {
      session_id: firstJourney.session_id,
      jornada_path: channels,
      touchpoints: channels.length,
      campaign: firstEvent?.campaign || null,
      medium: firstEvent?.medium || null,
      content: firstEvent?.content || null,
      valor_total,
      ticket_medio,
      vendas,
      quantidade_jornadas,
      percentual_quantidade,
      tempo_conversao_minutos,
    };
  });
}

function removeDuplicateChannels(events: any[]): ProcessedEvent[] {
  if (events.length <= 2) {
    return events.filter(
      (event): event is ProcessedEvent =>
        event.channel !== null && event.created_at !== null
    );
  }

  const first = events[0];
  const last = events[events.length - 1];
  const middle = events.slice(1, -1);

  // Remover duplicatas no meio
  const seenChannels = new Set<string>();
  const processedMiddle = middle.filter((event) => {
    if (event.channel === null) return false;
    if (seenChannels.has(event.channel)) return false;
    seenChannels.add(event.channel);
    return true;
  });

  // Reconstruir: primeiro + meio processado + último
  const result = [first, ...processedMiddle, last].filter(
    (event): event is ProcessedEvent =>
      event.channel !== null && event.created_at !== null
  );

  return result;
}
