import React, { useState } from 'react';
import { Modal } from './Modal';
import { Button } from './Button';
import { CONTENT_TYPES } from '../types';
import type { ContentType } from '../types';

interface CreateContentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { title: string; content: string; link: string; type: ContentType; tags: string[] }) => void;
}

export const CreateContentModal: React.FC<CreateContentModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [link, setLink] = useState('');
  const [type, setType] = useState<ContentType>(CONTENT_TYPES.Document);
  const [tags, setTags] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tagArray = tags.split(',').map(t => t.trim()).filter(t => t.length > 0);
    onSubmit({ title, content, link, type, tags: tagArray });
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setTitle('');
    setContent('');
    setLink('');
    setType(CONTENT_TYPES.Document);
    setTags('');
  };

  const inputClasses = "w-full rounded-xl border border-gray-200 px-4 py-2.5 text-gray-900 bg-white text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100 placeholder-gray-400 transition-all duration-200";
  const labelClasses = "block text-sm font-medium text-gray-700 mb-1.5 ml-0.5";

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Content">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className={labelClasses}>Title</label>
          <input 
            type="text" 
            required
            className={inputClasses}
            placeholder="Enter a title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div>
            <label className={labelClasses}>Type</label>
            <div className="grid grid-cols-2 gap-3">
                {(Object.values(CONTENT_TYPES) as ContentType[]).map((t) => (
                     <button
                        key={t}
                        type="button"
                        onClick={() => setType(t)}
                        className={`px-4 py-2.5 text-sm font-medium rounded-xl border transition-all capitalize duration-200 ${
                            type === t 
                            ? 'bg-primary-50 border-primary-500 text-primary-700 shadow-sm' 
                            : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300'
                        }`}
                     >
                        {t}
                     </button>
                ))}
            </div>
        </div>

        <div>
          <label className={labelClasses}>Link (Optional)</label>
          <input 
            type="url" 
            className={inputClasses}
            placeholder="https://..."
            value={link}
            onChange={(e) => setLink(e.target.value)}
          />
        </div>

        <div>
          <label className={labelClasses}>Content</label>
          <textarea 
            rows={4}
            className={inputClasses}
            placeholder="Write your thoughts here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <div>
          <label className={labelClasses}>Tags</label>
          <input 
            type="text" 
            className={inputClasses}
            placeholder="#productivity, #ideas"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />
        </div>

        <div className="flex justify-end pt-3">
          <Button variant='secondary' type="submit">Add Content</Button>
        </div>
      </form>
    </Modal>
  );
};