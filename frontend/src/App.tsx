import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import AuthPage from './pages/LoginPage/LoginPage';
import { RegisterPage } from './pages/RegisterPage/RegisterPage';
import AuthLayout from './layouts/AuthLayout';
import PipelinesPage from './pages/PipelinesPage/PipelinesPage';
import CredentialsPage from './pages/CredentialsPage/CredentialsPage';
import StoragesPage from './pages/StoragesPage/StoragesPage';
import ScriptsPage from './pages/ScriptsPage/ScriptsPage';
import PipelineEditorPage from './pages/PipelineEditorPage/PipelineEditorPage';
import PipelineEditorLayout from './layouts/PipelineEditorLayout';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path='/' element={<PipelinesPage />} />
          <Route path='/credentials' element={<CredentialsPage />} />
          <Route path='/storages' element={<StoragesPage />} />
          <Route path='/scripts' element={<ScriptsPage />} />
        </Route>
        <Route element={<PipelineEditorLayout />}>
          <Route path='/pipelines/:id' element={<PipelineEditorPage />} />
        </Route>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<AuthPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;