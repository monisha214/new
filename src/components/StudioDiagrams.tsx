import React from 'react';

interface StudioDiagramProps {
  kind: string;
  title?: string;
}

/**
 * Precision custom-illustrated studio schematics for camera framing, angles,
 * lighting setups, progressive concepts, timing beats, and garment editing.
 * Clearly labeled as instructional studio diagrams rather than misleading photos.
 */
export function StudioDiagram({ kind, title }: StudioDiagramProps) {
  const bg = '#FAF4F7';
  const ink = '#4E4752';
  const pink = '#E88BB5';
  const deepPink = '#D85B91';
  const gold = '#D4AF77';

  // Helper figure silhouette
  const renderPerson = (x: number, y: number, scale = 1, pose: 'front' | 'side' | 'rear' = 'front') => (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Head */}
      <ellipse cx="0" cy="-58" rx={pose === 'side' ? 11 : 13} ry="16" fill="#8C5B47" />
      {/* Hair */}
      <path
        d={
          pose === 'rear'
            ? 'M-15,-60 C-16,-78 16,-78 15,-60 C17,-34 15,-12 10,-6 L-10,-6 C-15,-12 -17,-34 -15,-60 Z'
            : 'M-14,-60 C-15,-77 15,-77 14,-60 C16,-40 16,-24 12,-14 C9,-22 10,-40 8,-52 C3,-56 -3,-56 -8,-52 C-10,-40 -9,-22 -12,-14 C-16,-24 -16,-40 -14,-60 Z'
        }
        fill="#2A2429"
      />
      {/* Blazer / Torso */}
      <path d="M-19,-36 C-21,-40 -8,-43 0,-43 C8,-43 21,-40 19,-36 L17,12 L-17,12 Z" fill="#F2BACF" stroke={deepPink} strokeWidth="1" />
      {/* Trousers */}
      <path d="M-16,12 L16,12 L14,68 L4,68 L0,26 L-4,68 L-14,68 Z" fill="#F7F1E5" stroke="#D1C7B8" strokeWidth="1" />
      {/* Heels */}
      <path d="M-14,68 L-4,68 L-4,75 L-17,75 Z" fill="#E6DAC9" />
      <path d="M4,68 L14,68 L17,75 L4,75 Z" fill="#E6DAC9" />
    </g>
  );

  // Camera Framing crop overlays
  const framingBoxes: Record<string, { box: [number, number, number, number]; label: string }> = {
    'frame-ecu': { box: [82, 22, 56, 36], label: 'ECU · Eyes & Cheekbone Macro' },
    'frame-mcu': { box: [68, 12, 84, 72], label: 'MCU · Mid-Chest Up' },
    'frame-cowboy': { box: [56, 10, 108, 118], label: 'Cowboy · Mid-Thigh Up' },
    'frame-3q': { box: [52, 10, 116, 134], label: '3/4 Shot · Below Knees Up' },
    'frame-ews': { box: [10, 8, 200, 164], label: 'EWS · Tiny Figure in Environment' },
  };

  if (framingBoxes[kind]) {
    const cfg = framingBoxes[kind];
    const isEws = kind === 'frame-ews';
    return (
      <svg viewBox="0 0 220 180" className="w-full h-full" aria-label={title || cfg.label}>
        <rect width="220" height="180" fill={bg} />
        {/* Architectural setting lines */}
        <line x1="0" y1="158" x2="220" y2="158" stroke="#DEC9D3" strokeWidth="1.5" />
        <rect x="18" y="20" width="44" height="138" rx="22" fill="none" stroke="#E8D2DC" strokeWidth="1.2" />
        <rect x="158" y="20" width="44" height="138" rx="22" fill="none" stroke="#E8D2DC" strokeWidth="1.2" />
        {renderPerson(110, isEws ? 132 : 95, isEws ? 0.34 : 0.92)}
        {/* Dimmed outside crop */}
        <rect
          x={cfg.box[0]}
          y={cfg.box[1]}
          width={cfg.box[2]}
          height={cfg.box[3]}
          fill="rgba(255,253,245,0.18)"
          stroke={deepPink}
          strokeWidth="2.2"
          strokeDasharray="5 3"
        />
        {/* Corner brackets */}
        <circle cx={cfg.box[0]} cy={cfg.box[1]} r="3" fill={deepPink} />
        <circle cx={cfg.box[0] + cfg.box[2]} cy={cfg.box[1]} r="3" fill={deepPink} />
        <circle cx={cfg.box[0]} cy={cfg.box[1] + cfg.box[3]} r="3" fill={deepPink} />
        <circle cx={cfg.box[0] + cfg.box[2]} cy={cfg.box[1] + cfg.box[3]} r="3" fill={deepPink} />
        <text x="110" y="172" textAnchor="middle" fill={ink} fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
          {cfg.label}
        </text>
      </svg>
    );
  }

  // Camera Angles
  if (kind.startsWith('ang-')) {
    const angleDescriptions: Record<string, string> = {
      'ang-eye': 'Camera Level at Eye Height (0°)',
      'ang-high': 'Camera Elevated Looking Down (~35°)',
      'ang-low': 'Camera Low Looking Upward (~25°)',
      'ang-birds': '90° Overhead Flat-Lay View',
      'ang-worms': 'Floor Level Looking Steeply Up',
      'ang-dutch': '20° Tilted Horizon Line',
      'ang-ots': 'Framed Past Foreground Shoulder',
      'ang-pov': 'First-Person Hands & Desk View',
      'ang-front': 'Symmetrical Straight-On Front',
      'ang-3q': '45° Three-Quarter Turn',
      'ang-side': '90° Side Silhouette Profile',
      'ang-rear': 'Camera Directly Behind Subject',
    };

    const camY = kind === 'ang-high' ? 34 : kind === 'ang-low' ? 128 : kind === 'ang-birds' ? 20 : kind === 'ang-worms' ? 148 : 74;
    const camX = kind === 'ang-birds' ? 110 : 34;

    return (
      <svg viewBox="0 0 220 180" className="w-full h-full" aria-label={angleDescriptions[kind]}>
        <rect width="220" height="180" fill={bg} />
        {kind === 'ang-dutch' ? (
          <g transform="rotate(-14 110 90)">
            <line x1="-10" y1="146" x2="230" y2="146" stroke="#DEC9D3" strokeWidth="1.5" strokeDasharray="4 3" />
            {renderPerson(125, 92, 0.85)}
          </g>
        ) : kind === 'ang-birds' ? (
          <g>
            {/* Top-down desk circle & props */}
            <circle cx="110" cy="96" r="52" fill="#FFFDF8" stroke="#DEC9D3" strokeWidth="1.5" />
            <rect x="86" y="74" width="32" height="42" rx="3" fill="#F8C8DC" stroke={deepPink} strokeWidth="1.2" />
            <circle cx="136" cy="86" r="11" fill="#EFE4D6" stroke={gold} strokeWidth="1.2" />
            <circle cx="136" cy="86" r="7" fill="#9E6E52" />
            {/* Camera icon overhead */}
            <rect x="98" y="12" width="24" height="14" rx="3" fill={ink} />
            <path d="M110,28 L76,74 M110,28 L144,74" stroke={deepPink} strokeWidth="1.4" strokeDasharray="3 3" />
          </g>
        ) : kind === 'ang-pov' ? (
          <g>
            {/* Desk POV with two hands */}
            <rect x="26" y="34" width="168" height="106" rx="6" fill="#FBF4F7" stroke="#DFC8D3" strokeWidth="1.4" />
            <rect x="74" y="54" width="72" height="84" rx="4" fill="#F8C8DC" stroke={deepPink} strokeWidth="1.4" />
            <rect x="88" y="68" width="44" height="22" rx="2" fill="#FFFDF5" />
            {/* Left & right foreground hands */}
            <ellipse cx="64" cy="126" rx="14" ry="22" fill="#8C5B47" transform="rotate(-18 64 126)" />
            <ellipse cx="156" cy="126" rx="14" ry="22" fill="#8C5B47" transform="rotate(18 156 126)" />
          </g>
        ) : kind === 'ang-ots' ? (
          <g>
            {/* Blurred foreground shoulder on left */}
            <ellipse cx="42" cy="125" rx="38" ry="52" fill="#E88BB5" opacity="0.45" />
            <circle cx="44" cy="64" r="24" fill="#2A2429" opacity="0.55" />
            {/* Subject B in clear focus on right */}
            {renderPerson(146, 98, 0.82)}
          </g>
        ) : (
          <g>
            <line x1="16" y1="154" x2="204" y2="154" stroke="#DEC9D3" strokeWidth="1.5" />
            {renderPerson(
              145,
              96,
              0.8,
              kind === 'ang-side' ? 'side' : kind === 'ang-rear' ? 'rear' : 'front'
            )}
            {/* Camera rig & sightline cone */}
            <rect x={camX - 12} y={camY - 8} width="24" height="16" rx="3" fill={ink} />
            <circle cx={camX + 12} cy={camY} r="4.5" fill={deepPink} />
            <path
              d={`M${camX + 16},${camY} L142,46 M${camX + 16},${camY} L142,126`}
              stroke={deepPink}
              strokeWidth="1.4"
              strokeDasharray="4 3"
            />
          </g>
        )}
        <text x="110" y="172" textAnchor="middle" fill={ink} fontSize="9.3" fontWeight="600" fontFamily="DM Sans, sans-serif">
          {angleDescriptions[kind] || 'Camera Angle Schematic'}
        </text>
      </svg>
    );
  }

  // Lighting Schematics
  if (kind.startsWith('light-')) {
    const lightLabels: Record<string, string> = {
      'light-soft': 'Large Diffused Softbox · Smooth Shadows',
      'light-hard': 'Direct Bare Light · Crisp Shadow Edge',
      'light-highkey': 'Bright Airy Fill · Minimal Shadows',
      'light-back': 'Behind-Subject Rim Halo + Soft Front Fill',
      'light-cine': 'Warm Lamp Key + Cool Window Fill',
      'light-sil': 'Bright Backdrop · Pure Dark Silhouette',
    };
    const isDark = kind === 'light-cine' || kind === 'light-sil';
    return (
      <svg viewBox="0 0 220 180" className="w-full h-full" aria-label={lightLabels[kind]}>
        <rect width="220" height="180" fill={isDark ? '#2B2630' : '#FAF4F7'} />
        {kind === 'light-sil' && (
          <ellipse cx="110" cy="82" rx="64" ry="56" fill="#F8C8DC" opacity="0.9" />
        )}
        {kind === 'light-back' && (
          <circle cx="110" cy="64" r="34" fill="#FBE5BA" opacity="0.85" />
        )}
        {/* Silhouette / Portrait subject */}
        <g transform="translate(110, 98)">
          <circle cx="0" cy="-42" r="20" fill={kind === 'light-sil' ? '#1E1A22' : '#8C5B47'} />
          <path
            d="M-28,44 C-28,4 -18,-14 0,-14 C18,-14 28,4 28,44 Z"
            fill={kind === 'light-sil' ? '#1E1A22' : '#E88BB5'}
          />
          {kind === 'light-hard' && (
            <path d="M2,-62 A20,20 0 0,1 2,-22 Z" fill="rgba(35,25,35,0.45)" />
          )}
        </g>
        {/* Light rays */}
        {kind === 'light-soft' && (
          <g>
            <rect x="18" y="34" width="16" height="68" rx="3" fill="#FFF7DF" stroke={gold} strokeWidth="1.5" />
            <path d="M36,42 L92,52 M36,68 L92,70 M36,94 L92,90" stroke={gold} strokeWidth="1.4" strokeDasharray="3 3" opacity="0.85" />
          </g>
        )}
        {kind === 'light-hard' && (
          <g>
            <circle cx="32" cy="34" r="9" fill="#F5B951" />
            <line x1="42" y1="40" x2="105" y2="62" stroke="#F5B951" strokeWidth="2.2" />
            <line x1="38" y1="44" x2="96" y2="82" stroke="#F5B951" strokeWidth="2.2" />
          </g>
        )}
        {kind === 'light-highkey' && (
          <g>
            <rect x="16" y="28" width="14" height="90" rx="3" fill="#FFFFFF" stroke={pink} strokeWidth="1.2" />
            <rect x="190" y="28" width="14" height="90" rx="3" fill="#FFFFFF" stroke={pink} strokeWidth="1.2" />
          </g>
        )}
        {kind === 'light-cine' && (
          <g>
            <circle cx="38" cy="54" r="14" fill="#F6C36E" opacity="0.8" />
            <rect x="168" y="24" width="32" height="84" rx="2" fill="#89B4D8" opacity="0.45" />
          </g>
        )}
        <text
          x="110"
          y="170"
          textAnchor="middle"
          fill={isDark ? '#FAF3F6' : ink}
          fontSize="9.2"
          fontWeight="600"
          fontFamily="DM Sans, sans-serif"
        >
          {lightLabels[kind] || 'Lighting Schematic'}
        </text>
      </svg>
    );
  }

  // Visual Aesthetics & Chapter 4/6/7/8 Diagrams
  if (kind.startsWith('aes-')) {
    const aesMap: Record<string, { bg: string; label: string; tag: string; accent: string }> = {
      'aes-cine': { bg: '#26232B', label: '35mm Anamorphic Cinema Still', tag: '2.39:1 Film Grain · Motivated Shadow', accent: '#E8B878' },
      'aes-vintage': { bg: '#F4EAE0', label: '1990s Analog Kodak Film', tag: 'Warm Highlight Roll-off · Organic Grain', accent: '#D8826E' },
      'aes-doc': { bg: '#ECEAE6', label: 'Candid Observational Documentary', tag: '35mm Available Light · Unposed', accent: '#6B666E' },
      'aes-3d': { bg: '#EFE7F8', label: 'Stylized 3D Matte Clay Render', tag: 'Subsurface Scatter · Sculpted Forms', accent: '#9B7BC8' },
      'aes-illus': { bg: '#FFF8F0', label: 'Gouache & Colored-Pencil Editorial', tag: 'Textured Cotton Paper · Brushstrokes', accent: '#D85B91' },
    };
    const cfg = aesMap[kind] || aesMap['aes-illus'];
    const dark = kind === 'aes-cine';
    return (
      <svg viewBox="0 0 220 180" className="w-full h-full" aria-label={cfg.label}>
        <rect width="220" height="180" fill={cfg.bg} />
        {kind === 'aes-cine' && (
          <>
            <rect x="0" y="0" width="220" height="24" fill="#121015" />
            <rect x="0" y="136" width="220" height="24" fill="#121015" />
          </>
        )}
        <circle cx="110" cy="76" r="34" fill={cfg.accent} opacity="0.28" />
        <rect x="52" y="42" width="116" height="72" rx="6" fill="none" stroke={cfg.accent} strokeWidth="1.6" strokeDasharray="4 3" />
        <text x="110" y="78" textAnchor="middle" fill={dark ? '#FFFDF5' : ink} fontSize="11" fontWeight="700" fontFamily="DM Sans, sans-serif">
          {cfg.label}
        </text>
        <text x="110" y="96" textAnchor="middle" fill={dark ? '#D9CFD4' : '#746B72'} fontSize="8.8" fontFamily="DM Sans, sans-serif">
          {cfg.tag}
        </text>
        <text x="110" y="170" textAnchor="middle" fill={dark ? '#FAF3F6' : ink} fontSize="9" fontWeight="600" fontFamily="DM Sans, sans-serif">
          Style Reference Card
        </text>
      </svg>
    );
  }

  // Chapter 4 Progressive Stages 1-3 schematics
  if (kind.startsWith('stage-')) {
    const stageNum = kind.split('-')[1];
    return (
      <svg viewBox="0 0 220 170" className="w-full h-full" aria-label={`Stage ${stageNum} concept sketch`}>
        <rect width="220" height="170" fill="#FFFDF7" />
        {/* Stone block appears from stage 1 onward */}
        <rect
          x="36"
          y="108"
          width="148"
          height="36"
          rx="3"
          fill={stageNum === '1' ? '#F3DFE8' : '#EED4C8'}
          stroke="#C8A99D"
          strokeWidth="1.2"
        />
        {/* Perfume bottle grows in detail */}
        <rect
          x="90"
          y="58"
          width="40"
          height="50"
          rx={stageNum === '1' ? 4 : 16}
          fill={stageNum === '1' ? '#FCE4EC' : 'rgba(248, 200, 220, 0.55)'}
          stroke={deepPink}
          strokeWidth="1.5"
        />
        <rect x="103" y="42" width="14" height="16" rx="2" fill={stageNum === '1' ? '#D9C7A3' : gold} />
        {stageNum !== '1' && (
          <path d="M132,118 C148,112 162,126 178,118" stroke={pink} strokeWidth="6" strokeLinecap="round" fill="none" />
        )}
        {stageNum === '3' && (
          <>
            <rect x="64" y="24" width="92" height="114" fill="none" stroke={deepPink} strokeWidth="1.2" strokeDasharray="4 3" />
            <text x="110" y="20" textAnchor="middle" fill={deepPink} fontSize="8.5" fontWeight="700">
              Centered Eye-Level Frame
            </text>
          </>
        )}
        <text x="110" y="160" textAnchor="middle" fill={ink} fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
          Stage {stageNum} Visual Blueprint
        </text>
      </svg>
    );
  }

  // Chapter 8 Garment Edit Diagram (Blush Silk -> Emerald Silk preserving everything else)
  if (kind === 'edit-before' || kind === 'edit-after') {
    const isAfter = kind === 'edit-after';
    return (
      <svg viewBox="0 0 220 200" className="w-full h-full" aria-label={isAfter ? 'After edit: emerald silk blouse only' : 'Before edit: blush pink silk blouse'}>
        <rect width="220" height="200" fill="#FBF5F7" />
        {/* Cafe window & plant unchanged */}
        <rect x="16" y="16" width="58" height="132" rx="28" fill="#EAF2F8" stroke="#D8C2CE" strokeWidth="1.4" />
        <circle cx="176" cy="54" r="22" fill="#DCE9D5" opacity="0.7" />
        {/* Same character face, hair, pose */}
        <g transform="translate(116, 102)">
          <path d="M-24,-54 C-26,-84 26,-84 24,-54 C28,-22 25,6 18,16 L-18,16 C-25,6 -28,-22 -24,-54 Z" fill="#231E22" />
          <ellipse cx="0" cy="-52" rx="16" ry="20" fill="#8C5B47" />
          {/* Eyes & gentle smile */}
          <ellipse cx="-6" cy="-54" rx="2.5" ry="1.6" fill="#221916" />
          <ellipse cx="6" cy="-54" rx="2.5" ry="1.6" fill="#221916" />
          <path d="M-5,-42 Q0,-38 5,-42" stroke="#532B24" strokeWidth="1.6" fill="none" />
          {/* Blouse — ONLY element swapped */}
          <path
            d="M-28,44 L-22,-22 C-16,-28 16,-28 22,-22 L28,44 Z"
            fill={isAfter ? '#1E7A5D' : '#F3B6CE'}
            stroke={isAfter ? '#135742' : '#D85B91'}
            strokeWidth="1.6"
          />
        </g>
        {/* Marble bistro table & cup unchanged */}
        <ellipse cx="116" cy="156" rx="74" ry="18" fill="#EFEBE7" stroke="#CFC4C9" strokeWidth="1.4" />
        <rect x="136" y="138" width="16" height="14" rx="3" fill="#FFFDF5" stroke="#C5B9BE" strokeWidth="1.2" />
        <text x="110" y="190" textAnchor="middle" fill={ink} fontSize="9.5" fontWeight="700" fontFamily="DM Sans, sans-serif">
          {isAfter ? 'AFTER: Emerald Silk · All Else Locked' : 'BEFORE: Blush Silk Blouse'}
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 170" className="w-full h-full">
      <rect width="220" height="170" fill={bg} />
      <text x="110" y="88" textAnchor="middle" fill={ink} fontSize="11" fontFamily="DM Sans, sans-serif">
        {title || 'Studio Study Card'}
      </text>
    </svg>
  );
}
