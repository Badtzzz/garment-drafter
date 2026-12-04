import { useState } from 'react';
import { MeasurementsForm } from './components/measurements/MeasurementsForm';
import { PatternPreview } from './components/preview/PatternPreview';
import { exportBodiceDxf, getBodiceDxfString } from './core/export/testExport';
import { formatFraction } from './utils/parseFraction';
import './App.css';

export default function App() {
  const [measurements, setMeasurements] = useState({
    preset: 'Raven',
    constructionMode: 'corset',
    seamAllowance: 0.5,
    
    bust: 36,
    underBust: 30,
    waist: 28,
    hip: 38,
    
    frontWaistLength: 20,
    neckToBust: 9.25,
    bustToWaist: 8.75,
    baseNeckWidth: 2.875,
    shoulderLength: 5.75,
    armholeDepth: 9,
  });

  const handleMeasurementChange = (key: string, value: any) => {
    setMeasurements((prev) => ({ ...prev, [key]: value }));
  };

  const handleCopyDxf = () => {
    try {
      const dxfText = getBodiceDxfString(
        measurements.bust, measurements.waist, measurements.baseNeckWidth, 
        measurements.shoulderLength, measurements.armholeDepth,
        measurements.constructionMode, measurements.seamAllowance
      );
      navigator.clipboard.writeText(dxfText);
      alert("DXF text copied to clipboard!");
    } catch (err) {
      alert("Failed to copy.");
    }
  };

  const resultingUnderBust = measurements.underBust * 1.1 + 1;
  const resultingWaist = measurements.waist / 2 + 1;
  const resultingHip = measurements.hip / 2 + 1;

  return (
    <div className="app-layout">
      <aside className="left-panel">
        <h1>Bodice Block Drafter</h1>
        <MeasurementsForm 
          measurements={measurements} 
          onChange={handleMeasurementChange} 
        />
      </aside>

      <main className="right-panel">
        
        {/* TOP BAR */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', flexShrink: 0 }}>
          <button 
            onClick={handleCopyDxf}
            style={{ padding: '10px 20px', backgroundColor: '#ffffff', color: '#333', border: '1px solid #ccc', borderRadius: '6px', fontWeight: 600, cursor: 'pointer' }}
          >
            Copy DXF text
          </button>
          <button 
            onClick={() => exportBodiceDxf(
              measurements.bust, 
              measurements.waist, 
              measurements.hip, // <-- ADD THIS LINE
              measurements.baseNeckWidth, 
              measurements.shoulderLength, 
              measurements.armholeDepth,
              measurements.constructionMode, 
              measurements.seamAllowance
            )}
            style={{ padding: '10px 20px', backgroundColor: '#8ba888', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 600, cursor: 'pointer' }}
          >
            Download DXF
          </button>
        </div>

        {/* CANVAS */}
        <PatternPreview 
          bust={measurements.bust} 
          waist={measurements.waist} 
          hip={measurements.hip} // <-- ADD THIS LINE
          neckWidth={measurements.baseNeckWidth}
          shoulderLength={measurements.shoulderLength}
          armholeDepth={measurements.armholeDepth}
          constructionMode={measurements.constructionMode}
          seamAllowance={measurements.seamAllowance}
        />

        {/* RESULTS GRID - ROW 1 */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', flexShrink: 0 }}>
          <div className="result-box">
            <div className="result-value">{formatFraction(resultingUnderBust)} in</div>
            <div className="result-label">Resulting under bust</div>
          </div>
          <div className="result-box">
            <div className="result-value">{formatFraction(resultingWaist)} in</div>
            <div className="result-label">Resulting 1 below waist</div>
          </div>
          <div className="result-box">
            <div className="result-value">{formatFraction(resultingHip)} in</div>
            <div className="result-label">Resulting first hip</div>
          </div>
          <div className="result-box">
            <div className="result-value">{formatFraction(measurements.armholeDepth)} in</div>
            <div className="result-label">Resulting armhole</div>
          </div>
        </div>

      </main>
    </div>
  );
}