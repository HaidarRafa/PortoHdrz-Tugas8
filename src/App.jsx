import { Route, Routes } from 'react-router-dom'
import MainLayout from './components/MainLayout.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import CatalogPage from './pages/CatalogPage.jsx'
import CollectionPage from './pages/CollectionPage.jsx'
import BookDetailPage from './pages/BookDetailPage.jsx'
import NotesPage from './pages/NotesPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="buku" element={<CatalogPage />} />
        <Route path="buku/:workId" element={<BookDetailPage />} />
        <Route path="koleksi" element={<CollectionPage />} />
        <Route path="catatan" element={<NotesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
