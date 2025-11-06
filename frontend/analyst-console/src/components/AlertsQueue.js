import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ActionPanel from './ActionPanel';
const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:3001';

export default function AlertsQueue({ token }){
  const [alerts, setAlerts] = useState([]);
  const [selected, setSelected] = useState(null);

  async function fetchAlerts(){
    const res = await axios.get(`${API_BASE}/alerts/unreviewed`);
    setAlerts(res.data);
  }

  useEffect(()=>{
    fetchAlerts();
    const id = setInterval(fetchAlerts, 3000);
    return ()=>clearInterval(id);
  },[]);

  return (
    <div style={{display:'flex',gap:20,padding:20,fontFamily:'sans-serif'}}>
      <div style={{flex:1}}>
        <h2>Unreviewed Alerts</h2>
        <ul>
          {alerts.map(a => (
            <li key={a._id} style={{borderBottom:'1px solid #eee', padding:10}}>
              <div><strong>Account:</strong> {a.accountId}</div>
              <div><strong>Tx:</strong> {a.transactionId}</div>
              <div><strong>Score:</strong> {a.riskScore}</div>
              <button onClick={()=>setSelected(a)}>Open</button>
            </li>
          ))}
        </ul>
      </div>
      <div style={{width:420}}>
        <h2>Detail</h2>
        {selected ? (
          <>
            <pre style={{maxHeight:300,overflow:'auto'}}>{JSON.stringify(selected,null,2)}</pre>
            <ActionPanel alert={selected} onActionDone={()=>{ setSelected(null); fetchAlerts(); }} />
          </>
        ) : <div>Select an alert</div>}
      </div>
    </div>
  );
}
