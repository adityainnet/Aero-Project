import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Programs from "./pages/Programs";
import Fleet from "./pages/Fleet";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/common/ScrollToTop";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index         element={<Home />}     />
          <Route path="programs"   element={<Programs />} />
          <Route path="fleet"      element={<Fleet />}    />
          <Route path="about"      element={<About />}    />
          <Route path="contact"    element={<Contact />}  />
          <Route path="*"          element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
