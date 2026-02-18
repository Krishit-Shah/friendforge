import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center pt-20">
      <div className="text-center">
        <h1 className="mb-2 text-6xl font-extrabold gradient-text">404</h1>
        <p className="mb-6 text-xl text-muted-foreground">Page not found</p>
        <Link to="/" className="btn-gradient inline-flex px-6 py-3 rounded-xl">
          Back to FriendForge
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
