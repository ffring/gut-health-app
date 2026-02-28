import { mockLeads } from '@/lib/mock-data';
import LeadDetailClient from './LeadDetailClient';

export function generateStaticParams() {
  return mockLeads.map((lead) => ({ id: lead.id }));
}

export default function LeadDetailPage() {
  return <LeadDetailClient />;
}
