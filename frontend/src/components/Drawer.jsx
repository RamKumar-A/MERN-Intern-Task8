import useOutsideClick from '../hooks/useOutsideClick';

const Drawer = ({
  isOpen,
  position = 'left',
  onClose,
  children,
  classes = '',
}) => {
  const { ref } = useOutsideClick(() => onClose());

  const basePosition = {
    left: 'fixed top-0 left-0 h-full w-[300px] md:w-[350px]',
    right: 'fixed top-0 right-0 h-full w-[300px] md:w-[350px]',
    top: 'fixed top-0 left-0 w-full h-[300px]',
    bottom: 'fixed bottom-0 left-0 w-full h-[300px]',
  };

  const translateClasses = {
    left: isOpen ? 'translate-x-0' : '-translate-x-full',
    right: isOpen ? 'translate-x-0' : 'translate-x-full',
    top: isOpen ? 'translate-y-0' : '-translate-y-full',
    bottom: isOpen ? 'translate-y-0' : 'translate-y-full',
  };

  return (
    <div
      ref={ref}
      className={`
        ${basePosition[position]} 
       shadow-lg z-40 overflow-auto
        transform transition-transform duration-300 ease-in-out
        ${translateClasses[position]} ${classes}
      `}
    >
      {children}
    </div>
  );
};

export default Drawer;

// import useOutsideClick from '../hooks/useOutsideClick';

// const Drawer = ({ isOpen, position = 'left', onClose, children, classes }) => {
//   const { ref } = useOutsideClick(() => onClose());

//   const positions = {
//     left: 'left-0 top-0 h-full',
//     right: 'right-0 top-0 h-full',
//     top: 'top-0 left-0 w-full',
//     bottom: 'bottom-0 left-0 w-full',
//   };

//   return (
//     <div
//       ref={ref}
//       className={`fixed ${
//         positions[position]
//       } bg-primary-light shadow-lg z-50 overflow-auto ${
//         position === 'left' || position === 'right'
//           ? 'w-[300px] md:w-[350px]'
//           : 'w-auto'
//       } ${
//         position === 'top' || position === 'bottom' ? 'h-[300px]' : 'h-auto'
//       } ${classes}`}
//     >
//       {children}
//     </div>
//   );
// };

// export default Drawer;
