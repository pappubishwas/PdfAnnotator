import React, { useEffect, useState, useContext } from "react";
import { api } from "../api";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard(){
  const [list, setList] = useState([]);
  const [file, setFile] = useState(null);
  const { logout } = useContext(AuthContext);
  const nav = useNavigate();

const fetchList = async () => {
  try {
    const { data } = await api.get("/pdfs/my");
    console.log("PDF list response:", data);
    setList(data.list || data); 
  } catch (err) {
    console.error("Failed to fetch PDFs:", err.response?.data || err.message);
  }
};

const { user, token } = useContext(AuthContext);

useEffect(() => {
  if (user && token) fetchList();
}, [user, token]);


  const upload = async (e) => {
    e.preventDefault();
    if (!file) return alert("Choose a file");
    const fd = new FormData();
    fd.append("pdf", file);
    const { data } = await api.post("/pdfs/upload", fd, { headers: { "Content-Type": "multipart/form-data" } });
    setFile(null);
    fetchList();
  };

  const remove = async (uuid) => {
    if (!confirm("Delete?")) return;
    await api.delete(`/pdfs/${uuid}`);
    fetchList();
  };

  return (
    <div className="min-h-screen p-6 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">My Library</h2>
          <div className="flex gap-2">
            <button onClick={()=>{ logout(); nav("/"); }} className="px-3 py-1 border rounded">Logout</button>
          </div>
        </div>

        <form onSubmit={upload} className="mb-6 flex gap-2">
          <input type="file" accept="application/pdf" onChange={(e)=>setFile(e.target.files?.[0])} />
          <button className="px-3 py-1 bg-blue-600 text-white rounded">Upload</button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {list.map(pdf => (
            <div key={pdf.uuid} className="bg-white p-4 rounded shadow">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-semibold">{pdf.originalName || pdf.filename}</div>
                  <div className="text-sm text-slate-500">Uploaded: {new Date(pdf.uploadedAt).toLocaleString()}</div>
                </div>
                <div className="flex gap-2">
                  <Link to={`/pdf/${pdf.uuid}`} className="px-2 py-1 bg-indigo-600 text-white rounded">Open</Link>
                  <button onClick={()=>remove(pdf.uuid)} className="px-2 py-1 border rounded">Delete</button>
                </div>
              </div>
            </div>
          ))}
          {list.length === 0 && <div className="text-slate-500">No PDFs yet — upload one.</div>}
        </div>
      </div>
    </div>
  );
}
