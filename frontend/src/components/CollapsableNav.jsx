import { HiChevronRight } from 'react-icons/hi2';
import { NavLink } from 'react-router-dom';
import { useToggle } from '../hooks/useToggle';
import Collapse from './Collapse';

function CollapsableNav({ data, navIcon, navName, getLength }) {
  const toggleNav = useToggle();
  return (
    <li className="">
      <div className="flex items-center justify-between gap-3 p-2 text-sm ">
        <div className="bg-gray-300 p-2 rounded-full text-xl ">{navIcon}</div>
        <div className="flex-1 capitalize">{navName}</div>
        <button
          className="hover:bg-blue-50 hover:text-blue-500 rounded-full p-1 cursor-pointer"
          onClick={toggleNav.toggle}
        >
          <HiChevronRight
            className={`${
              toggleNav.isOpen ? 'rotate-90' : 'rotate-0'
            } transition-transform duration-200`}
          />
        </button>
      </div>
      <Collapse open={toggleNav.isOpen}>
        <ul className="h-full overflow-auto px-4 py-2 gap-4 flex flex-col">
          {data?.map((item) => (
            <NavLink to={`/${navName}/${item}`} key={item}>
              <li className="flex items-center justify-between gap-3 p-2 text-sm ">
                <div className="flex-1 capitalize">{item}</div>
                {getLength && <div>{getLength(item)}</div>}
              </li>
            </NavLink>
          ))}
        </ul>
      </Collapse>
    </li>
  );
}

export default CollapsableNav;
