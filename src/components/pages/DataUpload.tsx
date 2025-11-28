import { useState } from 'react';
import { Upload, CheckCircle2, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';

interface DataUploadProps {
  onNext: () => void;
}

export function DataUpload({ onNext }: DataUploadProps) {
  const [fileUploaded, setFileUploaded] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const mockData = [
    { timestamp: '2024-01-01 00:00:00', l1_p: 245.3, l2_p: 238.7, l3_p: 251.2, temperature: 18.5 },
    { timestamp: '2024-01-01 00:15:00', l1_p: 248.1, l2_p: 241.3, l3_p: 253.8, temperature: 18.3 },
    { timestamp: '2024-01-01 00:30:00', l1_p: 242.6, l2_p: 236.9, l3_p: 249.4, temperature: 18.1 },
    { timestamp: '2024-01-01 00:45:00', l1_p: 251.4, l2_p: 244.2, l3_p: 256.7, temperature: 17.9 },
    { timestamp: '2024-01-01 01:00:00', l1_p: 247.8, l2_p: 240.5, l3_p: 252.3, temperature: 17.8 },
    { timestamp: '2024-01-01 01:15:00', l1_p: 243.9, l2_p: 237.8, l3_p: 248.6, temperature: 17.6 },
    { timestamp: '2024-01-01 01:30:00', l1_p: 249.5, l2_p: 242.7, l3_p: 254.1, temperature: 17.5 },
    { timestamp: '2024-01-01 01:45:00', l1_p: 246.2, l2_p: 239.4, l3_p: 250.8, temperature: 17.3 },
    { timestamp: '2024-01-01 02:00:00', l1_p: 244.7, l2_p: 238.1, l3_p: 249.2, temperature: 17.2 },
    { timestamp: '2024-01-01 02:15:00', l1_p: 250.3, l2_p: 243.6, l3_p: 255.4, temperature: 17.1 },
  ];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    setFileUploaded(true);
  };

  const handleFileInput = () => {
    setFileUploaded(true);
  };

  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="mb-8">
        <h1 className="text-[#1E3A5F] mb-2">Data Upload</h1>
        <p className="text-[#666]">Upload your power consumption dataset to begin</p>
      </div>

      {/* Upload Zone */}
      {!fileUploaded ? (
        <Card className="p-8 mb-6">
          <div
            className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
              dragActive ? 'border-[#2E86AB] bg-[#2E86AB]/5' : 'border-[#E0E0E0]'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <Upload className="w-12 h-12 mx-auto mb-4 text-[#2E86AB]" />
            <h3 className="mb-2">Drag & Drop CSV or browse</h3>
            <p className="text-[#666] mb-4">Maximum file size: 500MB</p>
            <Button onClick={handleFileInput}>Browse Files</Button>
          </div>
        </Card>
      ) : (
        <>
          {/* Data Quality Card */}
          <Card className="p-6 mb-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#06A77D]" />
                <h3>Data Quality Check</h3>
              </div>
              <button
                onClick={() => setShowDetails(!showDetails)}
                className="text-[#2E86AB] flex items-center gap-1"
              >
                {showDetails ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                {showDetails ? 'Hide' : 'Show'} Details
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <p className="text-[#666] text-sm mb-1">Total Records</p>
                <p className="text-[#1E3A5F]">48,576</p>
              </div>
              <div>
                <p className="text-[#666] text-sm mb-1">Date Range</p>
                <p className="text-[#1E3A5F]">Jan 1 - Dec 31, 2024</p>
              </div>
              <div>
                <p className="text-[#666] text-sm mb-1">Completeness</p>
                <div className="flex items-center gap-2">
                  <p className="text-[#06A77D]">98.5%</p>
                  <CheckCircle2 className="w-4 h-4 text-[#06A77D]" />
                </div>
              </div>
            </div>

            {showDetails && (
              <div className="border-t border-[#E0E0E0] pt-4 space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#06A77D]" />
                  <span className="text-sm">Timestamp format valid</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#06A77D]" />
                  <span className="text-sm">No duplicate timestamps</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-[#FFD700]" />
                  <span className="text-sm">732 missing values detected (filled with interpolation)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#06A77D]" />
                  <span className="text-sm">Value ranges within expected bounds</span>
                </div>
              </div>
            )}
          </Card>

          {/* Data Preview Table */}
          <Card className="p-6 mb-6">
            <h3 className="mb-4">Data Preview</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#E0E0E0]">
                    <th className="text-left py-3 px-4 text-[#666]">Timestamp</th>
                    <th className="text-left py-3 px-4 text-[#666]">L1 Power (kW)</th>
                    <th className="text-left py-3 px-4 text-[#666]">L2 Power (kW)</th>
                    <th className="text-left py-3 px-4 text-[#666]">L3 Power (kW)</th>
                    <th className="text-left py-3 px-4 text-[#666]">Temperature (°C)</th>
                  </tr>
                </thead>
                <tbody>
                  {mockData.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#F0F0F0] hover:bg-[#F8F9FA]">
                      <td className="py-3 px-4">{row.timestamp}</td>
                      <td className="py-3 px-4">{row.l1_p}</td>
                      <td className="py-3 px-4">{row.l2_p}</td>
                      <td className="py-3 px-4">{row.l3_p}</td>
                      <td className="py-3 px-4">{row.temperature}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[#666] text-sm mt-3">Showing first 10 of 48,576 records</p>
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setFileUploaded(false)}>
              Cancel
            </Button>
            <Button onClick={onNext} className="bg-[#2E86AB] hover:bg-[#2E86AB]/90">
              Next: Configure Model
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
