import { generateBodiceBlock } from '../../core/drafting/bodice';

interface Props {
  bust: number;
  waist: number;
  hip: number;
  neckWidth: number;
  shoulderLength: number;
  armholeDepth: number;
  constructionMode: string;
  seamAllowance: number;
}

export function PatternPreview({ bust, waist, hip, neckWidth, shoulderLength, armholeDepth, constructionMode, seamAllowance }: Props) {
  const geo = generateBodiceBlock(bust, waist, hip, neckWidth, shoulderLength, armholeDepth, constructionMode, seamAllowance);

  const textStyle = {
    fontSize: "9px",
    fill: "#444",
    fontFamily: "sans-serif",
    paintOrder: "stroke" as const,
    stroke: "#ffffff",
    strokeWidth: "2.5px",
    textAnchor: "middle" as const,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="workspace-placeholder" style={{ flex: 1 }}>
        <svg width="100%" height="100%" viewBox={geo.viewBox} preserveAspectRatio="xMidYMid meet">
          
          {/* HORIZONTAL CONSTRUCTION LINES */}
          <g stroke="#999" strokeWidth="1" strokeDasharray="5,5">
            <line x1={geo.backLines.bust.x1} y1={geo.backLines.bust.y1} x2={geo.backLines.bust.x2} y2={geo.backLines.bust.y2} />
            <line x1={geo.backLines.underBust.x1} y1={geo.backLines.underBust.y1} x2={geo.backLines.underBust.x2} y2={geo.backLines.underBust.y2} />
            <line x1={geo.backLines.waist.x1} y1={geo.backLines.waist.y1} x2={geo.backLines.waist.x2} y2={geo.backLines.waist.y2} />
            <line x1={geo.backLines.hip.x1} y1={geo.backLines.hip.y1} x2={geo.backLines.hip.x2} y2={geo.backLines.hip.y2} />
            
            <line x1={geo.frontLines.bust.x1} y1={geo.frontLines.bust.y1} x2={geo.frontLines.bust.x2} y2={geo.frontLines.bust.y2} />
            <line x1={geo.frontLines.underBust.x1} y1={geo.frontLines.underBust.y1} x2={geo.frontLines.underBust.x2} y2={geo.frontLines.underBust.y2} />
            <line x1={geo.frontLines.waist.x1} y1={geo.frontLines.waist.y1} x2={geo.frontLines.waist.x2} y2={geo.frontLines.waist.y2} />
            <line x1={geo.frontLines.hip.x1} y1={geo.frontLines.hip.y1} x2={geo.frontLines.hip.x2} y2={geo.frontLines.hip.y2} />
          </g>

          {/* PATTERN OUTLINES */}
          <path d={geo.backPath} fill="none" stroke="#333" strokeWidth="2" />
          <path d={geo.frontPath} fill="none" stroke="#333" strokeWidth="2" />

          {/* CORSET SEAMS / DARTS */}
          <path d={geo.backCorsetPath} fill="none" stroke="#d32f2f" strokeWidth="2" />
          <path d={geo.frontCorsetPath} fill="none" stroke="#d32f2f" strokeWidth="2" />
          
          {/* LABELS */}
          
          {/* Center Lines (Rotated) */}
          <text x="155" y="230" fontSize="9px" fill="#444" fontFamily="sans-serif" transform="rotate(-90 155,230)" style={{paintOrder: "stroke", stroke: "#fff", strokeWidth: "2px", textAnchor: "middle"}}>Center Back</text>
          <text x="405" y="230" fontSize="9px" fill="#444" fontFamily="sans-serif" transform="rotate(-90 405,230)" style={{paintOrder: "stroke", stroke: "#fff", strokeWidth: "2px", textAnchor: "middle"}}>Center Front</text>
          
          {/* Panel Names (Staggered so they don't overlap) */}
          <text x={geo.labelPositions.backX} y={geo.labelPositions.y1} style={textStyle}>Back</text>
          <text x={geo.labelPositions.sideBackX} y={geo.labelPositions.y2} style={textStyle}>Side Back</text>
          
          <text x={geo.labelPositions.frontX} y={geo.labelPositions.y1} style={textStyle}>Front</text>
          <text x={geo.labelPositions.sideFrontX} y={geo.labelPositions.y2} style={textStyle}>Side Front</text>

        </svg>
      </div>
      
      {/* LEGEND */}
      <div style={{ display: 'flex', gap: '20px', padding: '10px 20px', fontSize: '12px', color: '#555', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <div style={{ width: '20px', height: '2px', backgroundColor: '#333' }}></div> Pattern outline
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <div style={{ width: '20px', height: '2px', backgroundColor: '#d32f2f' }}></div> {constructionMode === 'corset' ? 'Corset seams' : 'Darts'}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <div style={{ width: '20px', height: '2px', borderBottom: '2px dashed #999', marginBottom: '2px' }}></div> Construction lines
        </div>
      </div>
    </div>
  );
}