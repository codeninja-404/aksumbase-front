import { RouterProvider } from 'react-router-dom';
import { router } from './routes/Router';
import { AuthContextProvider } from './context/AuthContext';
import './index.css';
import './styles/quill.css';

function App() {
  return (
    <AuthContextProvider>
      <RouterProvider router={router} />
    </AuthContextProvider>
  );
}

export default App;
