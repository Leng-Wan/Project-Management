import { forwardRef, useRef, useImperativeHandle } from 'react';
import { createPortal } from 'react-dom';

const Modal = forwardRef(function Modal({ children }, ref) {
  const dialogRef = useRef();

  useImperativeHandle(ref, () => ({
    open() {
      dialogRef.current.showModal();
    }
  }));

  return createPortal(
    <dialog 
      ref={dialogRef}
      className="p-8 rounded-lg shadow-xl backdrop:bg-black/50"
    >
      <div className="text-center">
        {children}
      </div>
      <form method="dialog" className="mt-6 text-center">
        <button className="px-6 py-2 bg-stone-800 text-white rounded hover:bg-stone-700">
          Close
        </button>
      </form>
    </dialog>,
    document.getElementById('modal')
  );
});

export default Modal;