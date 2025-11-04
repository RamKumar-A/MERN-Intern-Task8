import Modal from './Modal';

function DeleteModal({ id, isOpen, onClose, handler }) {
  return (
    <Modal title="Delete" isOpen={isOpen} onClose={onClose}>
      <div className="space-y-4">
        <div className="text-sm md:text-base">
          Are you sure want to delete this task?
        </div>
        <div className="flex items-center justify-end gap-3">
          <button
            className="bg-gray-300 py-1  px-2 rounded-md"
            onClick={() => onClose()}
          >
            Cancel
          </button>
          <button
            className="bg-red-600 py-1 text-white px-2 rounded-md"
            onClick={() => handler(id)}
          >
            Delete
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default DeleteModal;
