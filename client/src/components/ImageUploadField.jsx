import { useState } from 'react';
import { Upload, Link as LinkIcon, X, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { uploadAPI, getErrorMessage } from '../services/api';

const ImageUploadField = ({ value, onChange, label = 'Product Image' }) => {
  const [uploading, setUploading] = useState(false);
  const [mode, setMode] = useState('url');

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be under 5MB');
      return;
    }

    setUploading(true);
    try {
      const { data } = await uploadAPI.uploadImage(file);
      onChange(data.url);
      toast.success('Image uploaded');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Upload failed'));
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div>
      <label className="mb-2 block text-sm font-medium">{label} *</label>

      <div className="mb-3 flex gap-2">
        <button
          type="button"
          onClick={() => setMode('url')}
          className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium ${
            mode === 'url' ? 'bg-brand-green text-white' : 'bg-gray-100 text-gray-600'
          }`}
        >
          <LinkIcon className="h-4 w-4" /> URL
        </button>
        <button
          type="button"
          onClick={() => setMode('upload')}
          className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium ${
            mode === 'upload' ? 'bg-brand-green text-white' : 'bg-gray-100 text-gray-600'
          }`}
        >
          <Upload className="h-4 w-4" /> Upload
        </button>
      </div>

      {mode === 'url' ? (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="input-field"
          placeholder="https://example.com/image.jpg"
        />
      ) : (
        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-brand-green/40 bg-brand-green-light/30 px-4 py-8 transition-colors hover:border-brand-green">
          {uploading ? (
            <Loader2 className="h-8 w-8 animate-spin text-brand-green" />
          ) : (
            <>
              <Upload className="h-8 w-8 text-brand-green" />
              <span className="mt-2 text-sm font-medium text-brand-green">Click to upload image</span>
              <span className="mt-1 text-xs text-gray-500">JPG, PNG, WEBP, AVIF — max 5MB</span>
            </>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            disabled={uploading}
          />
        </label>
      )}

      {value && (
        <div className="relative mt-3 inline-block">
          <img src={value} alt="Preview" className="h-32 w-32 rounded-xl border object-cover" />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute -right-2 -top-2 rounded-full bg-brand-red p-1 text-white shadow"
            aria-label="Remove image"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageUploadField;
