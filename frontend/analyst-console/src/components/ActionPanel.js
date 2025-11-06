import React, { useState } from 'react';
import axios from 'axios';
const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:3001';

export default function ActionPanel({ alert, onActionDone }){
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  async function postAction(action){
    setLoading(true);
    try{
      await axios.post(`${API_BASE}/alerts/${alert._id}/action`, { action, comment, by: 'analyst-local' });
      onActionDone();
    }catch(e){
      alert('Failed to submit');
    } finally {
      setLoading(false);
    }
  }
  return (
    <div>
      <textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder="Audit comment" style={{width:'100%',height:80}} />
      <div style={{display:'flex',gap:10,marginTop:10}}>
        <button onClick={()=>postAction('approve')} disabled={loading}>Approve</button>
        <button onClick={()=>postAction('block')} disabled={loading}>Block</button>
        <button onClick={()=>postAction('escalate')} disabled={loading}>Escalate</button>
      </div>
    </div>
  );
}
