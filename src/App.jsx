import { Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import routes from './AppRouting';

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {routes.map(({ path, element }) => (
          <Route key={path} path={path} element={element} />
        ))}
      </Routes>
    </>
  );
}

export default App;
