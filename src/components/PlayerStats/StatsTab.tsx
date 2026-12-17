import { PlayerStats } from './types';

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

interface StatsTabProps {
  stats: PlayerStats;
  isLoading: boolean;
}

export const StatsTab = ({ stats, isLoading }: StatsTabProps) => {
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
    style: { padding: '4px' }
  }, [
    window.SP_REACT.createElement('div', {
      style: { fontWeight: 'bold', marginBottom: '8px', fontSize: '15px' }
    }, 'Przegląd liczby graczy'),
    window.SP_REACT.createElement('div', { style: statBoxStyle }, [
      'Teraz',
      window.SP_REACT.createElement('span', null, stats.currentPlayers.toLocaleString())
    ]),
    window.SP_REACT.createElement('div', { style: statBoxStyle }, [
      'Szczyt z 24 h',
      window.SP_REACT.createElement('span', null, stats.peak24h.toLocaleString())
    ]),
    window.SP_REACT.createElement('div', { style: statBoxStyle }, [
      'Średnia z 7 dni',
      window.SP_REACT.createElement('span', null, [
        stats.weekAverage.toLocaleString(),
        window.SP_REACT.createElement('span', {
          style: {
            color: stats.weekGrowth >= 0 ? '#4DFF4D' : '#FF4D4D',
            marginLeft: '4px',
            fontSize: '12px'
          }
        }, `${stats.weekGrowth >= 0 ? '↑' : '↓'}${Math.abs(stats.weekGrowth)}%`)
      ])
    ]),
    window.SP_REACT.createElement('div', { style: statBoxStyle }, [
      'Średnia z 30 dni',
      window.SP_REACT.createElement('span', null, [
        stats.monthAverage.toLocaleString(),
        window.SP_REACT.createElement('span', {
          style: {
            color: stats.monthGrowth >= 0 ? '#4DFF4D' : '#FF4D4D',
            marginLeft: '4px',
            fontSize: '12px'
          }
        }, `${stats.monthGrowth >= 0 ? '↑' : '↓'}${Math.abs(stats.monthGrowth)}%`)
      ])
    ]),
    window.SP_REACT.createElement('div', { style: statBoxStyle }, [
      'Rekord wszech czasów',
      window.SP_REACT.createElement('span', null, `${stats.allTimePeak.toLocaleString()} (${stats.allTimePeakDate})`)
    ])
  ]);
};