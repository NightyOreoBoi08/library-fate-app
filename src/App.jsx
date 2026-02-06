import { Routes, Route, useLocation } from 'react-router-dom';
// Using the full path to the file inside the folder
import HomePage from './pages/HomePage/HomePage';
import StudyPage from './pages/StudyPage/StudyPage';
import BookSelection from './pages/BookSelection/BookSelection';
import { PetProvider } from './context/PetContext';

function App() {
  const location = useLocation();

  return (
    <PetProvider>
      <div className="page-flip-container">
        <div key={location.pathname} className="page-flip">
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/select" element={<BookSelection />} />
            <Route path="/study" element={<StudyPage />} />
          </Routes>
        </div>
      </div>
    </PetProvider>
  );
}

export default App;