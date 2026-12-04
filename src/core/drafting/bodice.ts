export function generateBodiceBlock(
  bust: number, 
  waist: number, 
  hip: number,
  neckWidthInput: number, 
  shoulderLengthInput: number, 
  armholeDepthInput: number,
  constructionMode: string,
  seamAllowance: number
) {
  const scale = 6;
  const startY = 100;
  const armholeDepth = armholeDepthInput * scale;
  const waistDrop = 160;
  const hipDrop = 220; 

  // Widths
  const backBustWidth = (bust / 4) * scale;
  const backWaistWidth = (waist / 4) * scale;
  const backHipWidth = (hip / 4) * scale;

  const frontBustWidth = (bust / 4) * scale + (1.5 * scale); 
  const frontWaistWidth = (waist / 4) * scale + (1.5 * scale);
  const frontHipWidth = (hip / 4) * scale + (1.5 * scale);

  const neckWidth = neckWidthInput * scale;
  const shoulderLength = shoulderLengthInput * scale;
  const shoulderDrop = 1.5 * scale;

  // ==========================================
  // BACK BODICE
  // ==========================================
  const backX = 150;
  const b_cbTop = { x: backX, y: startY };
  const b_neckPoint = { x: backX + neckWidth, y: startY };
  const b_shoulderPoint = { x: backX + neckWidth + shoulderLength, y: startY + shoulderDrop };
  const b_armpitPoint = { x: backX + backBustWidth, y: startY + armholeDepth };
  
  const b_sideWaistPoint = { x: backX + backWaistWidth, y: startY + waistDrop };
  const b_cbHip = { x: backX, y: startY + hipDrop };
  const b_sideHipPoint = { x: backX + backHipWidth, y: startY + hipDrop };

  const backSeamWaistX = backX + (backWaistWidth * 0.5);

  const backPath = `
    M ${b_cbTop.x} ${b_cbTop.y} 
    L ${b_neckPoint.x} ${b_neckPoint.y} 
    L ${b_shoulderPoint.x} ${b_shoulderPoint.y} 
    Q ${backX + backBustWidth - 15} ${startY + (armholeDepth * 0.4)} ${b_armpitPoint.x} ${b_armpitPoint.y}
    Q ${backX + backBustWidth + 5} ${startY + waistDrop} ${b_sideWaistPoint.x} ${b_sideWaistPoint.y}
    Q ${backX + backHipWidth} ${startY + waistDrop + 30} ${b_sideHipPoint.x} ${b_sideHipPoint.y}
    L ${b_cbHip.x} ${b_cbHip.y}
    Z
  `;

  let backCorsetPath = "";
  if (constructionMode === 'corset') {
    const startSeamX = b_neckPoint.x + (shoulderLength * 0.5);
    const hipSeamX = backX + (backHipWidth * 0.5);
    backCorsetPath = `
      M ${startSeamX} ${b_shoulderPoint.y}
      Q ${backX + backBustWidth * 0.5} ${startY + armholeDepth * 0.8} ${backSeamWaistX} ${startY + waistDrop}
      Q ${backX + backHipWidth * 0.5} ${startY + waistDrop + 20} ${hipSeamX} ${startY + hipDrop}
    `;
  } else {
    const dartX = backX + (backWaistWidth * 0.6);
    backCorsetPath = `M ${dartX - 10} ${startY + waistDrop} L ${dartX} ${startY + waistDrop - 60} L ${dartX + 10} ${startY + waistDrop}`;
  }

  // ==========================================
  // FRONT BODICE
  // ==========================================
  const frontX = 400; 
  const frontNeckDrop = 3 * scale; 

  const f_cfTop = { x: frontX, y: startY }; 
  const f_neckPoint = { x: frontX + neckWidth, y: startY + frontNeckDrop };
  const f_shoulderPoint = { x: frontX + neckWidth + shoulderLength, y: startY + shoulderDrop };
  const f_armpitPoint = { x: frontX + frontBustWidth, y: startY + armholeDepth };
  
  const f_sideWaistPoint = { x: frontX + frontWaistWidth, y: startY + waistDrop };
  const f_cfHip = { x: frontX, y: startY + hipDrop };
  const f_sideHipPoint = { x: frontX + frontHipWidth, y: startY + hipDrop };

  const frontSeamWaistX = frontX + (frontWaistWidth * 0.5);

  const frontPath = `
    M ${f_cfTop.x} ${f_cfTop.y} 
    Q ${f_cfTop.x + (neckWidth * 0.5)} ${startY + frontNeckDrop} ${f_neckPoint.x} ${f_neckPoint.y}
    L ${f_shoulderPoint.x} ${f_shoulderPoint.y} 
    Q ${frontX + frontBustWidth - 20} ${startY + (armholeDepth * 0.3)} ${f_armpitPoint.x} ${f_armpitPoint.y}
    Q ${frontX + frontBustWidth + 5} ${startY + waistDrop} ${f_sideWaistPoint.x} ${f_sideWaistPoint.y}
    Q ${frontX + frontHipWidth} ${startY + waistDrop + 30} ${f_sideHipPoint.x} ${f_sideHipPoint.y}
    L ${f_cfHip.x} ${f_cfHip.y}
    Z
  `;

  let frontCorsetPath = "";
  if (constructionMode === 'corset') {
    const startSeamX = f_armpitPoint.x - 15;
    const startSeamY = f_armpitPoint.y + 5;
    const hipSeamX = frontX + (frontHipWidth * 0.5);

    frontCorsetPath = `
      M ${startSeamX} ${startSeamY}
      Q ${frontX + frontBustWidth * 0.5} ${startY + armholeDepth * 1.2} ${frontSeamWaistX} ${startY + waistDrop}
      Q ${frontX + frontHipWidth * 0.5} ${startY + waistDrop + 20} ${hipSeamX} ${startY + hipDrop}
    `;
  } else {
    const dartX = frontX + (frontWaistWidth * 0.6);
    frontCorsetPath = `M ${dartX - 15} ${startY + waistDrop} L ${dartX} ${startY + waistDrop - 80} L ${dartX + 15} ${startY + waistDrop}`;
  }

  // Construction Lines
  const bustY = startY + armholeDepth;
  const underBustY = startY + armholeDepth + 30;
  const waistY = startY + waistDrop;
  const hipY = startY + hipDrop;

  const backLines = {
    bust: { x1: backX, y1: bustY, x2: backX + backBustWidth, y2: bustY },
    underBust: { x1: backX, y1: underBustY, x2: backX + (backBustWidth * 0.9), y2: underBustY },
    waist: { x1: backX, y1: waistY, x2: backX + backWaistWidth, y2: waistY },
    hip: { x1: backX, y1: hipY, x2: backX + backHipWidth, y2: hipY },
  };

  const frontLines = {
    bust: { x1: frontX, y1: bustY, x2: frontX + frontBustWidth, y2: bustY },
    underBust: { x1: frontX, y1: underBustY, x2: frontX + (frontBustWidth * 0.9), y2: underBustY },
    waist: { x1: frontX, y1: waistY, x2: frontX + frontWaistWidth, y2: waistY },
    hip: { x1: frontX, y1: hipY, x2: frontX + frontHipWidth, y2: hipY },
  };

  const backDxf = [
    [b_cbTop.x, b_cbTop.y], [b_neckPoint.x, b_neckPoint.y], [b_shoulderPoint.x, b_shoulderPoint.y],
    [b_armpitPoint.x, b_armpitPoint.y], [b_sideWaistPoint.x, b_sideWaistPoint.y], 
    [b_sideHipPoint.x, b_sideHipPoint.y], [b_cbHip.x, b_cbHip.y], [b_cbTop.x, b_cbTop.y]
  ];

  const frontDxf = [
    [f_cfTop.x, f_cfTop.y], [f_neckPoint.x, f_neckPoint.y], [f_shoulderPoint.x, f_shoulderPoint.y],
    [f_armpitPoint.x, f_armpitPoint.y], [f_sideWaistPoint.x, f_sideWaistPoint.y],
    [f_sideHipPoint.x, f_sideHipPoint.y], [f_cfHip.x, f_cfHip.y], [f_cfTop.x, f_cfTop.y]
  ];

  // Staggered label positions to prevent overlap
  const labelPositions = {
    backX: backX + (backSeamWaistX - backX) * 0.5,
    sideBackX: backSeamWaistX + (b_armpitPoint.x - backSeamWaistX) * 0.5,
    frontX: frontX + (frontSeamWaistX - frontX) * 0.5,
    sideFrontX: frontSeamWaistX + (f_armpitPoint.x - frontSeamWaistX) * 0.5,
    y1: startY + (waistDrop * 0.35), // Higher up for "Back" and "Front"
    y2: startY + (waistDrop * 0.65), // Lower down for "Side Back" and "Side Front"
  };

  const viewBox = "80 40 550 400";

  return { 
    backPath, frontPath, 
    backCorsetPath, frontCorsetPath,
    backLines, frontLines,
    backDxf, frontDxf,
    labelPositions,
    viewBox 
  };
}