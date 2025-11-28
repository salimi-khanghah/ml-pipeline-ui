import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { DataUpload } from './components/pages/DataUpload';
import { ModelConfiguration } from './components/pages/ModelConfiguration';
import { TrainingProgress } from './components/pages/TrainingProgress';
import { Results } from './components/pages/Results';
import { ModelComparison } from './components/pages/ModelComparison';
import { Predictions } from './components/pages/Predictions';

export type Page = 'upload' | 'configure' | 'train' | 'results' | 'compare' | 'predict';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('upload');
  const [uploadedData, setUploadedData] = useState(false);
  const [modelConfig, setModelConfig] = useState<any>(null);
  const [trainingComplete, setTrainingComplete] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'upload':
        return <DataUpload onNext={() => {
          setUploadedData(true);
          setCurrentPage('configure');
        }} />;
      case 'configure':
        return <ModelConfiguration 
          onBack={() => setCurrentPage('upload')}
          onNext={(config) => {
            setModelConfig(config);
            setCurrentPage('train');
          }}
        />;
      case 'train':
        return <TrainingProgress 
          onComplete={() => {
            setTrainingComplete(true);
            setCurrentPage('results');
          }}
        />;
      case 'results':
        return <Results onCompare={() => setCurrentPage('compare')} />;
      case 'compare':
        return <ModelComparison />;
      case 'predict':
        return <Predictions />;
      default:
        return <DataUpload onNext={() => setCurrentPage('configure')} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#F8F9FA]">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1 overflow-auto">
        {renderPage()}
      </main>
    </div>
  );
}
