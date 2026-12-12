export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center font-medium transition-colors rounded-md focus:outline-none focus:ring-2 focus:ring-[#c9a96e] disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const variants = {
    primary: 'bg-[#1e1e1e] text-[#faf8f5] hover:bg-[#333333]',
    gold: 'bg-[#c9a96e] text-[#1e1e1e] hover:bg-[#b89558]',
    outline: 'border border-[#1e1e1e]/20 text-[#1e1e1e] hover:bg-[#efeae2]',
    ghost: 'text-[#1e1e1e] hover:bg-[#efeae2]',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      className={`${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
