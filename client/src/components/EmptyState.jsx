import { PackageOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const EmptyState = ({ title, description, actionLabel, actionLink }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
    <div className="relative mb-6">
      <div className="absolute inset-0 rounded-full bg-brand-green/10 blur-xl" />
      <div className="relative rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
        <PackageOpen className="h-10 w-10 text-slate-400" />
      </div>
    </div>
    <h3 className="text-xl font-bold text-slate-900">{title}</h3>
    {description && <p className="mt-2 max-w-md text-slate-500">{description}</p>}
    {actionLabel && actionLink && (
      <Link to={actionLink} className="btn-primary mt-8">
        {actionLabel}
      </Link>
    )}
  </div>
);

export default EmptyState;
