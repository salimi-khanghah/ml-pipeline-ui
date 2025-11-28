import { useState } from 'react';
import { Upload, TrendingUp, TrendingDown, Download, Mail, Calendar, FileText } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Slider } from '../ui/slider';
import { Checkbox } from '../ui/checkbox';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine, ReferenceArea } from 'recharts';

export function Predictions() {
  const [selectedModel, setSelectedModel] = useState('lstm1');
  const [forecastDuration, setForecastDuration] = useState([7]);
  const [showConfidence, setShowConfidence] = useState(true);
  const [forecastGenerated, setForecastGenerated] = useState(false);

  const models = [
    { id: 'lstm1', name: 'LSTM_1 (Best)', r2: 0.894 },
    { id: 'lstm2', name: 'LSTM_2', r2: 0.887 },
    { id: 'xgboost', name: 'XGBoost_1', r2: 0.876 },
    { id: 'gru', name: 'GRU_1', r2: 0.881 },
  ];

  // Generate forecast data
  const historicalData = Array.from({ length: 24 }, (_, i) => ({
    time: i - 24,
    value: 250 + Math.sin(i / 4) * 20 + Math.random() * 5,
    lower: null,
    upper: null,
    isForecast: false,
  }));

  const forecastData = Array.from({ length: forecastDuration[0] * 24 }, (_, i) => ({
    time: i,
    value: 250 + Math.sin((i + 24) / 4) * 20 + Math.random() * 5,
    lower: showConfidence ? 250 + Math.sin((i + 24) / 4) * 20 - 8 : null,
    upper: showConfidence ? 250 + Math.sin((i + 24) / 4) * 20 + 8 : null,
    isForecast: true,
  }));

  const allData = [...historicalData, ...forecastData];

  // Find peaks in forecast
  const forecastValues = forecastData.map(d => d.value);
  const peakValue = Math.max(...forecastValues);
  const minValue = Math.min(...forecastValues);
  const avgValue = forecastValues.reduce((a, b) => a + b, 0) / forecastValues.length;

  const peakTime = forecastData.find(d => d.value === peakValue)?.time || 0;
  const peakDay = Math.floor(peakTime / 24) + 1;
  const peakHour = peakTime % 24;

  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="mb-8">
        <h1 className="text-[#1E3A5F] mb-2">Predictions</h1>
        <p className="text-[#666]">Generate future power consumption forecasts</p>
      </div>

      {/* Setup Card */}
      <Card className="p-6 mb-6">
        <h3 className="mb-6">Forecast Setup</h3>
        
        <div className="grid grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            <div>
              <Label className="mb-3 block">Select Model</Label>
              <Select value={selectedModel} onValueChange={setSelectedModel}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {models.map((model) => (
                    <SelectItem key={model.id} value={model.id}>
                      {model.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Model Details */}
              <div className="mt-3 p-3 bg-[#F8F9FA] rounded-lg">
                <div className="grid grid-cols-3 gap-3 text-sm">
                  <div>
                    <p className="text-[#666]">Architecture</p>
                    <p className="text-[#1E3A5F]">LSTM</p>
                  </div>
                  <div>
                    <p className="text-[#666]">R² Score</p>
                    <p className="text-[#06A77D]">
                      {models.find(m => m.id === selectedModel)?.r2}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#666]">Lookback</p>
                    <p className="text-[#1E3A5F]">24h</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <Label className="mb-3 block">Upload Recent Data</Label>
              <div className="border-2 border-dashed border-[#E0E0E0] rounded-lg p-6 text-center hover:border-[#2E86AB] transition-colors cursor-pointer">
                <Upload className="w-8 h-8 mx-auto mb-2 text-[#2E86AB]" />
                <p className="text-sm text-[#666]">Upload last 24 hours of data</p>
                <p className="text-xs text-[#999] mt-1">CSV format required</p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <Label>Forecast Duration</Label>
                <span className="text-sm text-[#666]">{forecastDuration[0]} days</span>
              </div>
              <Slider
                value={forecastDuration}
                onValueChange={setForecastDuration}
                min={1}
                max={30}
                step={1}
                className="mb-2"
              />
              <div className="flex justify-between text-xs text-[#999]">
                <span>1 day</span>
                <span>30 days</span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox 
                id="confidence" 
                checked={showConfidence}
                onCheckedChange={(checked) => setShowConfidence(checked as boolean)}
              />
              <Label htmlFor="confidence">Show Confidence Intervals (95%)</Label>
            </div>

            <Button 
              className="w-full bg-[#2E86AB] hover:bg-[#2E86AB]/90"
              onClick={() => setForecastGenerated(true)}
            >
              Generate Forecast
            </Button>
          </div>
        </div>
      </Card>

      {forecastGenerated && (
        <>
          {/* Forecast Plot */}
          <Card className="p-6 mb-6">
            <h3 className="mb-4">Forecast Visualization</h3>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={allData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
                <XAxis 
                  dataKey="time" 
                  label={{ value: 'Time (hours from now)', position: 'insideBottom', offset: -5 }}
                />
                <YAxis 
                  label={{ value: 'Power (kW)', angle: -90, position: 'insideLeft' }}
                />
                <Tooltip />
                <Legend />
                
                {/* Confidence interval area */}
                {showConfidence && (
                  <ReferenceArea
                    y1={240}
                    y2={280}
                    stroke="none"
                    fill="#2E86AB"
                    fillOpacity={0.1}
                  />
                )}
                
                {/* Current time line */}
                <ReferenceLine 
                  x={0} 
                  stroke="#E63946" 
                  strokeWidth={2}
                  label={{ value: 'Current Time', position: 'top' }}
                />
                
                {/* Upper confidence bound */}
                {showConfidence && (
                  <Line 
                    type="monotone" 
                    dataKey="upper" 
                    stroke="#2E86AB" 
                    strokeWidth={1}
                    strokeDasharray="3 3"
                    dot={false}
                    name="Upper Bound"
                  />
                )}
                
                {/* Lower confidence bound */}
                {showConfidence && (
                  <Line 
                    type="monotone" 
                    dataKey="lower" 
                    stroke="#2E86AB" 
                    strokeWidth={1}
                    strokeDasharray="3 3"
                    dot={false}
                    name="Lower Bound"
                  />
                )}
                
                {/* Main prediction line */}
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#2E86AB" 
                  strokeWidth={2}
                  dot={false}
                  name="Forecast"
                />
              </LineChart>
            </ResponsiveContainer>

            {/* Peak markers on chart */}
            <div className="mt-4 flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#E63946] rounded-full" />
                <span className="text-sm text-[#666]">Peak at Day {peakDay}, {peakHour}:00 - {peakValue.toFixed(1)} kW</span>
              </div>
            </div>
          </Card>

          {/* Insights Card */}
          <Card className="p-6 mb-6">
            <h3 className="mb-4">Forecast Insights</h3>
            <div className="grid grid-cols-4 gap-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-[#E63946]" />
                  <p className="text-[#666]">Peak Demand</p>
                </div>
                <p className="text-[#1E3A5F]">{peakValue.toFixed(2)} kW</p>
                <p className="text-sm text-[#666]">Day {peakDay}, {peakHour}:00</p>
              </div>
              
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <TrendingDown className="w-5 h-5 text-[#06A77D]" />
                  <p className="text-[#666]">Minimum Demand</p>
                </div>
                <p className="text-[#1E3A5F]">{minValue.toFixed(2)} kW</p>
                <p className="text-sm text-[#666]">Off-peak hours</p>
              </div>
              
              <div>
                <p className="text-[#666] mb-2">Average Demand</p>
                <p className="text-[#1E3A5F]">{avgValue.toFixed(2)} kW</p>
                <p className="text-sm text-[#666]">Over forecast period</p>
              </div>
              
              <div>
                <p className="text-[#666] mb-2">Trend</p>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#06A77D]" />
                  <p className="text-[#06A77D]">+2.3% growth</p>
                </div>
                <p className="text-sm text-[#666]">Compared to last week</p>
              </div>
            </div>
          </Card>

          {/* Export Options */}
          <Card className="p-6">
            <h3 className="mb-4">Export Forecast</h3>
            <div className="grid grid-cols-4 gap-3">
              <Button variant="outline" className="flex items-center justify-center gap-2">
                <FileText className="w-4 h-4" />
                Export CSV
              </Button>
              <Button variant="outline" className="flex items-center justify-center gap-2">
                <Download className="w-4 h-4" />
                Export PDF
              </Button>
              <Button variant="outline" className="flex items-center justify-center gap-2">
                <Mail className="w-4 h-4" />
                Email Report
              </Button>
              <Button variant="outline" className="flex items-center justify-center gap-2">
                <Calendar className="w-4 h-4" />
                Schedule Forecast
              </Button>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
