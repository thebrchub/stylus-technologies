
import { useLayoutEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import { motion } from "motion/react";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Industries from "./pages/Industries";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";

function PlaceholderPage({ title }: { title: string }) {
  return (
    <main className="min-h-[60vh] flex items-center justify-center bg-cream">
      <div className="container-main text-center py-20">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
          Stylus Technologies
        </p>

        <h1 className="mt-4 font-heading text-4xl font-bold">
          {title}
        </h1>

        <p className="mt-4 text-gray-600">
          Industrial Sourcing... Simplified !!
        </p>
      </div>
    </main>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  useLayoutEffect(() => {
    const storageKey = `scroll-position:${location.pathname}`;

    // Restore saved position after a refresh.
    const savedPosition = sessionStorage.getItem(storageKey);

    if (savedPosition !== null) {
      requestAnimationFrame(() => {
        window.scrollTo(0, Number(savedPosition));
      });
    } else {
      window.scrollTo(0, 0);
    }

    // Save the current position before leaving or refreshing.
    const saveScrollPosition = () => {
      sessionStorage.setItem(
        storageKey,
        String(window.scrollY)
      );
    };

    window.addEventListener("scroll", saveScrollPosition, {
      passive: true,
    });

    window.addEventListener("beforeunload", saveScrollPosition);

    return () => {
      saveScrollPosition();
      window.removeEventListener("scroll", saveScrollPosition);
      window.removeEventListener("beforeunload", saveScrollPosition);
    };
  }, [location.pathname]);

  return (
    <motion.div
      key={location.pathname}
      className="relative bg-cream"
      initial={{
        opacity: 0.85,
        filter: "blur(8px)",
      }}
      animate={{
        opacity: 1,
        filter: "blur(0px)",
      }}
      transition={{
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route
          path="/products/:slug"
          element={<ProductDetails />}
        />
        <Route path="/industries" element={<Industries />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/quote"
          element={<PlaceholderPage title="Request a Quote" />}
        />
        <Route
          path="*"
          element={<PlaceholderPage title="Page Not Found" />}
        />
      </Routes>
    </motion.div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <AnimatedRoutes />
      <Footer />
    </BrowserRouter>
  );
}

export default App;
