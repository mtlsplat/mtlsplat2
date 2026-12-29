import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Eye, EyeOff, Lock, Shield, X } from 'lucide-react';
import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import { auth } from '../firebase';
import { isAdminUser } from '../constants/admin';

interface SecuritySettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  isAdmin: boolean;
  authLoading: boolean;
}

function authErrorMessage(error: unknown): string {
  const code = typeof error === 'object' && error !== null && 'code' in error
    ? String((error as { code?: unknown }).code ?? '')
    : '';
  switch (code) {
    case 'auth/invalid-email':
      return 'Adresse courriel invalide.';
    case 'auth/user-disabled':
      return 'Ce compte a été désactivé.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Courriel ou mot de passe incorrect.';
    case 'auth/too-many-requests':
      return 'Trop de tentatives. Réessayez dans quelques minutes.';
    case 'auth/network-request-failed':
      return 'Connexion réseau impossible. Vérifiez votre connexion.';
    case 'auth/operation-not-allowed':
      return "La connexion par courriel n'est pas activée pour ce site.";
    case 'auth/missing-email':
      return 'Saisissez votre adresse courriel pour recevoir le lien de réinitialisation.';
    default:
      return 'Connexion impossible. Réessayez.';
  }
}

export const SecuritySettingsModal: React.FC<SecuritySettingsModalProps> = ({
  isOpen,
  onClose,
  user,
  isAdmin,
  authLoading,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setPassword('');
      setShowPassword(false);
      setError(null);
      setInfo(null);
      setIsSubmitting(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (user && isAdmin) {
      setPassword('');
      setError(null);
    }
  }, [user, isAdmin]);

  if (!isOpen) return null;

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);

    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      setError('Veuillez saisir votre adresse courriel et votre mot de passe.');
      return;
    }

    setIsSubmitting(true);
    try {
      const credential = await signInWithEmailAndPassword(auth, cleanEmail, password);
      if (!isAdminUser(credential.user)) {
        await signOut(auth);
        setError("Ce compte n'a pas les droits administrateur. Utilisez le compte administrateur du site.");
        return;
      }
      setPassword('');
      setInfo('Connexion sécurisée réussie.');
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    setError(null);
    setInfo(null);
    try {
      await signOut(auth);
      setPassword('');
      setInfo('Vous êtes déconnecté.');
    } catch {
      setError('Impossible de se déconnecter. Réessayez.');
    }
  };

  const handlePasswordReset = async () => {
    setError(null);
    setInfo(null);
    const cleanEmail = (user?.email || email).trim();
    if (!cleanEmail) {
      setError('Saisissez votre adresse courriel pour recevoir le lien de réinitialisation.');
      return;
    }
    try {
      await sendPasswordResetEmail(auth, cleanEmail);
      setInfo(`Un courriel de réinitialisation a été envoyé à ${cleanEmail}.`);
    } catch (err) {
      setError(authErrorMessage(err));
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-access-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-white border-2 border-black p-6 shadow-[8px_8px_0px_#000000] text-black max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-black">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 border border-black bg-black text-white flex items-center justify-center">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <h3 id="admin-access-title" className="text-base font-black uppercase tracking-tight text-black">
                Accès administrateur
              </h3>
              <p className="text-xs font-mono text-black/60">Connexion Firebase sécurisée</p>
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

        <div className="mt-4 p-3 bg-zinc-50 border border-black text-xs font-mono space-y-1">
          <div className="font-bold flex items-center gap-1.5 uppercase">
            <Lock className="w-3.5 h-3.5 text-black" />
            <span>Écritures protégées côté serveur</span>
          </div>
          <p className="text-[11px] text-zinc-600 leading-relaxed">
            La connexion est gérée par Firebase Authentication. Les règles Firestore n'autorisent l'ajout, la modification et la suppression de splats que pour le compte administrateur.
          </p>
        </div>

        {authLoading ? (
          <div className="mt-5 p-4 border border-black bg-zinc-50 text-xs font-mono flex items-center gap-2">
            <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
            <span>Vérification de la session…</span>
          </div>
        ) : user && isAdmin ? (
          <div className="mt-4 space-y-4">
            <div className="p-3.5 border border-emerald-600 bg-emerald-50 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-[11px] font-mono font-bold uppercase text-emerald-900">Administrateur connecté</p>
                <p className="text-xs font-mono text-emerald-800 truncate mt-0.5">{user.email}</p>
              </div>
            </div>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Vous pouvez maintenant ajouter, modifier ou supprimer des splats directement depuis l'archive.
            </p>
            {info && (
              <div className="p-2.5 border border-emerald-500 bg-emerald-50 text-emerald-800 text-xs font-mono flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{info}</span>
              </div>
            )}
            {error && (
              <div className="p-2.5 border border-rose-500 bg-rose-50 text-rose-700 text-xs font-mono flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}
            <button
              type="button"
              onClick={handlePasswordReset}
              className="text-[11px] font-mono text-black/60 hover:text-black underline underline-offset-2"
            >
              Recevoir un lien de réinitialisation du mot de passe
            </button>
            <div className="pt-3 border-t border-black flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={handleSignOut}
                className="px-3 py-1.5 border border-black bg-white hover:bg-zinc-100 text-xs font-mono uppercase tracking-wider transition-colors"
              >
                Se déconnecter
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 border border-black bg-black text-white hover:bg-zinc-800 text-xs font-mono uppercase tracking-wider font-bold transition-colors"
              >
                Fermer
              </button>
            </div>
          </div>
        ) : user ? (
          <div className="mt-4 space-y-4">
            <div className="p-3.5 border border-amber-600 bg-amber-50 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] font-mono font-bold uppercase text-amber-900">Compte non autorisé</p>
                <p className="text-xs text-amber-800 mt-0.5">
                  Ce compte n'a pas les droits administrateur. Déconnectez-vous puis utilisez le compte administrateur du site.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={handleSignOut}
                className="px-3 py-1.5 border border-black bg-white hover:bg-zinc-100 text-xs font-mono uppercase tracking-wider transition-colors"
              >
                Se déconnecter
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 border border-black bg-black text-white hover:bg-zinc-800 text-xs font-mono uppercase tracking-wider font-bold transition-colors"
              >
                Fermer
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSignIn} className="mt-4 space-y-3.5 font-mono">
            <div>
              <label htmlFor="admin-email" className="block text-[11px] uppercase font-bold text-black mb-1">
                Adresse courriel administrateur
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                placeholder="vous@exemple.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                className="w-full p-2 border border-black bg-white text-xs font-mono focus:outline-none focus:bg-zinc-50"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-[11px] uppercase font-bold text-black mb-1">
                Mot de passe
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Entrez votre mot de passe administrateur"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  className="w-full p-2 pr-10 border border-black bg-white text-xs font-mono focus:outline-none focus:bg-zinc-50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-black/60 hover:text-black transition-colors"
                  title={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-2.5 border border-rose-600 bg-rose-50 text-rose-700 text-xs font-mono flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}
            {info && (
              <div className="p-2.5 border border-emerald-600 bg-emerald-50 text-emerald-800 text-xs font-mono flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{info}</span>
              </div>
            )}

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handlePasswordReset}
                className="text-[11px] text-black/60 hover:text-black underline underline-offset-2"
              >
                Mot de passe oublié ?
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1.5 border border-black bg-white hover:bg-zinc-100 text-xs uppercase"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !email.trim() || !password}
                className="px-4 py-1.5 border border-black bg-black text-white hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed text-xs uppercase font-bold"
              >
                {isSubmitting ? 'Connexion...' : 'Se connecter'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
