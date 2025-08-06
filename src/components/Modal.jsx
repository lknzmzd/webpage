// components/Modal.jsx
const Modal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white text-black p-6 rounded-lg w-11/12 max-w-lg relative">
        <button onClick={onClose} className="absolute top-2 right-3 text-xl">✖</button>

        <form
          action="https://formspree.io/f/movlpalj"
          method="POST"
          className="flex flex-col gap-4 w-full max-w-md mx-auto"
        >
          <input
            type="text"
            name="name"
            placeholder="Your name"
            required
            className="rounded px-4 py-2 text-black"
          />
          <input
            type="email"
            name="email"
            placeholder="Your email"
            required
            className="rounded px-4 py-2 text-black"
          />
          <textarea
            name="message"
            placeholder="Your message"
            required
            className="rounded px-4 py-2 text-black min-h-[100px]"
          ></textarea>

          <button
            type="submit"
            className="bg-violet-500 hover:bg-violet-600 text-white font-bold py-2 px-4 rounded"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Modal;
