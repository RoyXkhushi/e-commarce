import { useState, useEffect, createContext, useContext } from 'react';

const ToastContext = createContext();

// This is a simple, temporary toast provider and component
// to replace the one from shadcn/ui.
// It will display a simple message at the top of the screen.
const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = ({ title, description, variant }) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, title, description, variant }]);
  };

  useEffect(() => {
    if (toasts.length > 0) {
      const timer = setTimeout(() => {
        setToasts(prev => prev.slice(1));
      }, 3000); // Toast disappears after 3 seconds
      return () => clearTimeout(timer);
    }
  }, [toasts]);

  return (
    <ToastContext.Provider value={{ toast: showToast }}>
      {children}
      <div className="fixed top-4 right-4 z-[9999] flex flex-col items-end space-y-2">
        {toasts.map(({ id, title, description, variant }) => (
          <div
            key={id}
            className={`p-4 rounded-md shadow-lg transition-transform transform duration-300 ease-in-out
              ${variant === 'destructive' ? 'bg-red-500 text-white' : 'bg-gray-800 text-white dark:bg-gray-200 dark:text-gray-900'}
            `}
          >
            <h4 className="font-semibold">{title}</h4>
            {description && <p className="text-sm">{description}</p>}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

const useToast = () => {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export { ToastProvider, useToast };
