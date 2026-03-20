import { useLocation } from "react-router-dom";
import { useEffect, useState, type ReactNode } from "react";

const PageTransition = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const [displayChildren, setDisplayChildren] = useState(children);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    setTransitioning(true);
    const timer = setTimeout(() => {
      setDisplayChildren(children);
      setTransitioning(false);
    }, 80);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  // On first render, just show immediately
  useEffect(() => {
    setDisplayChildren(children);
  }, [children]);

  return (
    <div
      className={transitioning ? "opacity-0" : "animate-page-enter"}
      style={{ minHeight: "100vh" }}
    >
      {displayChildren}
    </div>
  );
};

export default PageTransition;
