import { useState, useEffect } from 'react';
import { CheckCircle2, Loader2, Pause, Square } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Progress } from '../ui/progress';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface TrainingProgressProps {
  onComplete: () => void;
}

export function TrainingProgress({ onComplete }: TrainingProgressProps) {
  const [progress, setProgress] = useState(0);
  const [currentEpoch, setCurrentEpoch] = useState(0);
  const [currentStage, setCurrentStage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const stages = [
    { id: 1, name: 'Data Cleaning', status: 'completed', time: '45s' },
    { id: 2, name: 'Feature Engineering', status: 'completed', time: '1m 23s' },
    { id: 3, name: 'Data Preparation', status: 'completed', time: '38s' },
    { id: 4, name: 'Model Training', status: 'active', time: '5m 12s' },
    { id: 5, name: 'Generating Visualizations', status: 'pending', time: '-' },
  ];

  const [lossData, setLossData] = useState([
    { epoch: 0, trainLoss: 0.245, valLoss: 0.268 },
    { epoch: 10, trainLoss: 0.189, valLoss: 0.215 },
    { epoch: 20, trainLoss: 0.142, valLoss: 0.178 },
    { epoch: 30, trainLoss: 0.108, valLoss: 0.152 },
    { epoch: 40, trainLoss: 0.087, valLoss: 0.138 },
  ]);

  const logs = [
    { time: '14:23:45', message: 'Training started with LSTM configuration' },
    { time: '14:24:30', message: 'Data preprocessing completed - 48,576 samples' },
    { time: '14:25:15', message: 'Feature engineering completed - 12 features generated' },
    { time: '14:26:00', message: 'Training/validation split: 38,860 / 9,716 samples' },
    { time: '14:26:45', message: 'Model training in progress - Epoch 45/100' },
    { time: '14:27:12', message: 'Validation loss improved: 0.152 → 0.138' },
  ];

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onComplete(), 1000);
          return 100;
        }
        return prev + 1;
      });

      setCurrentEpoch((prev) => {
        if (prev >= 100) return 100;
        return prev + 1;
      });

      // Update stage based on progress
      if (progress < 20) setCurrentStage(0);
      else if (progress < 35) setCurrentStage(1);
      else if (progress < 45) setCurrentStage(2);
      else if (progress < 90) setCurrentStage(3);
      else setCurrentStage(4);

      // Add loss data points periodically
      if (currentEpoch % 10 === 0 && currentEpoch > 0 && currentEpoch <= 100) {
        setLossData((prev) => [
          ...prev,
          {
            epoch: currentEpoch,
            trainLoss: Math.max(0.02, 0.25 - currentEpoch * 0.002 + Math.random() * 0.01),
            valLoss: Math.max(0.03, 0.27 - currentEpoch * 0.0019 + Math.random() * 0.015),
          },
        ]);
      }
    }, 200);

    return () => clearInterval(interval);
  }, [progress, currentEpoch, isPaused, onComplete]);

  const eta = Math.max(0, Math.ceil((100 - progress) * 0.12)); // seconds

  return (
    <div className="max-w-5xl mx-auto p-8">
      <div className="mb-8">
        <h1 className="text-[#1E3A5F] mb-2">Training Progress</h1>
        <p className="text-[#666]">Your model is being trained. This may take several minutes.</p>
      </div>

      {/* Progress Bar */}
      <Card className="p-6 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3>Overall Progress</h3>
          <div className="text-right">
            <p className="text-[#1E3A5F]">{progress}%</p>
            <p className="text-[#666] text-sm">ETA: {eta}s</p>
          </div>
        </div>
        <Progress value={progress} className="h-3" />
      </Card>

      {/* Pipeline Timeline */}
      <Card className="p-6 mb-6">
        <h3 className="mb-4">Pipeline Stages</h3>
        <div className="space-y-3">
          {stages.map((stage, idx) => (
            <div
              key={stage.id}
              className={`flex items-center gap-4 p-3 rounded-lg ${
                idx === currentStage ? 'bg-[#2E86AB]/5 border border-[#2E86AB]/20' : ''
              }`}
            >
              <div className="flex items-center gap-3 flex-1">
                {stage.status === 'completed' ? (
                  <CheckCircle2 className="w-5 h-5 text-[#06A77D]" />
                ) : stage.status === 'active' ? (
                  <Loader2 className="w-5 h-5 text-[#2E86AB] animate-spin" />
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-[#E0E0E0]" />
                )}
                <div>
                  <p className="text-[#1E3A5F]">{stage.name}</p>
                  {stage.status === 'active' && (
                    <p className="text-[#2E86AB] text-sm">In progress...</p>
                  )}
                </div>
              </div>
              <span className="text-[#666] text-sm">{stage.time}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Live Metrics */}
      <Card className="p-6 mb-6">
        <h3 className="mb-4">Live Training Metrics</h3>
        
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div>
            <p className="text-[#666] text-sm mb-1">Current Epoch</p>
            <p className="text-[#1E3A5F]">{currentEpoch} / 100</p>
          </div>
          <div>
            <p className="text-[#666] text-sm mb-1">Train Loss</p>
            <p className="text-[#2E86AB]">{lossData[lossData.length - 1]?.trainLoss.toFixed(4) || '-'}</p>
          </div>
          <div>
            <p className="text-[#666] text-sm mb-1">Validation Loss</p>
            <p className="text-[#E63946]">{lossData[lossData.length - 1]?.valLoss.toFixed(4) || '-'}</p>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={lossData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
            <XAxis 
              dataKey="epoch" 
              label={{ value: 'Epoch', position: 'insideBottom', offset: -5 }}
            />
            <YAxis 
              label={{ value: 'Loss', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="trainLoss" 
              stroke="#2E86AB" 
              strokeWidth={2}
              name="Training Loss"
              dot={false}
            />
            <Line 
              type="monotone" 
              dataKey="valLoss" 
              stroke="#E63946" 
              strokeWidth={2}
              name="Validation Loss"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* System Resources */}
      <Card className="p-6 mb-6">
        <h3 className="mb-4">System Resources</h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-[#666] text-sm mb-2">GPU Utilization</p>
            <Progress value={78} className="mb-1" />
            <p className="text-sm">78%</p>
          </div>
          <div>
            <p className="text-[#666] text-sm mb-2">Memory Usage</p>
            <Progress value={62} className="mb-1" />
            <p className="text-sm">4.8 GB / 8 GB</p>
          </div>
          <div>
            <p className="text-[#666] text-sm mb-2">Temperature</p>
            <Progress value={68} className="mb-1" />
            <p className="text-sm">68°C</p>
          </div>
        </div>
      </Card>

      {/* Activity Log */}
      <Card className="p-6 mb-6">
        <h3 className="mb-4">Activity Log</h3>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {logs.map((log, idx) => (
            <div key={idx} className="flex gap-3 text-sm">
              <span className="text-[#999] shrink-0">{log.time}</span>
              <span className="text-[#666]">{log.message}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Control Buttons */}
      <div className="flex justify-center gap-3">
        <Button
          variant="outline"
          onClick={() => setIsPaused(!isPaused)}
          disabled={progress >= 100}
        >
          <Pause className="w-4 h-4 mr-2" />
          {isPaused ? 'Resume' : 'Pause'}
        </Button>
        <Button
          variant="outline"
          className="border-[#E63946] text-[#E63946] hover:bg-[#E63946]/10"
          disabled={progress >= 100}
        >
          <Square className="w-4 h-4 mr-2" />
          Stop Training
        </Button>
      </div>
    </div>
  );
}
