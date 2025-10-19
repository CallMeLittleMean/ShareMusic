import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const DownloadPage = () => {
  const { id } = useParams();
  const [meta, setMeta] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const apiBase = (process.env.REACT_APP_API_URL && process.env.REACT_APP_API_URL.trim()) || (process.env.NODE_ENV === 'development' ? 'http://localhost:5000' : '');
        if (typeof window !== 'undefined' && window.location && window.location.hostname !== 'localhost' && apiBase.includes('localhost')) {
          throw new Error('Frontend is calling a localhost API. On Vercel, set REACT_APP_API_URL to your backend URL and redeploy.');
        }
        const res = await fetch(`${apiBase}/api/files/${id}`);
        if (!res.ok) throw new Error('File not found');
        const data = await res.json();
        setMeta(data);
      } catch (e) {
        setError(e.message);
      }
    };
    load();
  }, [id]);

  const download = () => {
    const apiBase = (process.env.REACT_APP_API_URL && process.env.REACT_APP_API_URL.trim()) || (process.env.NODE_ENV === 'development' ? 'http://localhost:5000' : '');
    if (typeof window !== 'undefined' && window.location && window.location.hostname !== 'localhost' && apiBase.includes('localhost')) {
      alert('Frontend is calling a localhost API. On Vercel, set REACT_APP_API_URL to your backend URL and redeploy.');
      return;
    }
    window.location.href = `${apiBase}/api/files/${id}/download`;
  };

  if (error) return <div className="page"><p>{error}</p></div>;
  if (!meta) return <div className="page"><p>Loading...</p></div>;

  return (
    <div className="page">
      <p>Your file is ready to be downloaded.</p>
      <div className="filecard dark">
        <div className="filename">{meta.originalName}</div>
        <div className="filesize">{(meta.sizeMB).toFixed(2)} MB</div>
      </div>
      <button className="primary" onClick={download}>Download</button>
    </div>
  );
};

export default DownloadPage;
