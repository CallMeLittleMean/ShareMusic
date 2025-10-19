import React, { useRef, useState } from 'react';

const UploadPage = () => {
  const fileInputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [uploaded, setUploaded] = useState(null);
  const [copyMsg, setCopyMsg] = useState('');

  const onSelectFile = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    if (f.type !== 'audio/mpeg' && !f.name.toLowerCase().endsWith('.mp3')) {
      alert('Only MP3 files supported');
      return;
    }
    setFile(f);
  };

  const onDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const f = e.dataTransfer.files[0];
      if (f.type !== 'audio/mpeg' && !f.name.toLowerCase().endsWith('.mp3')) {
        alert('Only MP3 files supported');
        return;
      }
      setFile(f);
    }
  };

  const onUpload = async () => {
    if (!file) return;
    try {
      const form = new FormData();
      form.append('file', file);
      const apiBase = (process.env.REACT_APP_API_URL && process.env.REACT_APP_API_URL.trim()) || (process.env.NODE_ENV === 'development' ? 'http://localhost:5000' : '');

      // Helpful runtime diagnostic for production misconfigurations
      if (typeof window !== 'undefined' && window.location && window.location.hostname !== 'localhost' && apiBase.includes('localhost')) {
        throw new Error('Frontend is calling a localhost API. On Vercel, set REACT_APP_API_URL to your backend URL in Project Settings > Environment Variables, then redeploy.');
      }

      const res = await fetch(`${apiBase}/api/files`, {
        method: 'POST',
        body: form
      });
      if (!res.ok) throw new Error('Upload failed');
      const data = await res.json();
      setUploaded(data);
    } catch (err) {
      const msg = err?.message || 'Upload failed';
      alert(msg);
    }
  };

  const copyLink = async () => {
    if (!uploaded) return;
    const link = `${window.location.origin}/download/${uploaded.id}`;
    try {
      await navigator.clipboard.writeText(link);
      setCopyMsg('Copied!');
      setTimeout(() => setCopyMsg(''), 1500);
    } catch (_) {
      setCopyMsg('Copy failed');
    }
  };

  const onClickDrop = () => fileInputRef.current?.click();

  const reset = () => {
    setFile(null);
    setUploaded(null);
  };

  return (
    <div className="page">
      <h1>Welcome to the music sharing app</h1>
      {!uploaded ? (
        <>
          <div
            className="dropzone"
            onDragOver={(e) => e.preventDefault()}
            onDrop={onDrop}
            onClick={onClickDrop}
            role="button"
            aria-label="dropzone"
          >
            <input
              type="file"
              accept=".mp3,audio/mpeg"
              ref={fileInputRef}
              style={{ display: 'none' }}
              onChange={onSelectFile}
            />
            {!file ? (
              <p><strong>Click to upload</strong> or drag and drop<br/>Only MP3 files supported</p>
            ) : (
              <div className="filecard">
                <div className="filename">{file.name}</div>
                <div className="filesize">{(file.size / (1024 * 1024)).toFixed(2)} MB</div>
              </div>
            )}
          </div>
          <button className="primary" onClick={onUpload} disabled={!file}>Upload</button>
        </>
      ) : (
        <>
          <div className="filecard dark">
            <div className="filename">{uploaded.originalName}</div>
            <div className="filesize">{(uploaded.sizeMB).toFixed(2)} MB</div>
          </div>
          <p>File was uploaded successfully. Share this link with your friend!</p>
          <div className="sharebox">
            <input readOnly value={`${window.location.origin}/download/${uploaded.id}`} />
            <button onClick={copyLink}>Copy Link</button>
          </div>
          {copyMsg && <div className="copymsg">{copyMsg}</div>}
          <button className="primary" onClick={reset}>Upload New File</button>
        </>
      )}
    </div>
  );
};

export default UploadPage;
