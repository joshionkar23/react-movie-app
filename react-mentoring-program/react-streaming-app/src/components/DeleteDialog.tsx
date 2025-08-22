import React from 'react';
import FocusTrap from 'focus-trap-react';
import './css/Dialog.css';
import { createPortal } from 'react-dom';

interface DeleteDialogProps {
  onClose: () => void;
  onConfirm: () => void;
}

const DeleteDialog: React.FC<DeleteDialogProps> = ({ onClose, onConfirm }) => {
  return createPortal(
    <FocusTrap>
      <div className="dialog-overlay">
        <div className="dialog">
          <div className="dialog-header">
            <h2>Delete Movie</h2>
            <button onClick={onClose} className="dialog-close-button">&times;</button>
          </div>
          <div className="dialog-body">
            <p>Are you sure you want to delete this movie?</p>
            <button onClick={onConfirm} className="dialog-confirm-button">Confirm</button>
          </div>
        </div>
      </div>
    </FocusTrap>,
    document.body
  );
};

export default DeleteDialog;