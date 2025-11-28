import React, { useState, useEffect } from 'react';
import { FileText, Twitter, Youtube, Link as LinkIcon, Share2, Trash2, Play } from 'lucide-react';
import { CONTENT_TYPES } from "../types";
import type { Note } from "../types";

interface CardProps {
  note: Note;
  onDelete: (id: string) => void;
}

export const Card: React.FC<CardProps> = ({ note, onDelete }) => {
  const [showVideo, setShowVideo] = useState(false);

  // Inject Twitter widget script if needed
  useEffect(() => {
    if (note.type === CONTENT_TYPES.Twitter && note.link) {
      const scriptId = 'twitter-wjs';
      const existingScript = document.getElementById(scriptId);

      // Helper to trigger widget load
      const loadWidgets = () => {
        if ((window as any).twttr && (window as any).twttr.widgets) {
          (window as any).twttr.widgets.load();
        }
      };

      if (!existingScript) {
        const script = document.createElement('script');
        script.id = scriptId;
        script.src = "https://platform.twitter.com/widgets.js";
        script.async = true;
        script.onload = loadWidgets;
        document.body.appendChild(script);
      } else {
        // If script exists, trigger load immediately/on update
        loadWidgets();
      }
    }
  }, [note.type, note.link]);
  
  const getIcon = () => {
    const iconClass = "w-5 h-5";
    switch (note.type) {
      case CONTENT_TYPES.Document:
        return <FileText className={`${iconClass} text-orange-500`} />;
      case CONTENT_TYPES.Twitter:
        return <Twitter className={`${iconClass} text-blue-400`} />;
      case CONTENT_TYPES.Youtube:
        return <Youtube className={`${iconClass} text-red-500`} />;
      case CONTENT_TYPES.Link:
        return <LinkIcon className={`${iconClass} text-indigo-500`} />;
      default:
        return <FileText className={`${iconClass} text-gray-400`} />;
    }
  };

  const getYouTubeId = (url: string) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const renderContent = () => {
    if (note.type === CONTENT_TYPES.Youtube && note.link) {
        const videoId = getYouTubeId(note.link);

        if (!videoId) {
            return (
                <div className="text-gray-600 text-sm mb-4 whitespace-pre-line warp-break-words leading-relaxed font-normal">
                    <a href={note.link} target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline hover:text-primary-700 transition-colors">
                        {note.link}
                    </a>
                </div>
            );
        }

        if (showVideo) {
            return (
                <div className="aspect-video w-full rounded-xl overflow-hidden bg-gray-900 mb-5 shadow-inner">
                    <iframe 
                        width="100%" 
                        height="100%" 
                        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`} 
                        title="YouTube video player" 
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                    ></iframe>
                </div>
            )
        }

        return (
            <div 
                className="aspect-video w-full rounded-xl overflow-hidden bg-gray-100 mb-5 relative cursor-pointer group shadow-sm hover:shadow-md transition-all duration-300"
                onClick={() => setShowVideo(true)}
            >
                <img 
                    src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`} 
                    alt="Video Thumbnail" 
                    className="w-full h-full object-cover opacity-95 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/20 backdrop-blur-sm text-white rounded-full p-4 shadow-xl group-hover:scale-110 transition-all duration-300 border border-white/30">
                        <Play className="w-6 h-6 fill-white ml-1" /> 
                    </div>
                </div>
            </div>
        )
    }

    if (note.type === CONTENT_TYPES.Twitter) {
        return (
            <div className="w-full mb-4">
                {note.link ? (
                    // Removed duplicate border and overflow-hidden to fix cutting off and double borders
                    <div className="w-full rounded-xl bg-white hover:bg-gray-50 transition-colors p-2 flex flex-col items-start">
                        <blockquote className="twitter-tweet m-0 w-full" data-dnt="true" data-theme="light">
                            <a href={note.link.replace('x.com', 'twitter.com')}></a>
                        </blockquote>
                    </div>
                ) : (
                    <div className="text-gray-600 text-sm whitespace-pre-line wrap-break-words leading-relaxed font-normal">
                        {note.content}
                    </div>
                )}
            </div>
        );
    }

    return (
      <div className="text-gray-600 text-sm mb-4 whitespace-pre-line wrap-break-words leading-relaxed font-normal">
        {note.content ? note.content : (
            note.link && (
                 <a href={note.link} target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline break-all block pt-1">
                    {note.link}
                 </a>
            )
        )}
      </div>
    );
  };

    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 flex flex-col h-full group hover:-translate-y-1">
        <div className="flex justify-between items-start mb-5">
          <div className="flex items-center gap-3">
          <div className="p-2 bg-gray-50 rounded-full group-hover:bg-gray-100 transition-colors">
              {getIcon()}
            </div>
          <h3 className="font-semibold text-gray-900 text-md line-clamp-1 tracking-tight" title={note.title}>
              {note.title}
            </h3>
          </div>
        <div className="flex items-center gap-1 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="hover:text-gray-600 transition-colors p-1.5 rounded-lg hover:bg-gray-100">
              <Share2 className="w-4 h-4" />
            </button>
            <button 
              onClick={() => onDelete(note.id)}
            className="hover:text-red-500 transition-colors p-1.5 rounded-lg hover:bg-red-50"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grow">
          {renderContent()}
        </div>

        <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2 flex-1 min-w-0">
            {note.tags.map((tag, index) => (
              <span key={index} className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-gray-50 text-gray-600 border border-gray-100 hover:bg-gray-100 transition-colors whitespace-normal break-all">
                #{tag}
              </span>
            ))}
          </div>
          <div className="text-xs text-gray-400 font-medium whitespace-nowrap shrink-0">
            {note.date}
          </div>
        </div>
      </div>
    );
};