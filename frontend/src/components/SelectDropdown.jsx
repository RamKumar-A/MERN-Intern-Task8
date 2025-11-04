import { useState } from 'react';
import { LuChevronDown, LuCheck } from 'react-icons/lu';
import useOutsideClick from '../hooks/useOutsideClick';

function SelectDropdown({
  options = [],
  value,
  onChange,
  placeholder = 'Select an option',
}) {
  const [isOpen, setIsOpen] = useState(false);
  const { ref } = useOutsideClick(() => setIsOpen(false));

  const handleSelect = (optionValue) => {
    onChange?.(optionValue);
    setIsOpen(false);
  };

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className="relative w-full" ref={ref}>
      {/* Dropdown Button */}
      <button
        type="button"
        className={`w-full text-left bg-white border px-3 py-2 rounded-lg flex justify-between items-center transition-all duration-200
        ${
          isOpen
            ? 'border-blue-400 shadow-sm'
            : 'border-gray-200 hover:border-blue-300'
        }
        `}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span
          className={`text-sm ${
            selectedOption ? 'text-gray-800' : 'text-gray-400'
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <LuChevronDown
          className={`text-gray-500 transform transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          size={18}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 overflow-hidden">
          {options.length > 0 ? (
            options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => handleSelect(option.value)}
                className={`w-full flex justify-between items-center px-3 py-2 text-sm transition-colors duration-100
                    ${
                      option.value === value
                        ? 'bg-blue-50 text-blue-600 font-medium'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
              >
                <span>{option.label}</span>
                {option.value === value && (
                  <LuCheck size={16} className="text-blue-600" />
                )}
              </button>
            ))
          ) : (
            <div className="px-3 py-2 text-gray-500 text-sm text-center">
              No options available
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default SelectDropdown;

// import { useState } from 'react';
// import { LuChevronDown } from 'react-icons/lu';
// import useOutsideClick from '../hooks/useOutsideClick';

// function SelectDropdown({ options, value, onChange, placeholder }) {
//   const [isOpen, setIsOpen] = useState(false);
//   const { ref } = useOutsideClick(() => setIsOpen(false));
//   const handleSelect = (option) => {
//     onChange?.(option);
//     setIsOpen(false);
//   };
//   return (
//     <div className="relative w-full" ref={ref}>
//       <button
//         className="w-full text-black outline-none bg-white border border-slate-100 px-2.5 rounded-md flex justify-between items-center"
//         onClick={() => setIsOpen(!isOpen)}
//       >
//         {value
//           ? options.find((opt) => opt.value === value)?.label
//           : placeholder}
//         <span className="ml-2">
//           {isOpen ? <LuChevronDown className="" /> : <LuChevronDown />}
//         </span>
//       </button>
//       {isOpen && (
//         <div className="absolute w-full bg-white border border-slate-100 rounded-md mt-1 shadow-md z-10">
//           {options?.map((option) => (
//             <div
//               key={option.value}
//               onClick={() => handleSelect(option.value)}
//               className="px-3 py-2 cursor-pointer hover:bg-gray-100"
//             >
//               {option.label}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// export default SelectDropdown;
