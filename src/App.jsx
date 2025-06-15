// import { RouterProvider } from 'react-router-dom';
// import { router } from './routes/Router';
// import { AuthContextProvider } from './context/AuthContext';
// import './index.css';
// import './styles/quill.css';

// function App() {
//   return (
//     <AuthContextProvider>
//       <RouterProvider router={router} />
//     </AuthContextProvider>
//   );
// }

// export default App;
import { RouterProvider } from 'react-router-dom';
import { router } from './routes/Router';
import { AuthContextProvider } from './context/AuthContext';
import { useEffect } from 'react';

import './index.css';
import './styles/quill.css';
import apiRequest from './lib/apiRequest';

function App() {
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const userId = user?.id;

    if (!userId) return;

    const fetchBookmarks = async () => {
      try {
        const response = await apiRequest.get(`/property/bookmark/${userId}`);
        if (response.data.success && Array.isArray(response.data.data)) {
          const bookmarkIds = response.data.data.map(bookmark => bookmark.propertyId);
          localStorage.setItem("bookmarks", JSON.stringify(bookmarkIds));
        }
      } catch (err) {
        console.error("Error fetching bookmarks in App:", err);
        // Silently fail to avoid disrupting app
      }
    };

    fetchBookmarks();
  }, []);

  return (
    <AuthContextProvider>
      <RouterProvider router={router} />
    </AuthContextProvider>
  );
}

export default App;