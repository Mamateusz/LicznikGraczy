import { PlayerStats } from './types';

interface AnalysisTabProps {
  stats: PlayerStats;
  isLoading: boolean;
}

// Kolory dawnego wykresu kołowego: weekend, noc, dzień
const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

const sectionTitleStyle = {
  fontWeight: 'bold',
  marginBottom: '6px',
  color: '#B4C7DC',
};

const rowStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '2px 0',
};

/**
 * Zakładka „Analiza”: zwarty układ w dwóch kolumnach, który mieści się w oknie
 * bez przewijania. Udziały procentowe zastępują dawny wykres kołowy.
 */
export const AnalysisTab = ({ stats, isLoading }: AnalysisTabProps) => {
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

  const periods = [
    { name: 'Weekend', value: stats.weekendAvg },
    { name: 'Noc', value: stats.nightAvg },
    { name: 'Dzień', value: stats.dayAvg },
  ];
  const total = periods.reduce((sum, p) => sum + p.value, 0);
  const share = (value: number) => (total > 0 ? Math.round((value / total) * 100) : 0);

  const highest = Math.max(stats.weekendAvg, stats.nightAvg, stats.dayAvg);
  const mostActive =
    highest === stats.weekendAvg ? 'w weekendy' :
    highest === stats.nightAvg ? 'w nocy' : 'w dzień';

  return window.SP_REACT.createElement('div', {
    style: { padding: '4px', fontSize: '13px' }
  }, [
    window.SP_REACT.createElement('div', {
      key: 'title',
      style: { fontWeight: 'bold', marginBottom: '8px', fontSize: '15px' }
    }, 'Analiza aktywności'),
    window.SP_REACT.createElement('div', {
      key: 'columns',
      style: { display: 'flex', gap: '24px' }
    }, [
      // Średnia liczba graczy w porach dnia, z udziałem procentowym
      window.SP_REACT.createElement('div', { key: 'periods', style: { flex: 1 } }, [
        window.SP_REACT.createElement('div', { key: 'h', style: sectionTitleStyle }, 'Średnia liczba graczy'),
        ...periods.map((p, i) =>
          window.SP_REACT.createElement('div', { key: p.name, style: rowStyle }, [
            window.SP_REACT.createElement('span', {
              key: 'dot',
              style: {
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: COLORS[i],
                flexShrink: 0,
              }
            }),
            window.SP_REACT.createElement('span', { key: 'name', style: { flex: 1 } }, p.name),
            window.SP_REACT.createElement('span', { key: 'val' },
              `${p.value.toLocaleString('pl-PL')} (${share(p.value)}%)`
            ),
          ])
        ),
      ]),
      // Trend
      window.SP_REACT.createElement('div', { key: 'trend', style: { flex: 1 } }, [
        window.SP_REACT.createElement('div', { key: 'h', style: sectionTitleStyle }, 'Trend'),
        window.SP_REACT.createElement('div', { key: 'growth', style: rowStyle },
          `${stats.monthlyGrowth >= 0 ? '📈 Wzrost o' : '📉 Spadek o'} ${Math.abs(stats.monthlyGrowth)}% miesiąc do miesiąca`
        ),
        window.SP_REACT.createElement('div', { key: 'active', style: rowStyle },
          `🔥 Największa aktywność: ${mostActive}`
        ),
      ]),
    ]),
  ]);
};
