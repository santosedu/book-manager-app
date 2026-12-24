import { Card, CardBody } from '../../components/ui/Card';

interface DashboardCardProps {
  title: string;
  value: number;
  icon: string;
  color: 'blue' | 'purple' | 'green' | 'orange' | 'gray';
}

const colorClasses = {
  blue: 'bg-blue-50 border-blue-200',
  purple: 'bg-purple-50 border-purple-200',
  green: 'bg-green-50 border-green-200',
  orange: 'bg-orange-50 border-orange-200',
  gray: 'bg-gray-50 border-gray-200',
};

export function DashboardCard({ title, value, icon, color }: DashboardCardProps) {
  return (
    <Card className={`${colorClasses[color]} border`}>
      <CardBody className="flex items-center gap-4">
        <span className="text-4xl">{icon}</span>
        <div>
          <p className="text-sm text-apple-gray-600">{title}</p>
          <p className="text-3xl font-semibold text-apple-gray-900">{value}</p>
        </div>
      </CardBody>
    </Card>
  );
}
