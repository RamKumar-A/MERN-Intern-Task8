import { HiOutlineX } from 'react-icons/hi';
import IconButton from './IconButton';
import useOutsideClick from '../hooks/useOutsideClick';

function Modal({ children, isOpen, onClose, title }) {
  const { ref } = useOutsideClick(onClose);
  if (!isOpen) return;
  return (
    <div className="fixed top-0 right-0 left-0 z-50 flex justify-center items-center w-full h-full max-h-screen overflow-y-auto overflow-x-hidden bg-black/20 backdrop-opacity-80 backdrop-blur-xl">
      <div className="relative p-4 w-full max-w-2xl max-h-full" ref={ref}>
        {/* Modal Content */}
        <div className="relative bg-white rounded-lg shadow-md">
          <div className="flex items-center justify-between p-2 md:p-5 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900 ">{title}</h3>
            <IconButton onClick={onClose}>
              <HiOutlineX />
            </IconButton>
          </div>
          {/* Modal body */}
          <div className="p-2 md:p-5 overflow-auto">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default Modal;
