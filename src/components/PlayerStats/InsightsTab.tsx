import { PlayerStats } from './types';
import { FaInfoCircle } from 'react-icons/fa';
import { useState } from 'react';

const statBoxStyle = {
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: '4px',
  padding: '4px 6px',
  fontSize: '13px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: '4px'
};

const TREND_LABELS: Record<PlayerStats['predictedTrend'], string> = {
  growing: 'Rosnący',
  stable: 'Stabilny',
  declining: 'Malejący'
};

const tooltipInfo = {
  volatility: {
    title: "Zmienność",
    description: "Mierzy wahania liczby graczy w czasie. Niski wynik (<30%) oznacza stabilne liczby, wysoki – duże skoki."
  },
  stability: {
    title: "Stabilność",
    description: "Ogólna stałość bazy graczy. >70%: bardzo stabilna, 40–70%: umiarkowana, <40%: niestabilna."
  },
  weekOverWeek: {
    title: "Zmiana tydzień do tygodnia",
    description: "Porównuje kolejne tygodnie na podstawie średnich ważonych. Uwzględnia weekendowe szczyty i dla wiarygodności korzysta z danych z 4 tygodni."
  },
  hourlyGrowth: {
    title: "Trend godzinowy",
    description: "Krótkoterminowe zmiany liczby graczy liczone ze średnich kroczących. Pokazuje bieżące trendy i rytm dnia."
  },
  trendPrediction: {
    title: "Prognoza trendu",
    description: "Prognoza statystyczna łącząca kilka wskaźników. Pewność pokazuje, na ile można jej ufać."
  }
};

const Tooltip = ({ info }: { info: typeof tooltipInfo[keyof typeof tooltipInfo] }) => {
  return window.SP_REACT.createElement('div', {
    style: {
      // Pod ikoną zamiast z prawej: z prawej dymek wychodził poza okno i był obcinany
      position: 'absolute',
      left: '0',
      top: '100%',
      marginTop: '6px',
      padding: '8px 12px',
      background: '#1a1f2d',
      borderRadius: '4px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
      color: '#ffffff',
      fontSize: '13px',
      width: '300px',
      maxWidth: '70vw',
      whiteSpace: 'normal',
      zIndex: 1000,
      pointerEvents: 'none',
      border: '1px solid rgba(255,255,255,0.1)'
    }
  }, [
    window.SP_REACT.createElement('div', {
      style: {
        fontWeight: 'bold',
        marginBottom: '4px',
        color: '#B4C7DC'
      }
    }, info.title),
    window.SP_REACT.createElement('div', {
      style: {
        lineHeight: '1.3'
      }
    }, info.description)
  ]);
};

interface InsightsTabProps {
  stats: PlayerStats;
  isLoading: boolean;
}

export const InsightsTab = ({ stats, isLoading }: InsightsTabProps) => {
  const [activeTooltip, setActiveTooltip] = useState<keyof typeof tooltipInfo | null>(null);

  const renderInfoIcon = (metricKey: keyof typeof tooltipInfo) => {
    return window.SP_REACT.createElement('div', {
      style: {
        position: 'relative',
        display: 'inline-block'
      }
    }, [
      window.SP_REACT.createElement(FaInfoCircle, {
        style: {
          marginLeft: '6px',
          cursor: 'pointer',
          opacity: activeTooltip === metricKey ? 1 : 0.7,
          color: '#B4C7DC'
        },
        size: 12,
        onMouseEnter: () => setActiveTooltip(metricKey),
        onMouseLeave: () => setActiveTooltip(null)
      }),
      activeTooltip === metricKey && window.SP_REACT.createElement(Tooltip, {
        info: tooltipInfo[metricKey]
      })
    ]);
  };

  if (isLoading) {
    return window.SP_REACT.createElement('div', {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        fontSize: '14px'
      }
    }, 'Ładowanie...');
  }

  return window.SP_REACT.createElement('div', {
    style: { padding: '4px', fontSize: '13px' }
  }, [
    window.SP_REACT.createElement('div', {
      style: { fontWeight: 'bold', marginBottom: '8px', fontSize: '15px' }
    }, 'Wskaźniki zaawansowane'),
    window.SP_REACT.createElement('div', { style: statBoxStyle }, [
      window.SP_REACT.createElement('div', { 
        style: { 
          display: 'flex',
          alignItems: 'center'
        }
      }, [
        'Zmienność',
        renderInfoIcon('volatility')
      ]),
      window.SP_REACT.createElement('span', {
        style: {
          color: stats.volatility < 30 ? '#4DFF4D' : 
                 stats.volatility < 60 ? '#FFBB28' : '#FF4D4D'
        }
      }, `${stats.volatility}%`)
    ]),
    window.SP_REACT.createElement('div', { style: statBoxStyle }, [
      window.SP_REACT.createElement('div', { 
        style: { 
          display: 'flex',
          alignItems: 'center'
        }
      }, [
        'Stabilność',
        renderInfoIcon('stability')
      ]),
      window.SP_REACT.createElement('span', {
        style: {
          color: stats.stabilityScore > 70 ? '#4DFF4D' : 
                 stats.stabilityScore > 40 ? '#FFBB28' : '#FF4D4D'
        }
      }, `${stats.stabilityScore}%`)
    ]),
    window.SP_REACT.createElement('div', { style: statBoxStyle }, [
      window.SP_REACT.createElement('div', { 
        style: { 
          display: 'flex',
          alignItems: 'center'
        }
      }, [
        'Tydzień do tygodnia',
        renderInfoIcon('weekOverWeek')
      ]),
      window.SP_REACT.createElement('span', {
        style: {
          color: stats.weekOverWeekGrowth >= 0 ? '#4DFF4D' : '#FF4D4D'
        }
      }, `${stats.weekOverWeekGrowth >= 0 ? '↑' : '↓'}${Math.abs(stats.weekOverWeekGrowth)}%`)
    ]),
    window.SP_REACT.createElement('div', { style: statBoxStyle }, [
      window.SP_REACT.createElement('div', { 
        style: { 
          display: 'flex',
          alignItems: 'center'
        }
      }, [
        'Trend godzinowy',
        renderInfoIcon('hourlyGrowth')
      ]),
      window.SP_REACT.createElement('span', {
        style: {
          color: stats.hourlyGrowth >= 0 ? '#4DFF4D' : '#FF4D4D'
        }
      }, `${stats.hourlyGrowth >= 0 ? '↑' : '↓'}${Math.abs(stats.hourlyGrowth)}%`)
    ]),
    window.SP_REACT.createElement('div', { style: statBoxStyle }, [
      window.SP_REACT.createElement('div', { 
        style: { 
          display: 'flex',
          alignItems: 'center'
        }
      }, [
        'Prognoza trendu',
        renderInfoIcon('trendPrediction')
      ]),
      window.SP_REACT.createElement('div', {
        style: {
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end'
        }
      }, [
        window.SP_REACT.createElement('span', {
          style: {
            color: stats.predictedTrend === 'growing' ? '#4DFF4D' : 
                   stats.predictedTrend === 'declining' ? '#FF4D4D' : '#FFBB28'
          }
        }, TREND_LABELS[stats.predictedTrend] ?? stats.predictedTrend),
        window.SP_REACT.createElement('span', {
          style: { fontSize: '11px', color: '#B4C7DC' }
        }, `Pewność: ${stats.trendConfidence}%`)
      ])
    ])
  ]);
};