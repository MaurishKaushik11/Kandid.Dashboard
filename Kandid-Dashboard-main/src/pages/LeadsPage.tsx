import { LeadsTable } from '@/components/leads/LeadsTable';
import { LeadSheet } from '@/components/leads/LeadSheet';

export default function LeadsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Content */}
      <div className="p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Leads</h1>
        </div>

        {/* Leads Table */}
        <LeadsTable />

        {/* Lead Detail Sheet */}
        <LeadSheet />
      </div>
    </div>
  );
}