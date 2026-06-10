import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/index';
import Search from './pages/Search/index';
import MovieDetail from './pages/MovieDetail/index';
import Favorites from './pages/Favorites/index';
import Login from './pages/Login/index';
import Navbar from './components/Navbar/index';
import ProtectedRoute from './components/ProtectedRoute/index';


function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"          element={<Home />} />
        <Route path="/search"    element={<Search />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="/favorites" element={
          <ProtectedRoute>
            <Favorites />
          </ProtectedRoute>
        }/>
        <Route path="/login"     element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;