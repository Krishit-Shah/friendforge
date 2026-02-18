import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        // If there is a hash, attempt to scroll to the element
        if (hash) {
            // Use a timeout to ensure the element is rendered, especially with route transitions
            const timer = setTimeout(() => {
                const id = hash.replace("#", "");
                const element = document.getElementById(id);
                if (element) {
                    const yOffset = -100; // Offset for fixed navbar
                    const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
                    window.scrollTo({ top: y, behavior: "smooth" });
                }
            }, 500); // Wait for AnimatePresence exit (300ms) + buffer
            return () => clearTimeout(timer);
        }

        // Otherwise, scroll to top instantly
        window.scrollTo(0, 0);
    }, [pathname, hash]);

    return null;
};

export default ScrollToTop;
