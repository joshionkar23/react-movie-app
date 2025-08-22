import React, { JSX } from 'react';
import FocusTrap from 'focus-trap-react';
import './css/Dialog.css';
import { createPortal } from 'react-dom';

interface DialogProps {
  title: string | JSX.Element;
  children: React.ReactNode;
  onClose: () => void;
}

const Dialog: React.FC<DialogProps> = ({ title, children, onClose }) => {
  return createPortal(
    <FocusTrap>
      <div className="dialog-overlay">
        <div className="dialog">
          <div className="dialog-header">
            <h2>{title}</h2>
            <button onClick={onClose} className="dialog-close-button">&times;</button>
          </div>
          <div className="dialog-body">
            {children}
          </div>
        </div>
      </div>
    </FocusTrap>,
    document.body
  );
};

export default Dialog;