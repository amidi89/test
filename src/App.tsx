import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import ruRU from 'antd/locale/ru_RU';
import ApplicationsList from './pages/ApplicationsList';
import ApplicationDetail from './pages/ApplicationDetail';
import './styles/App.scss';

import dayjs from 'dayjs';
import 'dayjs/locale/ru';
dayjs.locale('ru');

const App: React.FC = () => {
  return (
    <ConfigProvider locale={ruRU}>
      <Router>
        <div className="app">
          <header className="app-header">
            <div className="container">
              <h1>Управление заявками</h1>
            </div>
          </header>

          <main className="app-main">
            <Routes>
              <Route path="/" element={<ApplicationsList />} />
              <Route path="/application/:id" element={<ApplicationDetail />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <footer className="app-footer">
            <div className="container">
              <p>&copy; 2024 Система управления заявками</p>
            </div>
          </footer>
        </div>
      </Router>
    </ConfigProvider>
  );
};

export default App;
