import { FiPlus } from 'react-icons/fi';

const PageHeader = ({ 
  title, 
  subtitle, 
  actionText, 
  onAction, 
  showAction = true,
  actionIcon: ActionIcon = FiPlus 
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        {subtitle && <p className="text-gray-600">{subtitle}</p>}
      </div>
      {showAction && onAction && (
        <button
          onClick={onAction}
          className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
        >
          <ActionIcon className="mr-2 h-4 w-4" />
          {actionText}
        </button>
      )}
    </div>
  );
};

export default PageHeader;
