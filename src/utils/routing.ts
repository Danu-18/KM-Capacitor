import { useRouter } from 'next/router';
import { isNative } from './capacitor';

export const useCapacitorRouting = () => {
  const router = useRouter();

  const push = (path: string) => {
    if (isNative) {
      // For native mobile, use window.location to ensure proper navigation
      window.location.href = path;
    } else {
      router.push(path);
    }
  };

  const replace = (path: string) => {
    if (isNative) {
      window.location.replace(path);
    } else {
      router.replace(path);
    }
  };

  const back = () => {
    if (isNative) {
      window.history.back();
    } else {
      router.back();
    }
  };

  return {
    ...router,
    push,
    replace,
    back
  };
};
