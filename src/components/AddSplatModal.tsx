import React, { useState } from 'react';
import { X, Plus, AlertCircle, Lock } from 'lucide-react';
import { SplatItem } from '../types/splat';
import { extractSupersplatId } from '../data/defaultSplats';
import { firebaseErrorMessage } from '../utils/firebaseErrorMessage';

interface AddSplatModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (newSplat: SplatItem) => Promise<void> | void;
}

export const AddSplatModal: React.FC<AddSplatModalProps> = ({ isOpen, onClose, onAdd }) => {
  const [inputUrl, setInputUrl] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [splatCount, setSplatCount] = useState('~1.0M splats');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsed = extractSupersplatId(inputUrl);
    if (!parsed) {
      setError('Veuillez entrer une URL valide SuperSplat (ex: https://superspl.at/s?id=300fa8ae) ou un identifiant.');
      return;
    }

    const newSplat: SplatItem = {
      id: `custom-${parsed.id}-${Date.now()}`,
      supersplatId: parsed.id,
      title: title.trim() || `Gaussian Splat ${parsed.id}`,
      description: description.trim() || 'Capture spatiale 3D Gaussian Splat archivée dans MTLSPLAT.',
      url: parsed.url,
      posterUrl: parsed.posterUrl,
      category: 'Archive 3D',
      splatCount: splatCount || '~1M splats',
      captureNotes: 'Capture ajoutée manuellement (Autorisation confirmée)',
      createdAt: new Date().toISOString().split('T')[0],
      isUserOriginal: false,
    };

    setIsSubmitting(true);
    try {
      await onAdd(newSplat);
      setInputUrl('');
      setTitle('');
      setDescription('');
      onClose();
    } catch (err: unknown) {
      setError(firebaseErrorMessage(err, 'Erreur de publication dans la base Firestore.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const parsedPreview = inputUrl.trim() ? extractSupersplatId(inputUrl) : null;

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
            <div className="w-8 h-8 border border-black bg-black text-white flex items-center justify-center">
              <Plus className="w-4 h-4 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-base font-black uppercase tracking-tight text-black">Ajouter un Gaussian Splat</h3>
              <p className="text-xs font-mono text-black/60">Importer une capture ou un identifiant SuperSplat</p>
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
          {/* SuperSplat URL Input */}
          <div>
            <label className="block text-[11px] font-mono uppercase text-black font-bold mb-1.5">
              URL SuperSplat, Iframe, ou ID <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="ex: https://superspl.at/s?id=300fa8ae ou 300fa8ae"
              value={inputUrl}
              onChange={(e) => {
                setInputUrl(e.target.value);
                if (error) setError(null);
              }}
              className="w-full bg-white border border-black px-3 py-2 text-xs text-black placeholder:text-black/40 focus:outline-none font-mono"
            />
            {parsedPreview && (
              <p className="mt-1.5 text-[11px] text-black font-mono font-bold">
                ID Détecté: <span className="underline">{parsedPreview.id}</span> · Prêt pour intégration
              </p>
            )}
          </div>

          {/* Title */}
          <div>
            <label className="block text-[11px] font-mono uppercase text-black font-bold mb-1.5">
              Titre de la Scène
            </label>
            <input
              type="text"
              placeholder="ex: Moto Vintage Mile-End Radiance Field"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-white border border-black px-3 py-2 text-xs text-black placeholder:text-black/40 focus:outline-none"
            />
          </div>

          {/* Splat Count / Density */}
          <div>
            <label className="block text-[11px] font-mono uppercase text-black font-bold mb-1.5">
              Nombre de Splats / Résolution Radiance
            </label>
            <input
              type="text"
              placeholder="ex: ~1.2M splats"
              value={splatCount}
              onChange={(e) => setSplatCount(e.target.value)}
              className="w-full bg-white border border-black px-3 py-2 text-xs text-black placeholder:text-black/40 font-mono focus:outline-none"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-[11px] font-mono uppercase text-black font-bold mb-1.5">
              Description / Notes de Capture
            </label>
            <textarea
              rows={2}
              placeholder="Détails du lieu, conditions d'éclairage ou matériel de scan..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-white border border-black px-3 py-2 text-xs text-black placeholder:text-black/40 focus:outline-none resize-none"
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-2.5 border border-rose-600 bg-rose-50 flex items-center gap-2 text-xs font-mono text-rose-700 font-bold">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          {/* Actions */}
          <div className="pt-3 border-t border-black flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-mono uppercase tracking-wider text-black border border-black hover:bg-black hover:text-white transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-wider text-white border border-black font-bold transition-colors flex items-center gap-1.5 ${
                isSubmitting
                  ? 'bg-zinc-700 cursor-wait'
                  : 'bg-black hover:bg-zinc-800 cursor-pointer shadow-[2px_2px_0px_#000000]'
              }`}
            >
              {isSubmitting ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Enregistrement Cloud...</span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" />
                  <span>Ajouter à l'Archive</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
