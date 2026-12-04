import * as dxfWriter from 'dxf-writer';
import { generateBodiceBlock } from '../drafting/bodice';

const Drawing = (dxfWriter as any).default || dxfWriter;

export function getBodiceDxfString(
  bust: number, waist: number, hip: number, neckWidth: number, shoulderLength: number, armholeDepth: number,
  constructionMode: string, seamAllowance: number
) {
  const geo = generateBodiceBlock(bust, waist, hip, neckWidth, shoulderLength, armholeDepth, constructionMode, seamAllowance);
  
  const d = new Drawing();
  d.setUnits('Inches');
  
  // Create our CAD Layers
  d.addLayer('OUTLINE', 7, 'CONTINUOUS'); // White
  d.addLayer('CONSTRUCTION', 8, 'DASHED'); // Gray
  d.addLayer('CORSET_SEAMS', 1, 'CONTINUOUS'); // Red
  d.addLayer('SEAM_ALLOWANCE', 3, 'DASHED'); // Green

  // 1. Draw Outlines
  d.setActiveLayer('OUTLINE');
  d.drawPolyline(geo.backDxf as any, false);
  d.drawPolyline(geo.frontDxf as any, false);

  // 2. Draw Construction Lines (Bust, Waist, Hip)
  d.setActiveLayer('CONSTRUCTION');
  // Back lines
  d.drawLine(geo.backLines.bust.x1, geo.backLines.bust.y1, geo.backLines.bust.x2, geo.backLines.bust.y2);
  d.drawLine(geo.backLines.underBust.x1, geo.backLines.underBust.y1, geo.backLines.underBust.x2, geo.backLines.underBust.y2);
  d.drawLine(geo.backLines.waist.x1, geo.backLines.waist.y1, geo.backLines.waist.x2, geo.backLines.waist.y2);
  d.drawLine(geo.backLines.hip.x1, geo.backLines.hip.y1, geo.backLines.hip.x2, geo.backLines.hip.y2);
  // Front lines
  d.drawLine(geo.frontLines.bust.x1, geo.frontLines.bust.y1, geo.frontLines.bust.x2, geo.frontLines.bust.y2);
  d.drawLine(geo.frontLines.underBust.x1, geo.frontLines.underBust.y1, geo.frontLines.underBust.x2, geo.frontLines.underBust.y2);
  d.drawLine(geo.frontLines.waist.x1, geo.frontLines.waist.y1, geo.frontLines.waist.x2, geo.frontLines.waist.y2);
  d.drawLine(geo.frontLines.hip.x1, geo.frontLines.hip.y1, geo.frontLines.hip.x2, geo.frontLines.hip.y2);

  // 3. Draw Corset Seams
  d.setActiveLayer('CORSET_SEAMS');
  // For DXF, we approximate curves with lines for simplicity, but we can use polylines. 
  // Let's just draw straight lines for the DXF to keep it editable in AutoCAD.
  const backSeamStart = geo.backLines.bust.x1 + (geo.backLines.bust.x2 - geo.backLines.bust.x1) * 0.4;
  const backSeamEnd = geo.backLines.hip.x1 + (geo.backLines.hip.x2 - geo.backLines.hip.x1) * 0.5;
  d.drawLine(backSeamStart, geo.backLines.bust.y1, backSeamEnd, geo.backLines.hip.y1);

  const frontSeamStart = geo.frontLines.bust.x1 + (geo.frontLines.bust.x2 - geo.frontLines.bust.x1) * 0.6;
  const frontSeamEnd = geo.frontLines.hip.x1 + (geo.frontLines.hip.x2 - geo.frontLines.hip.x1) * 0.5;
  d.drawLine(frontSeamStart, geo.frontLines.bust.y1, frontSeamEnd, geo.frontLines.hip.y1);

  // 4. Draw Seam Allowance (Simplified Bounding Box Offset for DXF)
  if (seamAllowance > 0) {
    d.setActiveLayer('SEAM_ALLOWANCE');
    const sa = seamAllowance;
    
    // Back SA
    const bDxf = geo.backDxf;
    const backSaDxf = [
      [bDxf[0][0] - sa, bDxf[0][1] - sa],
      [bDxf[2][0] + sa, bDxf[2][1] - sa],
      [bDxf[4][0] + sa, bDxf[4][1] + sa],
      [bDxf[6][0] - sa, bDxf[6][1] + sa],
      [bDxf[0][0] - sa, bDxf[0][1] - sa]
    ];
    d.drawPolyline(backSaDxf as any, false);

    // Front SA
    const fDxf = geo.frontDxf;
    const frontSaDxf = [
      [fDxf[0][0] - sa, fDxf[0][1] - sa],
      [fDxf[2][0] + sa, fDxf[2][1] - sa],
      [fDxf[4][0] + sa, fDxf[4][1] + sa],
      [fDxf[6][0] - sa, fDxf[6][1] + sa],
      [fDxf[0][0] - sa, fDxf[0][1] - sa]
    ];
    d.drawPolyline(frontSaDxf as any, false);
  }

  d.generateAutocadExtras();
  return d.toDxfString();
}

export function exportBodiceDxf(
  bust: number, waist: number, hip: number, neckWidth: number, shoulderLength: number, armholeDepth: number,
  constructionMode: string, seamAllowance: number
) {
  try {
    const dxfText = getBodiceDxfString(bust, waist, hip, neckWidth, shoulderLength, armholeDepth, constructionMode, seamAllowance);
    const blob = new Blob([dxfText], { type: 'application/dxf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bodice_block.dxf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  } catch (err) {
    console.error(err);
    alert('Export failed: ' + (err instanceof Error ? err.message : String(err)));
  }
}