export type View = 'dashboard' | 'facilities' | 'analytics' | 'reporting';

export interface Report {
  id: string;
  name: string;
  framework: string;
  dateGenerated: string;
  status: 'Ready for Export' | 'Audit in Progress' | 'Data Incomplete';
}

export interface FacilityStat {
  label: string;
  value: string;
  unit?: string;
  change?: number;
  status?: string;
}

export interface MetricCardData {
  title: string;
  value: string;
  unit?: string;
  change?: string;
  trend?: 'up' | 'down' | 'stable';
  icon: string;
}
