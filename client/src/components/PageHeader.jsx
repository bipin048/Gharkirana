const PageHeader = ({ eyebrow, title, subtitle, children, centered = false, className = '' }) => (
  <div className={`mb-8 md:mb-10 ${centered ? 'text-center' : ''} ${className}`}>
    {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
    <h1 className={`section-title ${eyebrow ? 'mt-4' : ''} ${centered ? 'mx-auto' : ''}`}>{title}</h1>
    {subtitle && (
      <p className={`section-subtitle ${centered ? 'mx-auto' : ''}`}>{subtitle}</p>
    )}
    {children}
  </div>
);

export default PageHeader;
