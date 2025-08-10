import React from 'react';
import Layout from './components/Layout';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ListPage from './pages/ListPage';
import FormComponent from './pages/FormComponent';
import './App.css';



const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="list" element={<ListPage />} />
          <Route path="form" element={<FormComponent />} />



        </Route>
      </Routes>
    </BrowserRouter>





  );
};

export default App;