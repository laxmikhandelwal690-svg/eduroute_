import { Fragment } from 'react';
import { GraduationCap, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { isAuthBypassEnabled } from '../utils/localDemoAuth';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal = ({ isOpen, onClose }: AuthModalProps) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleSignup = () => {
    onClose();
    navigate(isAuthBypassEnabled() ? '/career-dashboard' : '/signup');
  };

  const handleSignin = () => {
    onClose();
    navigate(isAuthBypassEnabled() ? '/career-dashboard' : '/login');
  };

  return (
    <Fragment>
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
        onClick={onClose}
      />
      <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md">
        <div className="bg-white rounded-3xl p-8 shadow-2xl border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-black text-slate-900">Get Started</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <X className="h-5 w-5 text-slate-400" />
            </button>
          </div>

          <p className="text-slate-600 mb-8">
            Join thousands of learners on their journey to landing their dream tech role.
          </p>

          <div className="space-y-3">
            <button
              onClick={handleSignup}
              className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-indigo-600 transition-all"
            >
              Create Account
            </button>
            <button
              onClick={handleSignin}
              className="w-full py-4 bg-white border border-slate-200 text-slate-900 rounded-2xl font-bold hover:bg-slate-50 transition-all"
            >
              Sign In · EduRoute Career
            </button>
          </div>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" /><span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Separate learning space</span><div className="h-px flex-1 bg-slate-200" />
          </div>
          <button
            type="button"
            onClick={() => { onClose(); navigate('/class-selection'); }}
            className="flex w-full items-center justify-between rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-pink-50 px-5 py-4 text-left transition hover:border-amber-300 hover:shadow-md"
          >
            <span><span className="block text-sm font-extrabold text-slate-900">Junior learning</span><span className="mt-1 block text-xs text-slate-600">Nursery–Class 12 · choose a class to begin</span></span>
            <GraduationCap className="h-5 w-5 text-amber-600" />
          </button>
        </div>
      </div>
    </Fragment>
  );
};
