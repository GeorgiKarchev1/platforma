import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <h1 className="font-display text-8xl font-bold text-gradient mb-4">404</h1>
        <p className="text-xl text-muted-foreground mb-8">
          Oops! Page not found
        </p>
        <Link to="/">
          <MagneticButton variant="primary">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Return to Home
          </MagneticButton>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
