
import React, { useState, useEffect } from 'react';
import { AcademyLesson } from '../types';

const INITIAL_LESSONS: AcademyLesson[] = [
  {
    id: '1',
    title: 'Prompt Design Fundamentals',
    description: 'Master the art of structuring instructions to get reliable results from LLMs.',
    content: '## Introduction to Prompt Engineering\n\nPrompt engineering is the process of structuring text that can be interpreted and understood by a generative AI model.\n\n### Key Concepts:\n1. **Zero-shot Prompting**: Providing a task without examples.\n2. **Few-shot Prompting**: Providing a few examples to guide the model.\n3. **Chain of Thought**: Encouraging the model to explain its reasoning.\n\nIn this lesson, we will explore how a single word can change the output accuracy by up to 40%.',
    difficulty: 'Beginner',
    category: 'Text',
    icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z'
  },
  {
    id: '2',
    title: 'Multimodal Architectures',
    description: 'Learn how to connect visual, auditory, and textual inputs for complex workflows.',
    content: '## Bridging the Modality Gap\n\nMultimodal AI models can process multiple types of data simultaneously.\n\n### Workflow Strategies:\n* **Late Fusion**: Processing inputs separately and combining at the end.\n* **Early Fusion**: Combining raw features before deep processing.\n\nVision-Language Models (VLMs) are the backbone of modern AI assistants.',
    difficulty: 'Intermediate',
    category: 'Systems',
    icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z'
  }
];

const Academy: React.FC = () => {
  const [lessons, setLessons] = useState<AcademyLesson[]>([]);
  const [activeLesson, setActiveLesson] = useState<AcademyLesson | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<AcademyLesson>>({
    difficulty: 'Beginner',
    category: 'General',
    icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5s3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'
  });

  // CONNECT BBD: Sync with LocalStorage
  useEffect(() => {
    const stored = localStorage.getItem('academy_lessons');
    if (stored) {
      try {
        setLessons(JSON.parse(stored));
      } catch (e) {
        console.error("BBD Connection Failure:", e);
        setLessons(INITIAL_LESSONS);
      }
    } else {
      setLessons(INITIAL_LESSONS);
      localStorage.setItem('academy_lessons', JSON.stringify(INITIAL_LESSONS));
    }
  }, []);

  const persistToBBD = (newLessons: AcademyLesson[]) => {
    setLessons(newLessons);
    localStorage.setItem('academy_lessons', JSON.stringify(newLessons));
  };

  // CRUD: CREATE & UPDATE
  const handleSaveLesson = () => {
    if (!formData.title || !formData.description || !formData.content) {
      alert('Security Protocol: Validation failed. Required metadata missing.');
      return;
    }

    const lessonData: AcademyLesson = {
      id: formData.id || crypto.randomUUID(),
      title: formData.title!,
      description: formData.description!,
      content: formData.content!,
      difficulty: formData.difficulty as any || 'Beginner',
      category: formData.category || 'General',
      icon: formData.icon || 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5s3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'
    };

    if (formData.id) {
      persistToBBD(lessons.map(l => l.id === formData.id ? lessonData : l));
    } else {
      persistToBBD([...lessons, lessonData]);
    }
    setIsEditing(false);
    setFormData({ difficulty: 'Beginner', category: 'General' });
  };

  // CRUD: DELETE
  const handleDeleteLesson = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Warning: This will permanently remove the formation from the BBD. Proceed?')) {
      persistToBBD(lessons.filter(l => l.id !== id));
    }
  };

  // CRUD: READ/EDIT STATE
  const handleEdit = (lesson: AcademyLesson, e: React.MouseEvent) => {
    e.stopPropagation();
    setFormData(lesson);
    setIsEditing(true);
  };

  if (activeLesson) {
    return (
      <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-500 pb-20">
        <button 
          onClick={() => setActiveLesson(null)}
          className="mb-8 flex items-center gap-2 text-neutral-500 hover:text-white transition-colors font-bold uppercase text-xs tracking-widest"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
          Return to Formation BBD
        </button>

        <div className="glass rounded-[3rem] p-8 md:p-12 border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <svg className="w-48 h-48" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d={activeLesson.icon} />
            </svg>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-tighter">
                {activeLesson.category}
              </span>
              <span className="text-neutral-600 text-[10px] font-bold tracking-widest uppercase">• {activeLesson.difficulty} • FORMATION ID: {activeLesson.id.slice(0,8)}</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black mb-8 italic tracking-tighter text-white">
              {activeLesson.title}
            </h2>

            <div className="prose prose-invert max-w-none space-y-6 text-neutral-300 leading-relaxed font-medium">
              {activeLesson.content.split('\n').map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>

            <div className="mt-12 pt-12 border-t border-white/5 flex justify-between items-center">
              <div className="flex -space-x-2">
                {[1,2,3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-neutral-900 bg-neutral-800 flex items-center justify-center text-[10px] font-bold text-neutral-400">
                    S{i}
                  </div>
                ))}
              </div>
              <button 
                onClick={() => setActiveLesson(null)}
                className="accent-gradient px-8 py-4 rounded-2xl font-black text-white shadow-xl hover:scale-105 active:scale-95 transition-all text-xs tracking-widest uppercase"
              >
                Sync Mastery Status
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 pb-20 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-4xl font-black bg-gradient-to-r from-white to-neutral-500 bg-clip-text text-transparent italic tracking-tighter uppercase">Formation BBD</h2>
            <div className="h-px w-12 bg-indigo-500/50"></div>
          </div>
          <p className="text-neutral-500 font-bold text-sm uppercase tracking-widest">MS I.A Academy Knowledge Hub</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsAdmin(!isAdmin)}
            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${
              isAdmin ? 'bg-red-500/10 border-red-500/20 text-red-500' : 'bg-white/5 border-white/10 text-neutral-500 hover:text-white'
            }`}
          >
            {isAdmin ? 'TERMINATE ADMIN SESSION' : 'ACCESS BBD MANAGER'}
          </button>
          {isAdmin && (
            <button 
              onClick={() => { setFormData({ difficulty: 'Beginner', category: 'General' }); setIsEditing(true); }}
              className="accent-gradient px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-white shadow-lg"
            >
              CREATE NEW FORMATION
            </button>
          )}
        </div>
      </div>

      {isEditing ? (
        <div className="glass rounded-[2.5rem] p-8 md:p-12 border border-white/10 animate-in zoom-in-95 duration-300 shadow-2xl">
          <h3 className="text-2xl font-black italic mb-8 uppercase tracking-tighter text-white">
            {formData.id ? 'Refine Formation Schema' : 'Architect New BBD Entry'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-neutral-500 tracking-widest">Title</label>
              <input 
                type="text" 
                value={formData.title || ''} 
                onChange={e => setFormData({...formData, title: e.target.value})}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 transition-all font-medium text-white"
                placeholder="Database Key Name"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-neutral-500 tracking-widest">Category Cluster</label>
              <input 
                type="text" 
                value={formData.category || ''} 
                onChange={e => setFormData({...formData, category: e.target.value})}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 transition-all font-medium text-white"
                placeholder="Logic Category"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-neutral-500 tracking-widest">Difficulty Index</label>
              <select 
                value={formData.difficulty} 
                onChange={e => setFormData({...formData, difficulty: e.target.value as any})}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 transition-all font-medium appearance-none text-white"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-neutral-500 tracking-widest">Payload Summary</label>
              <input 
                type="text" 
                value={formData.description || ''} 
                onChange={e => setFormData({...formData, description: e.target.value})}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 transition-all font-medium text-white"
                placeholder="Brief meta-description"
              />
            </div>
          </div>
          <div className="space-y-2 mb-8">
            <label className="text-[10px] font-black uppercase text-neutral-500 tracking-widest">Knowledge Payload (Markdown)</label>
            <textarea 
              rows={8}
              value={formData.content || ''} 
              onChange={e => setFormData({...formData, content: e.target.value})}
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 transition-all font-medium resize-none text-white"
              placeholder="Inject core training data..."
            />
          </div>
          <div className="flex justify-end gap-3">
            <button onClick={() => setIsEditing(false)} className="px-6 py-3 rounded-xl text-[10px] font-black uppercase text-neutral-500 hover:text-white transition-all">Cancel Transaction</button>
            <button onClick={handleSaveLesson} className="accent-gradient px-8 py-3 rounded-xl text-[10px] font-black uppercase text-white shadow-xl">Commit to BBD</button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {lessons.map(lesson => (
            <div 
              key={lesson.id} 
              className="glass p-8 rounded-[2.5rem] hover:bg-white/5 transition-all group border border-white/5 relative overflow-hidden shadow-xl"
            >
              <div className="flex items-start justify-between mb-8">
                <div className="w-16 h-16 rounded-[1.5rem] bg-neutral-900 border border-white/5 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform shadow-inner">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={lesson.icon} />
                  </svg>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className={`px-4 py-1.5 rounded-full text-[9px] font-black tracking-widest uppercase border ${
                    lesson.difficulty === 'Beginner' ? 'border-teal-500/50 text-teal-400 bg-teal-500/10' :
                    lesson.difficulty === 'Intermediate' ? 'border-yellow-500/50 text-yellow-400 bg-yellow-500/10' :
                    'border-red-500/50 text-red-400 bg-red-500/10'
                  }`}>
                    {lesson.difficulty}
                  </span>
                  {isAdmin && (
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={(e) => handleEdit(lesson, e)} className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg hover:bg-indigo-500 hover:text-white transition-all shadow-lg">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                      </button>
                      <button onClick={(e) => handleDeleteLesson(lesson.id, e)} className="p-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition-all shadow-lg">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <h3 className="text-2xl font-black mb-3 italic tracking-tight text-white">{lesson.title}</h3>
              <p className="text-neutral-500 mb-8 line-clamp-2 text-sm leading-relaxed font-medium">{lesson.description}</p>
              <div className="flex items-center justify-between pt-6 border-t border-white/5">
                <span className="text-[10px] font-black text-neutral-600 uppercase tracking-[0.2em] italic">CLUSTER: {lesson.category}</span>
                <button 
                  onClick={() => setActiveLesson(lesson)}
                  className="text-white bg-indigo-600/10 hover:bg-indigo-600 px-6 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all border border-indigo-500/20 shadow-md"
                >
                  LOAD PAYLOAD →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Academy;
