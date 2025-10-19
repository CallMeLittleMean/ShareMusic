import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const DownloadPage = () => {
  const { id } = useParams();
  const [meta, setMeta] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/files/${id}`);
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
    window.location.href = `${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/files/${id}/download`;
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
