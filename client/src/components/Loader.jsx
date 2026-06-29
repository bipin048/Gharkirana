const Loader = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'h-6 w-6',
    md: 'h-10 w-10',
    lg: 'h-14 w-14',
  };

  return (
    <div className={`flex flex-col items-center justify-center gap-3 ${className}`}>
      <div className={`relative ${sizes[size]}`}>
        <div className={`absolute inset-0 rounded-full border-2 border-slate-200 ${sizes[size]}`} />
        <div className={`absolute inset-0 animate-spin rounded-full border-2 border-brand-green border-t-transparent ${sizes[size]}`} />
      </div>
      {size === 'lg' && <p className="text-sm font-medium text-slate-500">Loading...</p>}
    </div>
  );
};

export default Loader;
