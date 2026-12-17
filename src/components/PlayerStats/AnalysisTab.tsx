import {
  PieChart as RechartsPieChart,
  Pie as RechartsPie,
  Cell as RechartsCell,
  ResponsiveContainer as RechartsResponsiveContainer
} from 'recharts';
import { PlayerStats } from './types';

interface AnalysisTabProps {
  stats: PlayerStats;
  isLoading: boolean;
}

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

  // Use consistent metrics (all averages) for fair comparison
  const pieData = [
    { name: 'Weekend', value: stats.weekendAvg },
    { name: 'Noc', value: stats.nightAvg },
    { name: 'Dzień', value: stats.dayAvg }
  ];
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

  return window.SP_REACT.createElement('div', {
    style: { padding: '4px', fontSize: '13px' }
  }, [
    window.SP_REACT.createElement('div', { 
      style: { fontWeight: 'bold', marginBottom: '8px', fontSize: '15px' } 
    }, 'Analiza aktywności'),
    window.SP_REACT.createElement('div', { 
      style: { display: 'flex', justifyContent: 'space-between' } 
    }, [
      window.SP_REACT.createElement('div', { style: { width: '50%' } }, [
        window.SP_REACT.createElement('div', {
          style: {
            marginBottom: '8px',
            fontWeight: 'bold',
            textDecoration: 'underline'
          }
        }, 'Pory największej aktywności:'),
        window.SP_REACT.createElement('ul', { style: { paddingLeft: '15px', marginTop: '4px' } }, [
          window.SP_REACT.createElement('li', null, `🎮 Średnio w weekend: ${stats.weekendAvg.toLocaleString('pl-PL')} graczy`),
          window.SP_REACT.createElement('li', null, `🌙 Średnio w nocy: ${stats.nightAvg.toLocaleString('pl-PL')} graczy`),
          window.SP_REACT.createElement('li', null, `☀️ Średnio w dzień: ${stats.dayAvg.toLocaleString('pl-PL')} graczy`)
        ]),
        window.SP_REACT.createElement('div', {
          style: {
            marginTop: '12px',
            marginBottom: '8px',
            fontWeight: 'bold',
            textDecoration: 'underline'
          }
        }, 'Analiza trendu'),
        
        window.SP_REACT.createElement('ul', { style: { paddingLeft: '15px', marginTop: '4px' } }, [
          window.SP_REACT.createElement('li', null,
            `${stats.monthlyGrowth >= 0 ? '📈 Wzrost o' : '📉 Spadek o'} ${Math.abs(stats.monthlyGrowth)}% miesiąc do miesiąca`
          ),
          window.SP_REACT.createElement('li', null,
            `🔥 Największa aktywność: ${(() => {
              const highest = Math.max(stats.weekendAvg, stats.nightAvg, stats.dayAvg);
              if (highest === stats.weekendAvg) return 'w weekendy';
              if (highest === stats.nightAvg) return 'w nocy';
              return 'w dzień';
            })()}`
          )
        ])        
      ]),
      window.SP_REACT.createElement('div', { style: { width: '50%', height: '120px' } },
        window.SP_REACT.createElement(RechartsResponsiveContainer as any, null,
          window.SP_REACT.createElement(RechartsPieChart as any, null, [
            window.SP_REACT.createElement(RechartsPie as any, {
              data: pieData,
              cx: '50%',
              cy: '50%',
              outerRadius: 25,
              fill: '#8884d8',
              dataKey: 'value',
              label: ({ name, percent }: any) =>
                `${name}: ${(percent * 100).toFixed(0)}%`
            }, pieData.map((_, index) => (
              window.SP_REACT.createElement(RechartsCell as any, {
                key: `cell-${index}`,
                fill: COLORS[index % COLORS.length],
              })
            )))
          ])
        )
      )
    ])
  ]);
};