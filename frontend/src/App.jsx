import { useEffect, useState } from 'react';
export default function App() {
  const [students,setStudents]=useState([]);
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [error,setError]=useState('');
  async function load(){
    try { const r=await fetch('/api/students'); if(!r.ok) throw new Error('API returned '+r.status); setStudents(await r.json()); setError(''); }
    catch(e){setError('Could not load students. Check backend and database. '+e.message);}
  }
  useEffect(()=>{load()},[]);
  async function add(e){
    e.preventDefault(); setError('');
    try { const r=await fetch('/api/students',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email})});
      if(!r.ok) throw new Error(await r.text()); setName('');setEmail('');await load();
    } catch(e){setError('Save failed: '+e.message);}
  }
  async function remove(id){await fetch('/api/students/'+id,{method:'DELETE'});load();}
  return <main><header><p className="eyebrow">THREE-TIER DEMO</p><h1>Student Portal</h1><p>React · Spring Boot · MySQL</p></header>
    <section className="panel"><h2>Add a student</h2><form onSubmit={add}>
      <input required placeholder="Student name" value={name} onChange={e=>setName(e.target.value)}/>
      <input required type="email" placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)}/>
      <button>Add student</button></form>{error && <p className="error">{error}</p>}</section>
    <section className="panel"><div className="heading"><h2>Students</h2><button className="secondary" onClick={load}>Refresh</button></div>
      {students.length===0?<p className="muted">No students yet. Add the first one above.</p>:<div className="table">{students.map(s=><div className="student" key={s.id}><div><b>{s.name}</b><small>{s.email}</small></div><button className="delete" onClick={()=>remove(s.id)}>Delete</button></div>)}</div>}
    </section><footer>Demo application for learning AWS EC2 and Docker Compose</footer></main>;
}
