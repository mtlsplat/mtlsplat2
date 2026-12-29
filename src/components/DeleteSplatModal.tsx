import React, { useState, useEffect } from 'react';
import { X, Trash2, Lock, Loader2, ShieldAlert, AlertTriangle } from 'lucide-react';
import { SplatItem } from '../types/splat';
import { firebaseErrorMessage } from '../utils/firebaseErrorMessage';

interface DeleteSplatModalProps {
  isOpen: boolean;
  splat: SplatItem | null;
  onClose: () => void;
  onConfirmDelete: (id: string) => Promise<void> | void;
}

export const DeleteSplatModal: React.FC<DeleteSplatModalProps> = ({
  isOpen,
  splat,
  onClose,
  onConfirmDelete,
}) => {
  const [error, setError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Reset inputs when opening/closing or changing target splat
  useEffect(() => {
    if (isOpen) {
      setError(null);
      setIsDeleting(false);
    }
  }, [isOpen, splat]);

  if (!isOpen || !splat) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    setIsDeleting(true);
    try {
      await onConfirmDelete(splat.id);
      onClose();
    } catch (err) {
      setError(firebaseErrorMessage(err, 'Erreur lors de la suppression dans Firestore.'));
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white border-2 border-black p-6 shadow-[8px_8px_0px_#000000] text-black max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-black">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 border border-black bg-rose-600 text-white flex items-center justify-center">
              <Trash2 className="w-4 h-4 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-base font-black uppercase tracking-tight text-black">
                Supprimer le Gaussian Splat
              </h3>
              <p className="text-xs font-mono text-black/60">
                Action sécurisée · Administrateur connecté
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 border border-black bg-white hover:bg-black hover:text-white transition-colors"
            title="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Splat Target Summary */}
        <div className="mt-4 p-3.5 border border-black bg-zinc-50">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 border border-black bg-zinc-200 shrink-0 overflow-hidden flex items-center justify-center">
              {splat.posterUrl ? (
                <img
                  src={splat.posterUrl}
                  alt={splat.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-mono text-[9px] font-bold">3DGS</span>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase bg-black text-white px-1.5 py-0.5">
                  ID: {splat.supersplatId}
                </span>
                <span className="text-[10px] font-mono text-black/60">
                  {splat.splatCount || '1M RADIANCE'}
                </span>
              </div>
              <h4 className="text-sm font-black uppercase tracking-tight text-black mt-1 truncate">
                {splat.title}
              </h4>
              <p className="text-[11px] text-zinc-600 line-clamp-1 mt-0.5">
                {splat.description}
              </p>
            </div>
          </div>
        </div>

        {/* Warning notification */}
        <div className="mt-3 p-3 border border-rose-300 bg-rose-50 text-rose-900 flex items-start gap-2.5 text-xs font-mono">
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold uppercase tracking-wider text-[11px]">
              Attention : suppression irréversible
            </p>
            <p className="text-[11px] text-rose-800 mt-0.5">
              Ce modèle sera définitivement retiré de l'archive et de la base de données cloud Firestore pour tous les utilisateurs.
            </p>
          </div>
        </div>

        {/* Security Notification Banner */}
        <div className="mt-4 p-2.5 border border-black bg-zinc-50 flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-2">
            <Lock className="w-3.5 h-3.5 text-black shrink-0" />
            <span className="font-bold uppercase tracking-wider text-[11px]">Accès administrateur</span>
          </div>
          <span className="text-[10px] text-black/70 uppercase">
            Session Firebase vérifiée
          </span>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {/* Error Message */}
          {error && (
            <div className="p-3 border border-rose-500 bg-rose-50 text-rose-700 text-xs font-mono flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-black">
            <button
              type="button"
              onClick={onClose}
              disabled={isDeleting}
              className="px-4 py-2 border border-black bg-white hover:bg-black hover:text-white text-xs font-mono uppercase tracking-wider transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={isDeleting}
              className="px-4 py-2 border border-black text-xs font-mono uppercase tracking-wider transition-colors flex items-center gap-1.5 bg-rose-600 hover:bg-rose-700 text-white shadow-[2px_2px_0px_#000000] cursor-pointer disabled:opacity-50 disabled:cursor-wait"
            >
              {isDeleting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
              <span>{isDeleting ? 'Suppression...' : 'Confirmer la suppression'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
