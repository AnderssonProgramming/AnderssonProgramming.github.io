import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Home from './pages/Home';

function App() {
  return (
    // "user": respect the OS reduced-motion setting (transform animations become instant)
    <MotionConfig reducedMotion="user">
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </Router>
    </MotionConfig>
  );
}

export default App;
