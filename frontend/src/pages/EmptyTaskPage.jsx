// import { ClipboardList } from 'lucide-react';

import { FaClipboardList } from 'react-icons/fa';

function EmptyTaskPage() {
  return (
    <div className="flex flex-col items-center justify-center  text-center space-y-6 bg-white w-full  h-[70vh] rounded-2xl p-2">
      {/* Subtle animated icon */}
      <div className="p-6 bg-blue-100 rounded-full">
        {/* <ClipboardList className="text-blue-600" size={48} /> */}
        <FaClipboardList className="text-blue-600" size={48} />
      </div>

      {/* Heading */}
      <h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-2xl font-semibold text-gray-800"
      >
        No Tasks Yet
      </h2>

      {/* Description */}
      <p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-gray-500 max-w-md text-sm md:text-base"
      >
        Looks like you haven’t added any tasks yet. Start by creating your first
        task and stay organized!
      </p>
    </div>
  );
}

export default EmptyTaskPage;
