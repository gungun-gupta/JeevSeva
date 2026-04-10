import { cn } from '../../utils/cn';

export const Card = ({ children, className }) => {
  return (
    <div className={cn("bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow", className)}>
      {children}
    </div>
  );
};

export const CardHeader = ({ title, subtitle, className }) => (
  <div className={cn("px-6 py-4 border-b border-gray-50", className)}>
    <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
    {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
  </div>
);

export const CardContent = ({ children, className }) => (
  <div className={cn("px-6 py-4", className)}>
    {children}
  </div>
);

export const CardFooter = ({ children, className }) => (
  <div className={cn("px-6 py-4 bg-gray-50 flex items-center justify-between", className)}>
    {children}
  </div>
);
