'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Upload, X } from 'lucide-react';
import { uploadImage } from '@/app/actions/storage';
import Image from 'next/image';

interface ImageUploadProps {
  onImagesChange: (urls: string[]) => void;
  maxFiles?: number;
  initialImages?: string[];
}

export function ImageUpload({ onImagesChange, maxFiles = 3, initialImages = [] }: ImageUploadProps) {
  const [images, setImages] = useState<string[]>(initialImages);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;
    if (images.length >= maxFiles) return;

    setUploading(true);
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await uploadImage(formData);
      if (res.success && res.url) {
        const newImages = [...images, res.url];
        setImages(newImages);
        onImagesChange(newImages);
      } else {
        alert('Upload Error: ' + res.message);
      }
    } catch (error) {
      console.error(error);
      alert('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    setImages(newImages);
    onImagesChange(newImages);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        {images.map((url, i) => (
          <div key={i} className="relative aspect-square rounded-lg overflow-hidden border border-white/10">
            <Image src={url} alt={`Upload ${i}`} fill className="object-cover" />
            <button
              type="button"
              onClick={() => removeImage(i)}
              className="absolute top-1 right-1 bg-black/50 rounded-full p-1 hover:bg-red-500/80 transition"
            >
              <X className="w-4 h-4 text-white" />
            </button>
            {i === 0 && (
              <div className="absolute bottom-0 w-full bg-primary/80 text-center text-[10px] text-white py-0.5">
                รูปหลัก
              </div>
            )}
          </div>
        ))}

        {images.length < maxFiles && (
          <label className="relative aspect-square flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-white/20 hover:border-primary/50 hover:bg-white/5 transition cursor-pointer">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
              disabled={uploading}
            />
            <Upload className="w-8 h-8 text-white/50 mb-2" />
            <span className="text-xs text-white/50">
              {uploading ? 'Uploading...' : 'เพิ่มรูปภาพ'}
            </span>
          </label>
        )}
      </div>
    </div>
  );
}
