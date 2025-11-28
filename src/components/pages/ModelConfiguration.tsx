import { useState } from 'react';
import { Info, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Slider } from '../ui/slider';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';

interface ModelConfigurationProps {
  onBack: () => void;
  onNext: (config: any) => void;
}

export function ModelConfiguration({ onBack, onNext }: ModelConfigurationProps) {
  const [selectedModel, setSelectedModel] = useState('lstm');
  const [lookback, setLookback] = useState([24]);
  const [horizon, setHorizon] = useState([1]);
  const [allFeatures, setAllFeatures] = useState(true);
  const [showLSTMParams, setShowLSTMParams] = useState(true);
  const [lstmLayers, setLstmLayers] = useState([2]);
  const [hiddenSize, setHiddenSize] = useState([128]);
  const [dropout, setDropout] = useState([0.2]);
  const [epochs, setEpochs] = useState([100]);
  const [selectedPreset, setSelectedPreset] = useState('balanced');

  const handleStartTraining = () => {
    onNext({
      model: selectedModel,
      lookback: lookback[0],
      horizon: horizon[0],
      allFeatures,
      lstmLayers: lstmLayers[0],
      hiddenSize: hiddenSize[0],
      dropout: dropout[0],
      epochs: epochs[0],
    });
  };

  return (
    <div className="flex h-full">
      {/* Sidebar Panel */}
      <div className="w-[30%] bg-white border-r border-[#E0E0E0] p-6 overflow-y-auto">
        <h2 className="text-[#1E3A5F] mb-6">Model Configuration</h2>

        {/* Model Selection */}
        <div className="mb-6">
          <Label className="mb-3 block">Model Selection</Label>
          <RadioGroup value={selectedModel} onValueChange={setSelectedModel}>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="lstm" id="lstm" />
                <Label htmlFor="lstm">LSTM</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="xgboost" id="xgboost" />
                <Label htmlFor="xgboost">XGBoost</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="gru" id="gru" />
                <Label htmlFor="gru">GRU</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="prophet" id="prophet" />
                <Label htmlFor="prophet">Prophet</Label>
              </div>
            </div>
          </RadioGroup>
        </div>

        {/* Forecast Settings */}
        <div className="mb-6">
          <h3 className="mb-4">Forecast Settings</h3>
          
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <Label>Lookback Period</Label>
              <span className="text-sm text-[#666]">{lookback[0]}h</span>
            </div>
            <Slider
              value={lookback}
              onValueChange={setLookback}
              min={12}
              max={48}
              step={1}
              className="mb-1"
            />
            <div className="flex justify-between text-xs text-[#999]">
              <span>12h</span>
              <span>48h</span>
            </div>
          </div>

          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <Label>Forecast Horizon</Label>
              <span className="text-sm text-[#666]">{horizon[0]}h</span>
            </div>
            <Slider
              value={horizon}
              onValueChange={setHorizon}
              min={0.25}
              max={4}
              step={0.25}
              className="mb-1"
            />
            <div className="flex justify-between text-xs text-[#999]">
              <span>15m</span>
              <span>4h</span>
            </div>
          </div>
        </div>

        {/* Feature Setup */}
        <div className="mb-6">
          <h3 className="mb-3">Feature Setup</h3>
          <div className="flex items-center space-x-2 mb-2">
            <Checkbox 
              id="allFeatures" 
              checked={allFeatures}
              onCheckedChange={(checked) => setAllFeatures(checked as boolean)}
            />
            <Label htmlFor="allFeatures">All Features</Label>
          </div>
          {!allFeatures && (
            <Button variant="outline" size="sm" className="w-full">
              Customize Features
            </Button>
          )}
        </div>

        {/* LSTM Parameters */}
        {selectedModel === 'lstm' && (
          <div className="mb-6">
            <button
              onClick={() => setShowLSTMParams(!showLSTMParams)}
              className="flex items-center justify-between w-full mb-3"
            >
              <h3>LSTM Parameters</h3>
              {showLSTMParams ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {showLSTMParams && (
              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Label>Layers</Label>
                    <Info className="w-3 h-3 text-[#2E86AB]" />
                    <span className="text-sm text-[#666] ml-auto">{lstmLayers[0]}</span>
                  </div>
                  <Slider
                    value={lstmLayers}
                    onValueChange={setLstmLayers}
                    min={1}
                    max={4}
                    step={1}
                  />
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Label>Hidden Size</Label>
                    <Info className="w-3 h-3 text-[#2E86AB]" />
                    <span className="text-sm text-[#666] ml-auto">{hiddenSize[0]}</span>
                  </div>
                  <Slider
                    value={hiddenSize}
                    onValueChange={setHiddenSize}
                    min={32}
                    max={256}
                    step={16}
                  />
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Label>Dropout</Label>
                    <Info className="w-3 h-3 text-[#2E86AB]" />
                    <span className="text-sm text-[#666] ml-auto">{dropout[0].toFixed(2)}</span>
                  </div>
                  <Slider
                    value={dropout}
                    onValueChange={setDropout}
                    min={0}
                    max={0.5}
                    step={0.05}
                  />
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Label>Epochs</Label>
                    <Info className="w-3 h-3 text-[#2E86AB]" />
                    <span className="text-sm text-[#666] ml-auto">{epochs[0]}</span>
                  </div>
                  <Slider
                    value={epochs}
                    onValueChange={setEpochs}
                    min={10}
                    max={500}
                    step={10}
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        <h1 className="text-[#1E3A5F] mb-6">Configuration Preview</h1>

        {/* Configuration Presets */}
        <Card className="p-6 mb-6">
          <h3 className="mb-4">Configuration Presets</h3>
          <div className="grid grid-cols-4 gap-3">
            {['fast', 'balanced', 'high-accuracy', 'custom'].map((preset) => (
              <button
                key={preset}
                onClick={() => setSelectedPreset(preset)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedPreset === preset
                    ? 'border-[#2E86AB] bg-[#2E86AB]/5'
                    : 'border-[#E0E0E0] hover:border-[#2E86AB]/50'
                }`}
              >
                <p className="capitalize">{preset.replace('-', ' ')}</p>
                {preset === 'balanced' && (
                  <span className="text-xs text-[#06A77D]">Recommended</span>
                )}
              </button>
            ))}
          </div>
        </Card>

        {/* Configuration Summary */}
        <Card className="p-6 mb-6">
          <h3 className="mb-4">Configuration Summary</h3>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-[#666] text-sm mb-1">Model Architecture</p>
              <p className="text-[#1E3A5F]">{selectedModel.toUpperCase()}</p>
            </div>
            <div>
              <p className="text-[#666] text-sm mb-1">Lookback Period</p>
              <p className="text-[#1E3A5F]">{lookback[0]} hours</p>
            </div>
            <div>
              <p className="text-[#666] text-sm mb-1">Forecast Horizon</p>
              <p className="text-[#1E3A5F]">{horizon[0]} hours</p>
            </div>
            <div>
              <p className="text-[#666] text-sm mb-1">Features</p>
              <p className="text-[#1E3A5F]">{allFeatures ? 'All (12)' : 'Custom'}</p>
            </div>
            {selectedModel === 'lstm' && (
              <>
                <div>
                  <p className="text-[#666] text-sm mb-1">LSTM Layers</p>
                  <p className="text-[#1E3A5F]">{lstmLayers[0]}</p>
                </div>
                <div>
                  <p className="text-[#666] text-sm mb-1">Hidden Size</p>
                  <p className="text-[#1E3A5F]">{hiddenSize[0]}</p>
                </div>
              </>
            )}
            <div>
              <p className="text-[#666] text-sm mb-1">Train/Val Split</p>
              <p className="text-[#1E3A5F]">80/20</p>
            </div>
            <div>
              <p className="text-[#666] text-sm mb-1">Est. Training Time</p>
              <p className="text-[#2E86AB]">~8 minutes</p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-[#2E86AB]/5 rounded-lg border border-[#2E86AB]/20">
            <div className="flex items-center gap-2 mb-1">
              <Info className="w-4 h-4 text-[#2E86AB]" />
              <p className="text-[#1E3A5F]">Expected Performance</p>
            </div>
            <p className="text-[#666] text-sm">Based on similar configurations, expected R² score: 0.87 - 0.92</p>
          </div>
        </Card>

        {/* Feature Engineering */}
        <Card className="p-6 mb-6">
          <h3 className="mb-4">Feature Engineering</h3>
          <p className="text-[#666] mb-4">The following feature categories will be automatically generated:</p>
          
          <div className="grid grid-cols-2 gap-3">
            {[
              'Temporal Features',
              'Lag Features',
              'Rolling Statistics',
              'Fourier Terms',
              'Trend Components',
              'Calendar Features'
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#06A77D]" />
                <span className="text-sm">{feature}</span>
              </div>
            ))}
          </div>

          <a href="#" className="text-[#2E86AB] text-sm mt-4 inline-block hover:underline">
            Learn more about feature engineering →
          </a>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button variant="outline" onClick={onBack}>
            Back
          </Button>
          <Button onClick={handleStartTraining} className="bg-[#2E86AB] hover:bg-[#2E86AB]/90">
            Start Training
          </Button>
        </div>
      </div>
    </div>
  );
}
