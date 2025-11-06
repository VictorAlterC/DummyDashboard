import { ProductInsights } from '@/types/product';
import MetricCard from './MetricCard';

interface InsightsPanelProps {
  insights: ProductInsights;
}

export default function InsightsPanel({ insights }: InsightsPanelProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <MetricCard
        title="Total Products"
        value={insights.totalProducts.toString()}
        icon="📦"
        trend="all"
      />
      <MetricCard
        title="Average Price"
        value={`$${insights.averagePrice}`}
        icon="💰"
        trend="financial"
      />
      <MetricCard
        title="Average Rating"
        value={insights.averageRating.toString()}
        icon="⭐"
        trend="performance"
      />
      <MetricCard
        title="Low Stock Items"
        value={insights.lowStockItems.toString()}
        icon="⚠️"
        trend="alert"
      />
    </div>
  );
}