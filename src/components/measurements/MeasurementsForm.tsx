import { parseFraction } from '../../utils/parseFraction';

interface Props {
  measurements: any;
  onChange: (key: string, value: any) => void;
}

export function MeasurementsForm({ measurements, onChange }: Props) {
  const handleTextChange = (key: string, val: string) => {
    onChange(key, parseFraction(val));
  };

  return (
    <div className="form-container">
      
      <h2>DESIGN SETTINGS</h2>
      <div className="input-group">
        <label>Garment Preset</label>
        <select 
          value={measurements.preset} 
          onChange={(e) => onChange('preset', e.target.value)}
          className="select-input"
        >
          <option value="Raven">Raven</option>
          <option value="Ulyana">Ulyana</option>
          <option value="Brigitte">Brigitte</option>
          <option value="Fiamma">Fiamma</option>
          <option value="Calysto">Calysto</option>
        </select>
      </div>

      <div className="input-group">
        <label>Construction Mode</label>
        <select 
          value={measurements.constructionMode} 
          onChange={(e) => onChange('constructionMode', e.target.value)}
          className="select-input"
        >
          <option value="straight">Straight Lines</option>
          <option value="corset">Corset Lines</option>
        </select>
      </div>

      <div className="input-group">
        <label>Seam Allowance (inches)</label>
        <input 
          type="number" 
          step="0.125"
          value={measurements.seamAllowance}
          onChange={(e) => onChange('seamAllowance', Number(e.target.value))} 
        />
      </div>

      <hr style={{ border: '0', borderTop: '1px solid #eee', margin: '20px 0' }} />

      <h2>BODY</h2>
      <div className="input-group">
        <label>Bust <span className="hint">(fullest part)</span></label>
        <input type="text" defaultValue={measurements.bust} onChange={(e) => handleTextChange('bust', e.target.value)} />
      </div>
      <div className="input-group">
        <label>Under bust <span className="hint">(needed for dart)</span></label>
        <input type="text" defaultValue={measurements.underBust} onChange={(e) => handleTextChange('underBust', e.target.value)} />
      </div>
      <div className="input-group">
        <label>Waist</label>
        <input type="text" defaultValue={measurements.waist} onChange={(e) => handleTextChange('waist', e.target.value)} />
      </div>
      <div className="input-group">
        <label>Hip</label>
        <input type="text" defaultValue={measurements.hip} onChange={(e) => handleTextChange('hip', e.target.value)} />
      </div>

      <h2 style={{ marginTop: '30px', fontSize: '12px', color: '#777' }}>
        STANDARD MEASUREMENTS
      </h2>
      <div className="input-group">
        <label>Front waist length</label>
        <input type="text" defaultValue="20" onChange={(e) => handleTextChange('frontWaistLength', e.target.value)} />
      </div>
      <div className="input-group">
        <label>Neck to bust line</label>
        <input type="text" defaultValue="9 1/4" onChange={(e) => handleTextChange('neckToBust', e.target.value)} />
      </div>
      <div className="input-group">
        <label>Bust line to waist</label>
        <input type="text" defaultValue="8 3/4" onChange={(e) => handleTextChange('bustToWaist', e.target.value)} />
      </div>
      <div className="input-group">
        <label>Base neck width</label>
        <input type="text" defaultValue="2 7/8" onChange={(e) => handleTextChange('baseNeckWidth', e.target.value)} />
      </div>
      <div className="input-group">
        <label>Shoulder length</label>
        <input type="text" defaultValue="5 3/4" onChange={(e) => handleTextChange('shoulderLength', e.target.value)} />
      </div>
    </div>
  );
}