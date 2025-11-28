import { useState } from 'react';
import { CheckCircle2, Download, Copy, Save, TrendingUp, TrendingDown, ChevronDown, ChevronUp, ExternalLink, GitCompare } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter } from 'recharts';

interface ResultsProps {
  onCompare: () => void;
}

export function Results({ onCompare }: ResultsProps) {
  const [showModelDetails, setShowModelDetails] = useState(false);

  const predictionData = [
    { time: 0, actual: 245.3, predicted: 243.8 },
    { time: 1, actual: 248.1, predicted: 247.2 },
    { time: 2, actual: 242.6, predicted: 244.1 },
    { time: 3, actual: 251.4, predicted: 250.8 },
    { time: 4, actual: 247.8, predicted: 248.5 },
    { time: 5, actual: 243.9, predicted: 242.7 },
    { time: 6, actual: 249.5, predicted: 249.9 },
    { time: 7, actual: 246.2, predicted: 245.6 },
    { time: 8, actual: 244.7, predicted: 246.2 },
    { time: 9, actual: 250.3, predicted: 249.1 },
    { time: 10, actual: 253.8, predicted: 252.4 },
    { time: 11, actual: 257.2, predicted: 256.8 },
    { time: 12, actual: 261.5, predicted: 260.3 },
    { time: 13, actual: 265.8, predicted: 264.9 },
    { time: 14, actual: 268.2, predicted: 267.5 },
    { time: 15, actual: 270.4, predicted: 269.8 },
    { time: 16, actual: 269.1, predicted: 270.2 },
    { time: 17, actual: 266.5, predicted: 267.8 },
    { time: 18, actual: 262.3, predicted: 263.5 },
    { time: 19, actual: 258.7, predicted: 259.4 },
    { time: 20, actual: 255.2, predicted: 256.1 },
  ];

  const scatterData = predictionData.map(d => ({ actual: d.actual, predicted: d.predicted }));

  const multiStepData = [
    { time: 0, step1: 245.3, step4: 248.1, step8: 251.2, actual: 245.3 },
    { time: 2, step1: 248.5, step4: 250.3, step8: 253.8, actual: 248.1 },
    { time: 4, step1: 249.2, step4: 252.1, step8: 255.4, actual: 247.8 },
    { time: 6, step1: 251.8, step4: 254.6, step8: 257.9, actual: 249.5 },
    { time: 8, step1: 254.3, step4: 257.2, step8: 260.5, actual: 244.7 },
    { time: 10, step1: 256.9, step4: 259.8, step8: 263.1, actual: 253.8 },
    { time: 12, step1: 259.5, step4: 262.4, step8: 265.7, actual: 261.5 },
    { time: 14, step1: 262.1, step4: 265.0, step8: 268.3, actual: 265.8 },
    { time: 16, step1: 264.7, step4: 267.6, step8: 270.9, actual: 269.1 },
    { time: 18, step1: 267.3, step4: 270.2, step8: 273.5, actual: 262.3 },
    { time: 20, step1: 269.9, step4: 272.8, step8: 276.1, actual: 255.2 },
  ];

  return (
    <div className="max-w-6xl mx-auto p-8">
      {/* Success Banner */}
      <div className="bg-[#06A77D]/10 border border-[#06A77D]/30 rounded-lg p-4 mb-6 flex items-center gap-3">
        <CheckCircle2 className="w-6 h-6 text-[#06A77D]" />
        <div>
          <p className="text-[#06A77D]">Training Complete!</p>
          <p className="text-[#666] text-sm">Your model has been successfully trained and validated</p>
        </div>
      </div>

      <div className="mb-6">
        <h1 className="text-[#1E3A5F] mb-2">Results & Analysis</h1>
        <p className="text-[#666]">Review your model's performance and predictions</p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card className="p-6">
          <p className="text-[#666] text-sm mb-2">MSE</p>
          <p className="text-[#1E3A5F] mb-1">2.847</p>
          <div className="flex items-center gap-1 text-[#06A77D] text-sm">
            <TrendingDown className="w-3 h-3" />
            <span>-12% vs baseline</span>
          </div>
        </Card>
        
        <Card className="p-6">
          <p className="text-[#666] text-sm mb-2">RMSE</p>
          <p className="text-[#1E3A5F] mb-1">1.687 kW</p>
          <div className="flex items-center gap-1 text-[#06A77D] text-sm">
            <TrendingDown className="w-3 h-3" />
            <span>-8% vs baseline</span>
          </div>
        </Card>
        
        <Card className="p-6">
          <p className="text-[#666] text-sm mb-2">MAE</p>
          <p className="text-[#1E3A5F] mb-1">1.324 kW</p>
          <div className="flex items-center gap-1 text-[#06A77D] text-sm">
            <TrendingDown className="w-3 h-3" />
            <span>-10% vs baseline</span>
          </div>
        </Card>
        
        <Card className="p-6">
          <p className="text-[#666] text-sm mb-2">R² Score</p>
          <p className="text-[#1E3A5F] mb-1">0.894</p>
          <div className="flex items-center gap-1 text-[#06A77D] text-sm">
            <TrendingUp className="w-3 h-3" />
            <span>+5% vs baseline</span>
          </div>
        </Card>
      </div>

      {/* Visualization Tabs */}
      <Card className="p-6 mb-6">
        <Tabs defaultValue="predictions">
          <div className="flex items-center justify-between mb-6">
            <TabsList>
              <TabsTrigger value="predictions">Predictions</TabsTrigger>
              <TabsTrigger value="multi-step">Multi-Step</TabsTrigger>
              <TabsTrigger value="scatter">Scatter Plot</TabsTrigger>
              <TabsTrigger value="comparison">Comparison</TabsTrigger>
            </TabsList>
            
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
              <Button variant="outline" size="sm">
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
              <Button variant="outline" size="sm">
                <Save className="w-4 h-4 mr-2" />
                Save
              </Button>
            </div>
          </div>

          <TabsContent value="predictions">
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={predictionData}>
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
                  stroke="#2E86AB" 
                  strokeWidth={2}
                  name="Actual"
                />
                <Line 
                  type="monotone" 
                  dataKey="predicted" 
                  stroke="#E63946" 
                  strokeWidth={2}
                  name="Predicted"
                  strokeDasharray="5 5"
                />
              </LineChart>
            </ResponsiveContainer>
          </TabsContent>

          <TabsContent value="multi-step">
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={multiStepData}>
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
                  strokeWidth={2}
                  name="Actual"
                />
                <Line 
                  type="monotone" 
                  dataKey="step1" 
                  stroke="#2E86AB" 
                  strokeWidth={1.5}
                  name="1-step ahead"
                />
                <Line 
                  type="monotone" 
                  dataKey="step4" 
                  stroke="#06A77D" 
                  strokeWidth={1.5}
                  name="4-step ahead"
                />
                <Line 
                  type="monotone" 
                  dataKey="step8" 
                  stroke="#FFD700" 
                  strokeWidth={1.5}
                  name="8-step ahead"
                />
              </LineChart>
            </ResponsiveContainer>
          </TabsContent>

          <TabsContent value="scatter">
            <ResponsiveContainer width="100%" height={400}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
                <XAxis 
                  type="number" 
                  dataKey="actual" 
                  name="Actual"
                  label={{ value: 'Actual Power (kW)', position: 'insideBottom', offset: -5 }}
                />
                <YAxis 
                  type="number" 
                  dataKey="predicted" 
                  name="Predicted"
                  label={{ value: 'Predicted Power (kW)', angle: -90, position: 'insideLeft' }}
                />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <Legend />
                <Scatter name="Predictions" data={scatterData} fill="#2E86AB" />
                <Line 
                  type="monotone" 
                  dataKey="actual" 
                  stroke="#E63946" 
                  strokeWidth={2}
                  dot={false}
                  name="Perfect Prediction"
                />
              </ScatterChart>
            </ResponsiveContainer>
          </TabsContent>

          <TabsContent value="comparison">
            <div className="text-center py-12 text-[#666]">
              <p>Select multiple models in the Compare page to view comparison charts</p>
              <Button onClick={onCompare} className="mt-4 bg-[#2E86AB] hover:bg-[#2E86AB]/90">
                Go to Compare
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </Card>

      {/* Model Details */}
      <Card className="p-6 mb-6">
        <button
          onClick={() => setShowModelDetails(!showModelDetails)}
          className="flex items-center justify-between w-full mb-3"
        >
          <h3>Model Details</h3>
          {showModelDetails ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>

        {showModelDetails && (
          <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#E0E0E0]">
            <div>
              <p className="text-[#666] text-sm mb-1">Architecture</p>
              <p className="text-[#1E3A5F]">LSTM (2 layers, 128 hidden units)</p>
            </div>
            <div>
              <p className="text-[#666] text-sm mb-1">Training Time</p>
              <p className="text-[#1E3A5F]">8 minutes 34 seconds</p>
            </div>
            <div>
              <p className="text-[#666] text-sm mb-1">Total Parameters</p>
              <p className="text-[#1E3A5F]">247,552</p>
            </div>
            <div>
              <p className="text-[#666] text-sm mb-1">Best Epoch</p>
              <p className="text-[#1E3A5F]">87 / 100</p>
            </div>
            <div>
              <p className="text-[#666] text-sm mb-1">Lookback Period</p>
              <p className="text-[#1E3A5F]">24 hours</p>
            </div>
            <div>
              <p className="text-[#666] text-sm mb-1">Forecast Horizon</p>
              <p className="text-[#1E3A5F]">1 hour</p>
            </div>
            <div>
              <p className="text-[#666] text-sm mb-1">Features Used</p>
              <p className="text-[#1E3A5F]">12 (All features)</p>
            </div>
            <div>
              <p className="text-[#666] text-sm mb-1">Model Size</p>
              <p className="text-[#1E3A5F]">3.8 MB</p>
            </div>
          </div>
        )}
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <Button className="bg-[#2E86AB] hover:bg-[#2E86AB]/90">
          <Save className="w-4 h-4 mr-2" />
          Save Model
        </Button>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </Button>
        <Button variant="outline">
          <ExternalLink className="w-4 h-4 mr-2" />
          Open MLflow UI
        </Button>
        <Button variant="outline">
          Train New Model
        </Button>
        <Button variant="outline" onClick={onCompare}>
          <GitCompare className="w-4 h-4 mr-2" />
          Compare Models
        </Button>
      </div>
    </div>
  );
}