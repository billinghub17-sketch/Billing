import { Link } from 'react-router-dom';

const StatsCard = ({ 
  icon: Icon, 
  title, 
  value, 
  color = "text-blue-600", 
  linkText, 
  linkTo,
  subtitle 
}) => {
  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <Icon className={`h-6 w-6 ${color}`} />
          </div>
          <div className="ml-5 w-0 flex-1">
            <dl>
              <dt className="text-sm font-medium text-gray-500 truncate">{title}</dt>
              <dd className="text-lg font-medium text-gray-900">{value}</dd>
            </dl>
          </div>
        </div>
      </div>
      <div className="bg-gray-50 px-5 py-3">
        <div className="text-sm">
          {linkText && linkTo ? (
            <Link to={linkTo} className="font-medium text-blue-700 hover:text-blue-900">
              {linkText}
            </Link>
          ) : (
            <span className="font-medium text-gray-500">{subtitle}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
