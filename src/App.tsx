import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/AppLayout';
import { ToastProvider } from './components/Toast';
import { CreateOutingPage } from './pages/CreateOutingPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { OutingPage } from './pages/OutingPage';
import { PreviousOutingsPage } from './pages/PreviousOutingsPage';

export default function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/create" element={<CreateOutingPage />} />
            <Route path="/outings" element={<PreviousOutingsPage />} />
            <Route path="/outing/:id" element={<OutingPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}
