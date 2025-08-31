import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import { lazy, Suspense } from "react";
import NavBar from "./components/NavBar";

// lazy imports (code splitting). nesting is in lazy function for displaying it when it's really needed
const Home = lazy(() => import("./pages/Home"));
const Movies = lazy(() => import("./pages/Movies"));
const MovieDetails = lazy(() => import("./components/MovieDetails"));
const Cast = lazy(() => import("./components/Cast"));
const Reviews = lazy(() => import("./components/Reviews"));

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      {/* using suspense here for displaying loading text */}
      <Suspense fallback={<div className="text-center p-4">Loading...</div>}> 
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/movies"
            element={
              <>
                <Movies />
                <Outlet />
              </>
            }
          />

          <Route path="/movies/:movieId" element={<MovieDetails />}>
            <Route path="cast" element={<Cast />} />
            <Route path="reviews" element={<Reviews />} />
          </Route>

          {/* if route isn't correct */}
          <Route path="*" element={<Home />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
