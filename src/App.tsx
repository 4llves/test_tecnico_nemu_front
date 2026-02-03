import { JornadaTable } from '@/components/JornadaTable';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Análise de Jornadas</h1>
          <p className="text-gray-600 mt-2">Visualize e analise as jornadas de conversão</p>
        </div>
        <JornadaTable />
      </div>
    </div>
  );
}

export default App;
