  interface Props {
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
    loading: boolean;
  }

  export function ConfirmDialog({ message, onConfirm, onCancel, loading }: Props) {
    return (
      <div className="modal-overlay">
        <div className="modal">
          <p>{message}</p>
          <div className="modal-actions">
            <button onClick={onCancel} disabled={loading}>Cancel</button>
            <button onClick={onConfirm} disabled={loading}>
              {loading ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </div>
    );
  }