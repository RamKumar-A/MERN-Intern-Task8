import { GoSignOut } from 'react-icons/go';
import { useUser } from '../context/UserContext';

function User() {
  const { user } = useUser();
  console.log(user);
  return (
    <div className="flex items-center justify-between bg-blue-50 p-3 rounded-xl">
      {/* User Info */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 flex items-center justify-center bg-blue-100 text-blue-700 font-semibold rounded-full">
          {user?.name?.split(' ')[0]?.split('')[0] || 'P'}
        </div>
        <div>
          <p className="font-semibold text-slate-800 capitalize">
            {user?.name || 'Profile'}
          </p>
          {/* <p className="text-xs text-slate-500">View and edit</p> */}
        </div>
      </div>

      {/* Settings Icon */}
      <button className="p-2 hover:bg-blue-100 rounded-full transition-colors duration-200">
        <GoSignOut />
      </button>
    </div>
  );
}

export default User;
