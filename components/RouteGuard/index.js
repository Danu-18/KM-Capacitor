import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
export { RouteGuard };

function RouteGuard({ children }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [ready, setReady] = useState(false);

  const token_exists = useSelector(
    (state) => state?.authApi?.mutations?.loginDetails?.data?.data
  );

  useEffect(() => {
    // Initial auth check on mount and whenever token changes
    authCheck(router.asPath, token_exists);

    // Re-check on completed route changes
    const onRouteChangeComplete = (url) => authCheck(url, token_exists);
    router.events.on("routeChangeComplete", onRouteChangeComplete);

    return () => {
      router.events.off("routeChangeComplete", onRouteChangeComplete);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token_exists]);

  function authCheck(url, token) {
    const publicPaths = ["/", "/register", "/login"];
    const path = url.split("?")[0];

    if (!token && !publicPaths.includes(path)) {
      setAuthorized(false);
      setReady(true);
      router.replace({ pathname: "/" }).catch((e) => {
        if (!e.cancelled) throw e;
      });
    } else {
      setAuthorized(true);
      setReady(true);
    }
  }

  // Optional: render a loader until the first check runs
  if (!ready) return null;

  return authorized ? children : null;
}
