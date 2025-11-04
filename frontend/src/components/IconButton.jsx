import { cloneElement } from 'react';

function IconButton({
  children,
  borderColor,
  bgColor,
  color,
  onClick,
  className,
}) {
  return (
    <button
      className={` p-1 cursor-pointer rounded-full border transition-all duration-200 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-blue-300 disabled:opacity-50 disabled:cursor-not-allowed ${
        borderColor ? borderColor : 'border-transparent'
      } ${
        bgColor ? bgColor : 'bg-blue-50 hover:bg-blue-100'
      } ${color} ${className}`}
      onClick={onClick}
    >
      {cloneElement(children, { className: 'text-sm' })}
      {/* {cloneElement(children, { size: 14 })} */}
    </button>
  );
}

export default IconButton;
