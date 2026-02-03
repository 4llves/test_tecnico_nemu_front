import { useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  ColumnDef,
} from '@tanstack/react-table';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { GroupedJourney } from '@/types/types';
import { useQuery } from '@tanstack/react-query';
import { getJourneys } from '@/services/api';

const getChannelColor = (channel: string | null) => {
  const colors: Record<string, string> = {
    // Canais específicos do seu sistema
    facebook: 'bg-blue-100 text-blue-800',
    SiteBotãoBio: 'bg-indigo-100 text-indigo-800',
    organic: 'bg-green-100 text-green-800',
    facebookads: 'bg-blue-200 text-blue-900',
    carolcamisaregina3004: 'bg-pink-100 text-pink-800',
    'facebook-SiteLink-2': 'bg-blue-300 text-blue-900',
    'facebook-SiteLink-3': 'bg-blue-400 text-blue-900',
    manychatana: 'bg-purple-100 text-purple-800',
    eurolinkBio: 'bg-yellow-100 text-yellow-800',
    IGShopping: 'bg-pink-200 text-pink-900',
    stories: 'bg-gradient-to-r from-purple-400 to-pink-400 text-white',
    'facebook-SiteLink-1': 'bg-blue-500 text-white',
    'facebookads-SiteLink-4': 'bg-blue-600 text-white',
    anapaulaconjeugenia1305: 'bg-rose-100 text-rose-800',
    'facebookads-SiteLink-1': 'bg-blue-700 text-white',
    'facebook-SiteLink-5': 'bg-blue-800 text-white',
    InvernoBioInsta: 'bg-cyan-100 text-cyan-800',
    LiveInvernoManychat: 'bg-teal-100 text-teal-800',
    LiveMariDayManychat: 'bg-emerald-100 text-emerald-800',
    LinkDaBioMariDay05: 'bg-lime-100 text-lime-800',
    instagram: 'bg-pink-300 text-pink-900',
    SaleLinkdaBio: 'bg-orange-100 text-orange-800',
    aliniconjfranca2905: 'bg-amber-100 text-amber-800',
    LinkBioTBT: 'bg-yellow-200 text-yellow-900',
    vitoriablusaeva3004: 'bg-red-100 text-red-800',
    vitoriabermudajordana3004: 'bg-red-200 text-red-900',
    'facebook-SiteLink-7': 'bg-blue-900 text-white',
    'facebookads-SiteLink-5': 'bg-indigo-200 text-indigo-900',
    nathconjanarosa1405: 'bg-rose-200 text-rose-900',
    MacacaoLayla: 'bg-purple-200 text-purple-900',
    'facebookads-SiteLink-3': 'bg-violet-100 text-violet-800',
    'facebook-SiteLink-8': 'bg-sky-100 text-sky-800',
    'facebookads-SiteLink-2': 'bg-slate-100 text-slate-800',
    'facebook-SiteLink': 'bg-gray-200 text-gray-900',
    ColecaoInverno: 'bg-cyan-200 text-cyan-900',
    VestidoEuropaReels: 'bg-teal-200 text-teal-900',
    google: 'bg-red-300 text-red-900',
    DiaMaes: 'bg-pink-400 text-white',
    mailbiz: 'bg-green-200 text-green-900',
    TbtMariDay: 'bg-emerald-200 text-emerald-900',
    Lancamento: 'bg-lime-200 text-lime-900',
    FreteDay: 'bg-yellow-300 text-yellow-900',
    SaleAtacado: 'bg-orange-200 text-orange-900',
    Mari5Anos: 'bg-amber-200 text-amber-900',
    BlusaGiselle: 'bg-red-300 text-red-900',
    google_organic: 'bg-green-300 text-green-900',
    'facebook-SiteLink-9': 'bg-indigo-300 text-indigo-900',
    Live5Anos: 'bg-purple-300 text-purple-900',
    LiveLançamentos: 'bg-violet-200 text-violet-900',
    
    // Fallback para canais não mapeados
    Google: 'bg-red-100 text-red-700',
    Facebook: 'bg-blue-100 text-blue-700',
    Instagram: 'bg-pink-100 text-pink-700',
    Organic: 'bg-green-100 text-green-700',
  };
  return colors[channel || ''] || 'bg-gray-100 text-gray-700';
};

export function JornadaTable() {
  const [canalFilter, setCanalFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(0);
  const pageSize = 10;

  const { data, isLoading, isError } = useQuery({
    queryKey: ['journeys', currentPage],
    queryFn: () => getJourneys(pageSize, currentPage * pageSize),
  });

  const columns: ColumnDef<GroupedJourney>[] = [
    {
      accessorKey: 'jornada_path',
      header: 'JORNADA',
      size: 800, // Largura fixa para a coluna
      cell: ({ row }) => {
        const channels = row.original.jornada_path;

        return (
          <div className="flex items-center gap-1 flex-wrap min-w-0" style={{ minWidth: '700px' }}>
            {channels.map((channel, index) => (
              <div key={index} className="flex items-center gap-1 shrink-0">
                <Badge
                  variant="outline"
                  className={`${getChannelColor(channel)} font-normal px-2 py-1 text-xs border-0 whitespace-nowrap`}
                >
                  {channel}
                </Badge>
                {index < channels.length - 1 && (
                  <ChevronRight className="h-3 w-3 text-gray-400 shrink-0" />
                )}
              </div>
            ))}
          </div>
        );
      },
    },
    {
      accessorKey: 'touchpoints',
      header: 'TOUCHPOINTS',
      size: 150, // Largura fixa para a coluna
      cell: ({ row }) => {
        return <div className="text-center">{row.original.touchpoints}</div>;
      },
    },
    {
      accessorKey: 'tempo_conversao_minutos',
      header: 'TEMPO DE CONVERSÃO',
      size: 180, // Largura fixa para a coluna
      cell: ({ row }) => {
        const minutos = row.original.tempo_conversao_minutos;
        const horas = Math.floor(minutos / 60);
        const mins = minutos % 60;
        
        let displayText = '';
        if (horas > 0) {
          displayText = `${horas}h ${mins}m`;
        } else {
          displayText = `${mins}m`;
        }
        
        return <div className="text-center">{displayText}</div>;
      },
    },
  ];

  const table = useReactTable({
    data: data?.data || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    columnResizeMode: 'onChange',
    defaultColumn: {
      minSize: 0,
    },
  });

  const pagination = data?.pagination;
  const totalPages = pagination ? Math.ceil(pagination.total / pageSize) : 0;
  const canNextPage = pagination ? pagination.offset + pagination.returned < pagination.total : false;

  if (isLoading) {
    return (
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4">
          <div className="flex justify-end">
            <Skeleton className="w-[180px] h-10" />
          </div>

          <div className="rounded-md border bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[950px] table-fixed">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" style={{ width: '800px' }}>
                      <Skeleton className="h-4 w-24" />
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" style={{ width: '150px' }}>
                      <Skeleton className="h-4 w-24" />
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" style={{ width: '180px' }}>
                      <Skeleton className="h-4 w-24" />
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[...Array(10)].map((_, index) => (
                    <tr key={index} className="border-b">
                      <td className="px-4 py-4" style={{ width: '800px' }}>
                        <div className="flex items-center gap-1" style={{ minWidth: '700px' }}>
                          <Skeleton className="h-6 w-16" />
                          <Skeleton className="h-4 w-3" />
                          <Skeleton className="h-6 w-16" />
                        </div>
                      </td>
                      <td className="px-4 py-4" style={{ width: '150px' }}>
                        <Skeleton className="h-6 w-12" />
                      </td>
                      <td className="px-4 py-4" style={{ width: '180px' }}>
                        <Skeleton className="h-6 w-16" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2">
            <Skeleton className="h-4 w-32" />
            <div className="flex items-center gap-2">
              <Skeleton className="h-9 w-20" />
              <Skeleton className="h-9 w-20" />
              <Skeleton className="h-9 w-20" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center h-64">
          <div className="text-lg text-red-500">Erro ao carregar dados</div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="space-y-4">
        <div className="flex justify-end">
          <Select value={canalFilter} onValueChange={setCanalFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Canais" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Canais</SelectItem>
              <SelectItem value="google">Google</SelectItem>
              <SelectItem value="facebook">Facebook</SelectItem>
              <SelectItem value="organic">Organic</SelectItem>
              <SelectItem value="virginia">Virginia</SelectItem>
              <SelectItem value="instagram">Instagram Organic</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="rounded-md border bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] table-fixed">
              <thead>
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id} className="border-b bg-gray-50">
                    {headerGroup.headers.map((header) => (
                      <th
                        key={header.id}
                        className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        style={{ width: `${header.getSize()}px` }}
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(header.column.columnDef.header, header.getContext())}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {table.getRowModel().rows.map((row) => (
                  <tr key={row.id} className="border-b hover:bg-gray-50 transition-colors">
                    {row.getVisibleCells().map((cell) => (
                      <td 
                        key={cell.id} 
                        className="px-4 py-4 text-sm text-gray-700"
                        style={{ width: `${cell.column.getSize()}px` }}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2">
          <div className="text-sm text-gray-500">
            {pagination?.returned || 0} de {pagination?.total || 0} jornadas
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
              disabled={currentPage === 0}
              className="gap-1"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            <div className="flex gap-1">
              {[...Array(totalPages)].map((_, index) => (
                <Button
                  key={index}
                  variant={currentPage === index ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setCurrentPage(index)}
                  className="w-8"
                >
                  {index + 1}
                </Button>
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={!canNextPage}
              className="gap-1"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
