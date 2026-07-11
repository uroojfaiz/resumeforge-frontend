import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import PageLoader from '../components/common/PageLoader';

// Handles redirect from backend after Google OAuth: /auth/callback?token=...
export default function AuthCallback() {
  const [searchParams] = useSearchParams();
  const { loginWithToken } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get('token');
    if (!token) {
      navigate('/login?error=missing_token');
      return;
    }
    loginWithToken(token)
      .then(() => {
        toast.success('Signed in with Google!');
        navigate('/dashboard');
      })
      .catch(() => {
        navigate('/login?error=google_auth_failed');
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  return <PageLoader />;
}
