interface MetricCardProps {
  title: string;
  value: string;
  icon: string;
  trend: 'financial' | 'performance' | 'alert' | 'all';
}

export default function MetricCard({ title, value, icon, trend }: MetricCardProps) {
  const getTrendColor = () => {
    switch (trend) {
      case 'financial':
        return 'bg-green-50 border-green-200';
      case 'performance':
        return 'bg-blue-50 border-blue-200';
      case 'alert':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getValueColor = () => {
    switch (trend) {
      case 'financial':
        return 'text-green-600';
      case 'performance':
        return 'text-blue-600';
      case 'alert':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className={`bg-white rounded-lg border-2 p-6 ${getTrendColor()}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className={`text-2xl font-bold mt-2 ${getValueColor()}`}>
            {value}
          </p>
        </div>
        <div className="text-3xl">{icon}</div>
      </div>
    </div>
  );
}