import React, { useState } from 'react';
import Login from './components/Login';
import AlertsQueue from './components/AlertsQueue';

export default function App(){
  const [token, setToken] = useState(localStorage.getItem('token'));
  if (!token) return <Login onLogin={(t)=>{ localStorage.setItem('token', t); setToken(t); }} />;
  return <AlertsQueue token={token} />;
}
