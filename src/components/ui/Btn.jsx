import React from 'react';

// A simple button component to temporarily replace the shadcn/ui button.
// This uses pure Tailwind CSS classes.
// After successfully running 'npx shadcn-ui@latest add button', you can delete this file.
const Button = ({ children, onClick, className, variant, ...props }) => {
  const baseClasses = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50";

  let variantClasses = "bg-blue-600 text-white hover:bg-blue-700 p-2";
  if (variant === "outline") {
    variantClasses = "border border-gray-300 text-gray-800 dark:border-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 p-2";
  } else if (variant === "ghost") {
    variantClasses = "hover:bg-gray-100 dark:hover:bg-gray-800 p-2";
  } else if (variant === "icon") {
    variantClasses = "h-10 w-10 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 p-2";
  }

  return (
    <button className={`${baseClasses} ${variantClasses} ${className}`} onClick={onClick} {...props}>
      {children}
    </button>
  );
};

export { Button };
