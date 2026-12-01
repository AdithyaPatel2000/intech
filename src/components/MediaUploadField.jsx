import { useState, useRef } from 'react';
import { Upload, RotateCcw, CheckCircle2, AlertCircle, Image as ImageIcon, Film } from 'lucide-react';
import { compressImageFile, uploadMediaToStorage } from '../firebase/galleryService';
import { isValidMediaUrl } from '../utils/validation';

export default function MediaUploadField({
  label,
  value,
  defaultValue = '',
  onChange,
  accept = 'image/*',
  mediaType = 'image',
  folder = 'site-media',
  aspectHint = 'Recommended: crisp PNG/JPEG',
  error = '',
}) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadErr, setUploadErr] = useState('');
  const [uploadDone, setUploadDone] = useState(false);
  const fileRef = useRef(null);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadErr('');
    setUploadDone(false);

    const isVideo = mediaType === 'video';
    if (isVideo && !file.type.startsWith('video/')) {
      setUploadErr('Please select a valid video file (MP4, WebM, MOV).');
      return;
    }
    if (!isVideo && !file.type.startsWith('image/')) {
      setUploadErr('Please select a valid image file (PNG, JPEG, WebP, SVG).');
      return;
    }
    const maxBytes = isVideo ? 80 * 1024 * 1024 : 10 * 1024 * 1024;
    if (file.size > maxBytes) {
      setUploadErr(`File is too large. Max size is ${isVideo ? '80 MB' : '10 MB'}.`);
      return;
    }

    setUploading(true);
    setProgress(0);
    try {
      const fileToUpload =
        !isVideo && file.type !== 'image/svg+xml' && file.type !== 'image/png'
          ? await compressImageFile(file, 1600, 0.86)
          : file;
      const downloadUrl = await uploadMediaToStorage(fileToUpload, folder, setProgress);
      onChange(downloadUrl);
      setUploadDone(true);
    } catch (err) {
      setUploadErr(err?.message || 'Upload failed. Check Firebase Storage permissions.');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const urlInvalid = Boolean(value && !isValidMediaUrl(value));

  return (
    <div
      style={{
        background: '#ffffff',
        border: error || urlInvalid ? '1px solid #ef4444' : '1px solid #e2e8f0',
        borderRadius: '14px',
        padding: '14px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
        <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '6px' }}>
          {mediaType === 'video' ? <Film size={14} color="#0284c7" /> : <ImageIcon size={14} color="#0284c7" />}
          <span>{label}</span>
        </label>
        <span style={{ fontSize: '0.72rem', color: '#64748b' }}>{aspectHint}</span>
      </div>

      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
        {/* Live Preview */}
        <div
          style={{
            width: mediaType === 'video' ? '120px' : '72px',
            height: '68px',
            borderRadius: '10px',
            overflow: 'hidden',
            background: '#0f172a',
            border: '1px solid #cbd5e1',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {value ? (
            mediaType === 'video' ? (
              <video src={value} muted playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <img src={value} alt={label} style={{ width: '100%', height: '100%', objectFit: 'contain', background: '#f8fafc' }} />
            )
          ) : (
            <span style={{ fontSize: '0.7rem', color: '#94a3b8' }}>No media</span>
          )}
        </div>

        {/* URL & Actions */}
        <div style={{ flex: 1, minWidth: '200px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <input
            type="text"
            value={value || ''}
            onChange={(e) => {
              setUploadDone(false);
              onChange(e.target.value);
            }}
            placeholder={mediaType === 'video' ? 'https://... or /assets/...' : 'https://... or /assets/...'}
            style={{
              width: '100%',
              padding: '8px 11px',
              borderRadius: '9px',
              border: error || urlInvalid ? '1px solid #ef4444' : '1px solid #cbd5e1',
              fontSize: '0.82rem',
              color: '#0f172a',
              background: '#f8fafc',
            }}
          />

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
            <input ref={fileRef} type="file" accept={accept} onChange={handleFileChange} style={{ display: 'none' }} />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '7px 12px',
                borderRadius: '8px',
                border: 'none',
                background: 'linear-gradient(135deg, #0284c7, #06b6d4)',
                color: '#ffffff',
                fontSize: '0.78rem',
                fontWeight: 700,
                opacity: uploading ? 0.7 : 1,
              }}
            >
              <Upload size={13} />
              <span>{uploading ? `Uploading ${progress}%` : `Upload ${mediaType === 'video' ? 'Video' : 'Image'}`}</span>
            </button>

            {defaultValue && value !== defaultValue && (
              <button
                type="button"
                onClick={() => {
                  setUploadDone(false);
                  setUploadErr('');
                  onChange(defaultValue);
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '7px 10px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#ffffff',
                  color: '#475569',
                  fontSize: '0.76rem',
                  fontWeight: 600,
                }}
              >
                <RotateCcw size={12} />
                <span>Default</span>
              </button>
            )}

            {uploadDone && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.76rem', color: '#059669', fontWeight: 600 }}>
                <CheckCircle2 size={13} /> Uploaded! Click Save Changes to publish.
              </span>
            )}
          </div>
        </div>
      </div>

      {uploading && (
        <div style={{ height: '5px', borderRadius: '999px', background: '#e2e8f0', overflow: 'hidden' }}>
          <div style={{ width: `${progress}%`, height: '100%', background: '#0284c7', transition: 'width 0.2s ease' }} />
        </div>
      )}

      {(uploadErr || error || urlInvalid) && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#dc2626', fontSize: '0.78rem', fontWeight: 600 }}>
          <AlertCircle size={13} />
          <span>{uploadErr || error || 'Enter a valid http(s) URL or /assets/ path.'}</span>
        </div>
      )}
    </div>
  );
}

