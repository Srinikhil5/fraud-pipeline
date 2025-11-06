import React, { useState } from 'react';
import axios from 'axios';
const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:3001';

export default function Login({ onLogin }){
  const [username, setU] = useState('analyst');
  const [password, setP] = useState('nimbus123');
  const [err, setErr] = useState('');
  async function submit(e){
    e.preventDefault();
    try{
      const res = await axios.post(`${API_BASE}/auth/login`, { username, password });
      onLogin(res.data.token);
    }catch(e){ setErr('Invalid credentials'); }
  }
  return (
    <div style={{maxWidth:320, margin:'80px auto', fontFamily:'sans-serif'}}>
      <h2>Analyst Login</h2>
      <form onSubmit={submit}>
        <input value={username} onChange={e=>setU(e.target.value)} placeholder="username" style={{width:'100%',padding:8,margin:'8px 0'}} />
        <input value={password} type="password" onChange={e=>setP(e.target.value)} placeholder="password" style={{width:'100%',padding:8,margin:'8px 0'}} />
        <button style={{width:'100%',padding:10}}>Login</button>
      </form>
      {err && <div style={{color:'red',marginTop:8}}>{err}</div>}
    </div>
  );
}
