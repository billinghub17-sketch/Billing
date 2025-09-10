import { Link } from 'react-router-dom';

const QuickActionCard = ({ 
  icon: Icon, 
  title, 
  description, 
  to, 
  bgColor = "bg-blue-50", 
  textColor = "text-blue-700" 
}) => {
  return (
    <Link
      to={to}
      className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-blue-500 rounded-lg border border-gray-200 hover:border-gray-300"
    >
      <div>
        <span className={`rounded-lg inline-flex p-3 ${bgColor} ${textColor} ring-4 ring-white`}>
          <Icon className="h-6 w-6" />
        </span>
      </div>
      <div className="mt-8">
        <h3 className="text-lg font-medium">
          <span className="absolute inset-0" aria-hidden="true" />
          {title}
        </h3>
        <p className="mt-2 text-sm text-gray-500">
          {description}
        </p>
      </div>
    </Link>
  );
};

export default QuickActionCard;
