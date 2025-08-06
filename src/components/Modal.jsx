// components/Modal.jsx
const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white text-black p-6 rounded-lg w-11/12 max-w-lg relative">
        <button onClick={onClose} className="absolute top-2 right-3 text-xl">✖</button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
