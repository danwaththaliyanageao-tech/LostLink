import React, { useRef, useState } from 'react';
import { Upload, X, Image as ImageIcon, Check } from 'lucide-react';

interface ImageUploadPreviewProps {
  value?: string;
  onChange: (imageUrl: string) => void;
  label?: string;
  defaultSample?: string;
}

const SAMPLE_IMAGES = [
  {
    name: 'Black Leather Wallet',
    url: '/src/assets/images/item_black_wallet_1790927504089.jpg',
  },
  {
    name: 'Navy Blue Backpack',
    url: '/src/assets/images/item_blue_backpack_1790927516658.jpg',
  },
  {
    name: 'Samsung Galaxy Phone',
    url: '/src/assets/images/item_samsung_phone_1790927530278.jpg',
  },
  {
    name: 'House Keys Carabiner',
    url: '/src/assets/images/item_keys_carabiner_1790927547113.jpg',
  },
];

export const ImageUploadPreview: React.FC<ImageUploadPreviewProps> = ({
  value,
  onChange,
  label = 'Reference Photo (Optional)',
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileSize, setFileSize] = useState<string | null>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file (PNG, JPG, WebP).');
      return;
    }

    setFileName(file.name);
    setFileSize(`${(file.size / 1024).toFixed(1)} KB`);

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) {
        onChange(result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange('');
    setFileName(null);
    setFileSize(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSelectSample = (sampleUrl: string, sampleName: string) => {
    onChange(sampleUrl);
    setFileName(sampleName);
    setFileSize('Sample Preset');
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
          {label}
        </label>
        {value && (
          <span className="text-[11px] font-mono text-emerald-600 font-semibold flex items-center gap-1">
            <Check className="w-3.5 h-3.5" />
            Photo preview ready
          </span>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleInputChange}
        className="hidden"
      />

      {value ? (
        <div className="relative bg-slate-50 border-2 border-emerald-400/80 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-4 transition-all">
          {/* Thumbnail preview */}
          <div className="w-28 h-24 rounded-xl overflow-hidden bg-slate-200 border border-slate-300 relative shrink-0 shadow-xs">
            <img
              src={value}
              alt="Uploaded Preview"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details & Actions */}
          <div className="flex-1 min-w-0 space-y-1 text-center sm:text-left">
            <div className="text-xs font-bold text-slate-900 truncate">
              {fileName || 'Uploaded Reference Photo'}
            </div>
            <div className="text-[11px] text-slate-500 font-mono">
              {fileSize || 'Local file preview'} · Visible in listing
            </div>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-1 rounded-md text-[11px] font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Change Photo
              </button>
              <button
                type="button"
                onClick={handleRemove}
                className="px-3 py-1 rounded-md text-[11px] font-semibold bg-rose-50 text-rose-700 hover:bg-rose-100 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3 h-3" />
                <span>Remove</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          onClick={() => fileInputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-all ${
            isDragging
              ? 'border-blue-500 bg-blue-50/60 scale-[0.99]'
              : 'border-slate-300 hover:border-blue-400 bg-slate-50/60 hover:bg-slate-50'
          }`}
        >
          <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-2">
            <Upload className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold text-slate-800 block">
            Click to upload or drag &amp; drop a photo
          </span>
          <span className="text-[11px] text-slate-500 block mt-0.5">
            PNG, JPG, or WebP · Local preview will be displayed instantly
          </span>
        </div>
      )}

      {/* Privacy reminder & document hint */}
      <div className="space-y-1 pt-1">
        <p className="text-[11px] text-amber-800 bg-amber-50/80 rounded-lg p-2.5 border border-amber-200/80 leading-normal flex items-start gap-1.5">
          <span className="font-bold shrink-0">Privacy Note:</span>
          <span>Do not upload images containing unnecessary sensitive information.</span>
        </p>
        <p className="text-[11px] text-slate-500 italic px-1">
          💡 If the image contains an ID or official document: Consider hiding sensitive numbers before sharing.
        </p>
      </div>

      {/* Quick Sample Selector for Demo Ease */}
      <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs">
        <span className="text-[11px] font-medium text-slate-400">Or use sample photo:</span>
        {SAMPLE_IMAGES.map((sample) => (
          <button
            key={sample.name}
            type="button"
            onClick={() => handleSelectSample(sample.url, sample.name)}
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
              value === sample.url
                ? 'bg-blue-600 text-white font-bold'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {sample.name.split(' ')[0]}
          </button>
        ))}
      </div>
    </div>
  );
};
