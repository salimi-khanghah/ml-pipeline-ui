import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Download, X } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function ModelComparison() {
  const models = [
    {
      id: 1,
      name: 'LSTM_1',
      type: 'LSTM',
      lookback: 24,
      features: 12,
      r2: 0.894,
      rmse: 1.687,
      mae: 1.324,
      trainingTime: '8m 34s',
      isBest: true,
    },
    {
      id: 2,
      name: 'LSTM_2',
      type: 'LSTM',
      lookback: 48,
      features: 12,
      r2: 0.887,
      rmse: 1.732,
      mae: 1.389,
      trainingTime: '12m 18s',
      isBest: false,
    },
    {
      id: 3,
      name: 'XGBoost_1',
      type: 'XGBoost',
      lookback: 24,
      features: 12,
      r2: 0.876,
      rmse: 1.812,
      mae: 1.445,
      trainingTime: '4m 52s',
      isBest: false,
    },
    {
      id: 4,
      name: 'GRU_1',
      type: 'GRU',
      lookback: 24,
      features: 12,
      r2: 0.881,
      rmse: 1.776,
      mae: 1.401,
      trainingTime: '7m 41s',
      isBest: false,
    },
  ];

  const performanceData = models.map(m => ({
    name: m.name,
    r2: m.r2,
    rmse: m.rmse,
    mae: m.mae,
  }));

  const timeData = models.map(m => ({
    name: m.name,
    time: parseInt(m.trainingTime.split('m')[0]),
  }));

  const predictionComparisonData = [
    { time: 0, actual: 245.3, lstm1: 243.8, lstm2: 244.2, xgboost: 246.1, gru: 244.5 },
    { time: 2, actual: 248.1, lstm1: 247.2, lstm2: 247.8, xgboost: 249.3, gru: 248.0 },
    { time: 4, actual: 247.8, lstm1: 248.5, lstm2: 248.2, xgboost: 249.8, gru: 248.9 },
    { time: 6, actual: 249.5, lstm1: 249.9, lstm2: 250.3, xgboost: 251.2, gru: 250.1 },
    { time: 8, actual: 244.7, lstm1: 246.2, lstm2: 246.8, xgboost: 247.5, gru: 246.4 },
    { time: 10, actual: 253.8, lstm1: 252.4, lstm2: 252.9, xgboost: 254.6, gru: 253.1 },
    { time: 12, actual: 261.5, lstm1: 260.3, lstm2: 260.8, xgboost: 262.4, gru: 261.0 },
    { time: 14, actual: 265.8, lstm1: 264.9, lstm2: 265.3, xgboost: 267.1, gru: 265.5 },
    { time: 16, actual: 269.1, lstm1: 270.2, lstm2: 270.6, xgboost: 271.8, gru: 270.4 },
    { time: 18, actual: 262.3, lstm1: 263.5, lstm2: 264.1, xgboost: 265.2, gru: 263.8 },
    { time: 20, actual: 255.2, lstm1: 256.1, lstm2: 256.7, xgboost: 257.8, gru: 256.4 },
  ];

  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="mb-8">
        <h1 className="text-[#1E3A5F] mb-2">Model Comparison</h1>
        <p className="text-[#666]">Compare performance across different model configurations</p>
      </div>

      {/* Model Cards */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {models.slice(0, 4).map((model) => (
          <Card key={model.id} className="p-6 relative">
            {model.isBest && (
              <Badge className="absolute top-4 right-4 bg-[#06A77D] hover:bg-[#06A77D]/90">
                Best Model
              </Badge>
            )}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="mb-1">{model.name}</h3>
                <p className="text-[#666] text-sm">{model.type}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4 mb-3">
              <div>
                <p className="text-[#666] text-sm mb-1">R² Score</p>
                <p className="text-[#1E3A5F]">{model.r2}</p>
              </div>
              <div>
                <p className="text-[#666] text-sm mb-1">RMSE</p>
                <p className="text-[#1E3A5F]">{model.rmse}</p>
              </div>
              <div>
                <p className="text-[#666] text-sm mb-1">MAE</p>
                <p className="text-[#1E3A5F]">{model.mae}</p>
              </div>
            </div>

            <div className="flex gap-4 text-sm text-[#666] pt-3 border-t border-[#E0E0E0]">
              <span>Lookback: {model.lookback}h</span>
              <span>Features: {model.features}</span>
              <span>Time: {model.trainingTime}</span>
            </div>
          </Card>
        ))}
      </div>

      <div className="text-center mb-6">
        <Button variant="outline">Show More Models</Button>
      </div>

      {/* Comparison Table */}
      <Card className="p-6 mb-6">
        <h3 className="mb-4">Detailed Comparison</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E0E0E0]">
                <th className="text-left py-3 px-4 text-[#666]">Rank</th>
                <th className="text-left py-3 px-4 text-[#666]">Model</th>
                <th className="text-left py-3 px-4 text-[#666]">Lookback</th>
                <th className="text-left py-3 px-4 text-[#666]">Features</th>
                <th className="text-left py-3 px-4 text-[#666]">R²</th>
                <th className="text-left py-3 px-4 text-[#666]">RMSE</th>
                <th className="text-left py-3 px-4 text-[#666]">MAE</th>
                <th className="text-left py-3 px-4 text-[#666]">Time</th>
              </tr>
            </thead>
            <tbody>
              {models.map((model, idx) => (
                <tr key={model.id} className="border-b border-[#F0F0F0] hover:bg-[#F8F9FA]">
                  <td className="py-3 px-4">{idx + 1}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[#1E3A5F]">{model.name}</span>
                      {model.isBest && (
                        <Badge className="bg-[#06A77D] text-xs">Best</Badge>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4">{model.lookback}h</td>
                  <td className="py-3 px-4">{model.features}</td>
                  <td className="py-3 px-4 text-[#06A77D]">{model.r2}</td>
                  <td className="py-3 px-4">{model.rmse} kW</td>
                  <td className="py-3 px-4">{model.mae} kW</td>
                  <td className="py-3 px-4">{model.trainingTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Side-by-side Bar Charts */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <Card className="p-6">
          <h3 className="mb-4">Test R² Score</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
              <XAxis dataKey="name" />
              <YAxis domain={[0.85, 0.9]} />
              <Tooltip />
              <Bar dataKey="r2" fill="#2E86AB" name="R² Score" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4">Training Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={timeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="time" fill="#E63946" name="Time (minutes)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Prediction Overlay Chart */}
      <Card className="p-6 mb-6">
        <h3 className="mb-4">Prediction Overlay</h3>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={predictionComparisonData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
            <XAxis 
              dataKey="time" 
              label={{ value: 'Time (hours)', position: 'insideBottom', offset: -5 }}
            />
            <YAxis 
              label={{ value: 'Power (kW)', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="actual" 
              stroke="#1E3A5F" 
              strokeWidth={3}
              name="Actual"
            />
            <Line 
              type="monotone" 
              dataKey="lstm1" 
              stroke="#2E86AB" 
              strokeWidth={2}
              name="LSTM_1"
              strokeDasharray="5 5"
            />
            <Line 
              type="monotone" 
              dataKey="lstm2" 
              stroke="#06A77D" 
              strokeWidth={2}
              name="LSTM_2"
              strokeDasharray="5 5"
            />
            <Line 
              type="monotone" 
              dataKey="xgboost" 
              stroke="#E63946" 
              strokeWidth={2}
              name="XGBoost_1"
              strokeDasharray="5 5"
            />
            <Line 
              type="monotone" 
              dataKey="gru" 
              stroke="#FFD700" 
              strokeWidth={2}
              name="GRU_1"
              strokeDasharray="5 5"
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button className="bg-[#2E86AB] hover:bg-[#2E86AB]/90">
          <Download className="w-4 h-4 mr-2" />
          Export Comparison
        </Button>
        <Button variant="outline">
          <X className="w-4 h-4 mr-2" />
          Clear Selection
        </Button>
      </div>
    </div>
  );
}
