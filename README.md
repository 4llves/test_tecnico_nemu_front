# Análise de Jornadas

Uma aplicação web moderna para visualizar e analisar jornadas de conversão de usuários. O projeto exibe dados de touchpoints em uma tabela interativa com paginação e filtros.

## 🎯 Funcionalidades

- **Visualização de Jornadas**: Exibe o caminho completo de canais que um usuário percorreu
- **Análise de Touchpoints**: Mostra o número de pontos de contato em cada jornada
- **Paginação**: Navegação eficiente através de grandes volumes de dados
- **Filtros por Canal**: Selecione canais específicos para análise (Google, Facebook, Instagram, etc.)
- **Design Responsivo**: Interface adaptável para diferentes tamanhos de tela
- **Estados de Carregamento**: Skeleton loaders para melhor experiência do usuário
- **Tratamento de Erros**: Mensagens claras quando há problemas ao carregar dados

## 🛠️ Stack Tecnológico

### Frontend
- **React 18.3** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Vite** - Build tool e dev server
- **TailwindCSS** - Estilização utilitária
- **Radix UI** - Componentes acessíveis (Button, Select, Badge, Skeleton)

### Gerenciamento de Estado e Dados
- **TanStack React Query** - Gerenciamento de cache e sincronização de dados
- **TanStack React Table** - Tabela headless com recursos avançados

### Utilitários
- **Lucide React** - Ícones SVG
- **Axios** - Cliente HTTP

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── JornadaTable.tsx      # Componente principal da tabela
│   └── ui/                   # Componentes UI reutilizáveis
│       ├── button.tsx
│       ├── select.tsx
│       ├── badge.tsx
│       └── skeleton.tsx
├── services/
│   └── api.ts                # Chamadas à API
├── lib/
│   ├── journeyProcessor.ts   # Processamento de dados de jornadas
│   └── utils.ts              # Funções utilitárias
├── types/
│   └── types.ts              # Definições de tipos TypeScript
├── hooks/
│   └── use-toast.ts          # Hook customizado para notificações
├── App.tsx                   # Componente raiz
├── main.tsx                  # Ponto de entrada
└── index.css                 # Estilos globais
```

## 🚀 Como Começar

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Instalação

```bash
# Clonar o repositório
git clone <repository-url>

# Instalar dependências
npm install
```

### Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# O aplicativo estará disponível em http://localhost:5173
```

## 📝 Tipos de Dados

### GroupedJourney
Representa uma jornada agrupada com métricas:

```typescript
{
  session_id: string;           // ID único da sessão
  jornada_path: string[];       // Array de canais na jornada
  touchpoints: number;          // Número de pontos de contato
  campaign: string | null;      // Campanha associada
  medium: string | null;        // Meio de marketing
  content: string | null;       // Conteúdo específico
  valor_total: number;          // Valor total da jornada
  ticket_medio: number;         // Ticket médio
  vendas: number;               // Número de vendas
  quantidade_jornadas: number;  // Quantidade de jornadas agrupadas
  percentual_quantidade: number;// Percentual do total
  tempo_conversao_minutos: number; // Tempo até conversão
}
```

## 🔌 API

### GET /journeys

Retorna jornadas agrupadas com paginação.

**Parâmetros:**
- `limit` (number): Número de registros por página (padrão: 10)
- `offset` (number): Deslocamento para paginação (padrão: 0)

**Resposta:**
```json
{
  "data": [GroupedJourney[]],
  "pagination": {
    "limit": 10,
    "offset": 0,
    "total": 100,
    "returned": 10
  }
}
```

## 🎨 Componentes Principais

### JornadaTable
Componente principal que exibe a tabela de jornadas com:
- Tabela com colunas de jornada e touchpoints
- Badges coloridas para cada canal
- Paginação com botões de navegação
- Filtro de canais
- Estados de carregamento e erro

**Props:** Nenhuma (usa React Query para dados)

## 🔄 Processamento de Dados

O arquivo `journeyProcessor.ts` implementa a lógica de:
- Agrupamento de jornadas por caminho
- Remoção de canais duplicados consecutivos
- Cálculo de métricas (tempo de conversão, ticket médio, etc.)
- Ordenação de eventos por timestamp

## 🎯 Canais Suportados

A aplicação suporta diversos canais com cores customizadas:
- Facebook / Facebook Ads
- Instagram / Instagram Shopping
- Google / Google Organic
- Organic
- Manychat
- E muitos outros...

Cada canal possui uma cor única para melhor visualização.

## 📊 Scripts Disponíveis

```bash
npm run dev        # Iniciar servidor de desenvolvimento
npm run build      # Build para produção
```

## 📦 Dependências Principais

- `@tanstack/react-query`: ^5.90.20
- `@tanstack/react-table`: ^8.21.3
- `react`: ^18.3.1
- `tailwindcss`: ^3.4.13
- `typescript`: ^5.5.3
- `vite`: ^5.4.8
- `lucide-react`: ^0.446.0
- `axios`: ^1.13.4