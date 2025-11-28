import { useEffect, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Card } from './components/Card';
import { Button } from './components/Button';
import { CreateContentModal } from './components/CreateContentModal';
import { Modal } from './components/Modal';
import { Share2, Plus, Copy, Menu } from 'lucide-react';
import { CONTENT_TYPES } from './types';
import type { ContentType, Note } from './types';

// Mock initial data based on the screenshot
const INITIAL_NOTES: Note[] = [
  {
    id: '1',
    title: 'Project Ideas',
    content: 'Future Projects\n• Build a personal knowledge base\n• Create a habit tracker\n• Design a minimalist todo app',
    type: CONTENT_TYPES.Document,
    tags: ['productivity', 'ideas'],
    date: '10/03/2024'
  },
  {
    id: '2',
    title: 'How to Build a Second Brain',
    content: '',
    link: 'https://www.youtube.com/watch?v=OpT0ZuL2U5w', 
    type: CONTENT_TYPES.Youtube,
    tags: ['productivity', 'learning'],
    date: '09/03/2024'
  },
  {
    id: '3',
    title: 'Productivity Tip',
    content: 'The best way to learn is to build in public. Share your progress, get feedback, and help others along the way.',
    type: CONTENT_TYPES.Twitter,
    tags: ['productivity', 'learning'],
    date: '08/03/2024'
  }
];

const STORAGE_KEY = 'mindVaultNotes';

const getSavedNotes = (): Note[] => {
  if (typeof window === 'undefined') {
    return INITIAL_NOTES;
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Note[]) : INITIAL_NOTES;
  } catch {
    return INITIAL_NOTES;
  }
};

function App() {
  const [notes, setNotes] = useState<Note[]>(getSavedNotes);
  const [activeFilter, setActiveFilter] = useState<ContentType | 'all'>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const filteredNotes = activeFilter === 'all' 
    ? notes 
    : notes.filter(note => note.type === activeFilter);

  const handleAddContent = (data: { title: string; content: string; link: string; type: ContentType; tags: string[] }) => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: data.title,
      content: data.content,
      link: data.link,
      type: data.type,
      tags: data.tags,
      date: new Date().toLocaleDateString('en-GB') // Format DD/MM/YYYY
    };
    setNotes([newNote, ...notes]);
  };

  const handleDelete = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  // Helper to render a human friendly label for the current filter
  const getFilterLabel = (f: ContentType | 'all') => {
    if (f === 'all') return 'All Notes';
    const s = String(f); // convert enum value to a string safely for string ops
    return `${s.charAt(0).toUpperCase() + s.slice(1)}s`;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans text-gray-900 transition-colors duration-300">
      <Sidebar 
        activeFilter={activeFilter} 
        onSelectFilter={setActiveFilter} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      <div className="flex-1 md:ml-72 p-4 md:p-12 min-h-screen transition-all duration-300 bg-gray-50 text-gray-900">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 -ml-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
              {getFilterLabel(activeFilter)}
            </h2>
          </div>
          <div className="flex gap-3 w-full md:w-auto justify-end">
            <Button 
              variant="secondary" 
              startIcon={<Share2 className="w-4 h-4" />}
              onClick={() => setIsShareModalOpen(true)}
            >
              Share Brain
            </Button>
            <Button 
              variant="secondary"
              startIcon={<Plus className="w-4 h-4" />}
              onClick={() => setIsAddModalOpen(true)}
            >
              Add Content
            </Button>
          </div>
        </header>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredNotes.map(note => (
            <Card key={note.id} note={note} onDelete={handleDelete} />
          ))}
        </div>
        
        {filteredNotes.length === 0 && (
            <div className="flex flex-col items-center justify-center h-[60vh] text-gray-400">
                <div className="bg-gray-100 p-4 rounded-full mb-4">
                   <Copy className="w-8 h-8 text-gray-300" />
                </div>
                <p className="text-lg font-medium text-gray-500">No notes found</p>
                <p className="text-sm text-gray-400 mt-1">Create a new note to get started</p>
            </div>
        )}
      </div>

      {/* Add Content Modal */}
      <CreateContentModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onSubmit={handleAddContent} 
      />

      {/* Share Modal */}
      <Modal 
        isOpen={isShareModalOpen} 
        onClose={() => setIsShareModalOpen(false)} 
        title="Share Your Second Brain"
      >
        <div className="space-y-6">
          <p className="text-gray-600 text-sm leading-relaxed">
            Share your entire collection of notes, documents, tweets, and videos with others. 
            They'll be able to import your content into their own Second Brain.
          </p>
          
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex items-center justify-between">
             <span className="text-sm text-gray-500 truncate mr-4 font-medium">https://secondbrain.app/share/user/123456</span>
             <button className="text-gray-600 hover:text-gray-900 font-medium text-sm flex items-center gap-1.5 hover:bg-gray-200 px-2 py-1 rounded-md transition-colors">
                <Copy className="w-4 h-4" /> Copy
             </button>
          </div>

          <Button className="w-full" onClick={() => setIsShareModalOpen(false)}>
            Share Brain
          </Button>
          
          <div className="text-center text-xs text-gray-400 font-medium uppercase tracking-wider">
            {filteredNotes.length} items will be shared
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default App;