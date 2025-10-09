import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Page1 from "./components/Page1";
import Page2 from "./components/Page2"
import Page3 from "./components/Page3"
import Page4 from "./components/Page4"
import Page5 from "./components/Page5"
import Page6 from "./components/Page6"
import Page7 from "./components/Page7"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />       {/* Home page */}
        <Route path="/page1" element={<Page1 />} /> {/* Page1 */}
        <Route path="/page2" element={<Page2 />} /> {/* Page2 */}
         <Route path="/page3" element={<Page3 />} /> {/* Page3 */}
         <Route path="/page4" element={<Page4 />} /> {/* Page4 */}
         <Route path="/page5" element={<Page5 />} /> {/* Page5 */}
         <Route path="/page6" element={<Page6 />} /> {/* Page6 */}
         <Route path="/page7" element={<Page7 />} /> {/* Page7 */}
      </Routes>
    </Router>
  );
}

export default App;
