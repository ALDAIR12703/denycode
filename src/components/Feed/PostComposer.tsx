import React, { useRef, useState, useMemo } from 'react';
import type { User } from '@/types';
import { 
  Image as ImageIcon, 
  Video as VideoIcon, 
  FileUp, 
  X, 
  Code, 
  Trophy, 
  Lightbulb, 
  HelpCircle,
  Type,
  FileText,
  CheckCircle,
  ChevronDown,
  Plus,
  Users
} from 'lucide-react';
import CodeEditor from './CodeEditor';

type PostType = 'standard' | 'achievement' | 'code' | 'solution' | 'question' | 'team';

type Template = {
  id: PostType;
  name: string;
  icon: React.ReactNode;
  color: string;
  placeholder: string;
};

interface Props {
  user: User;
  onPublish: (
    content: string,
    video_url?: string,
    files?: File[],
    type?: PostType,
    extra?: { codeSnippet?: string; codeLanguage?: string; collaborationMode?: boolean }
  ) => void;
  loading?: boolean;
}

const PostComposer: React.FC<Props> = ({ user, onPublish, loading }) => {
  const [content, setContent] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [selectedType, setSelectedType] = useState<PostType>('standard');
  const [showTemplates, setShowTemplates] = useState(false);
  const [codeLanguage, setCodeLanguage] = useState('javascript');
  const [codeSnippet, setCodeSnippet] = useState('');
  const [achievementTitle, setAchievementTitle] = useState('');

  const templates: Template[] = [
    {
      id: 'standard',
      name: 'Publicação',
      icon: <Type className="h-4 w-4" />,
      color: 'bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-50',
      placeholder: 'Compartilhe suas ideias...'
    },
    {
      id: 'achievement',
      name: 'Conquista',
      icon: <Trophy className="h-4 w-4" />,
      color: 'bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-50',
      placeholder: 'Compartilhe uma conquista...'
    },
    {
      id: 'code',
      name: 'Código',
      icon: <Code className="h-4 w-4" />,
      color: 'bg-purple-100 text-purple-700 border-purple-200 hover:bg-purple-50',
      placeholder: 'Compartilhe um trecho de código...'
    },
    {
      id: 'solution',
      name: 'Solução',
      icon: <CheckCircle className="h-4 w-4" />,
      color: 'bg-green-100 text-green-700 border-green-200 hover:bg-green-50',
      placeholder: 'Compartilhe uma solução...'
    },
    {
      id: 'question',
      name: 'Dúvida',
      icon: <HelpCircle className="h-4 w-4" />,
      color: 'bg-rose-100 text-rose-700 border-rose-200 hover:bg-rose-50',
      placeholder: 'Faça uma pergunta...'
    },
    {
      id: 'team',
      name: 'Equipe',
      icon: <Users className="h-4 w-4" />,
      color: 'bg-cyan-100 text-cyan-700 border-cyan-200 hover:bg-cyan-50',
      placeholder: 'Publique uma tarefa para desenvolvimento em equipa...'
    },
  ];

  const selectedTemplate = useMemo(
    () => templates.find(t => t.id === selectedType) || templates[0],
    [selectedType]
  );

  const canPublish = () => {
    if (selectedType === 'code') {
      return codeSnippet.trim().length > 0 || content.trim().length > 0;
    }
    if (selectedType === 'team') {
      return content.trim().length > 0 || codeSnippet.trim().length > 0;
    }
    if (selectedType === 'achievement') {
      return achievementTitle.trim().length > 0 && content.trim().length > 0;
    }
    return content.trim().length > 0 || videoUrl.trim().length > 0 || files.length > 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canPublish() || loading) return;
    
    let finalContent = content;
    if (selectedType === 'achievement') {
      finalContent = `🏆 **${achievementTitle}**\n\n${content}`;
    } else if (selectedType === 'team') {
      finalContent = content || 'Nova tarefa de desenvolvimento em equipa';
    }

    onPublish(finalContent.trim(), videoUrl.trim() || undefined, files, selectedType, {
      codeSnippet: codeSnippet.trim() || undefined,
      codeLanguage: codeSnippet.trim() ? codeLanguage : undefined,
      collaborationMode: selectedType === 'team',
    });
    
    // Reset form
    setContent('');
    setVideoUrl('');
    setFiles([]);
    setCodeSnippet('');
    setAchievementTitle('');
    setSelectedType('standard');
  };

  // Refs para inputs de arquivo
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const codeLanguages = [
    'javascript', 'typescript', 'python', 'java', 'c', 'cpp', 'csharp', 
    'php', 'ruby', 'go', 'rust', 'swift', 'kotlin', 'dart', 'html', 'css', 'json'
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = Array.from(e.target.files || []);
    setFiles(prev => [...prev, ...newFiles]);
  };

  const handleUploadClick = (acceptType: string) => {
    if (fileInputRef.current) {
      fileInputRef.current.setAttribute('accept', acceptType);
      fileInputRef.current.click();
    }
  };

  // Função auxiliar para obter o gradiente do botão com base no tipo de post
  const getButtonGradient = (type: PostType): string => {
    switch (type) {
      case 'achievement':
        return 'from-amber-500 to-orange-500';
      case 'code':
        return 'from-purple-500 to-indigo-600';
      case 'team':
        return 'from-cyan-500 to-blue-600';
      case 'solution':
        return 'from-green-500 to-emerald-600';
      case 'question':
        return 'from-blue-500 to-cyan-600';
      default:
        return 'from-emerald-500 to-teal-600';
    }
  };

  const renderContentByType = () => {
    switch (selectedType) {
      case 'code':
        return (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <select
                value={codeLanguage}
                onChange={(e) => setCodeLanguage(e.target.value)}
                className="text-sm rounded border border-gray-200 px-2 py-1 bg-white"
              >
                {codeLanguages.map(lang => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>
            <CodeEditor
              code={codeSnippet}
              language={codeLanguage}
              editable={true}
              onChange={setCodeSnippet}
              maxHeight="200px"
            />
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Adicione uma descrição (opcional)"
              className="w-full min-h-[80px] rounded-md border border-slate-200 p-3 outline-none focus:ring-2 focus:ring-emerald-400"
            />
          </div>
        );
      
      case 'achievement':
        return (
          <div className="space-y-3">
            <input
              type="text"
              value={achievementTitle}
              onChange={(e) => setAchievementTitle(e.target.value)}
              placeholder="Título da conquista"
              className="w-full rounded-md border border-amber-200 p-3 outline-none focus:ring-2 focus:ring-amber-400 bg-amber-50"
            />
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Conte-nos sobre essa conquista..."
              className="w-full min-h-[100px] rounded-md border border-amber-200 p-3 outline-none focus:ring-2 focus:ring-amber-400 bg-amber-50"
            />
          </div>
        );
      
      case 'solution':
        return (
          <div className="space-y-3">
            <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
              <h4 className="font-medium text-green-800 mb-2">Compartilhando uma solução</h4>
              <p className="text-sm text-green-700">
                Descreva o problema e como você o resolveu. Inclua detalhes que possam ajudar outras pessoas.
              </p>
            </div>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Descreva o problema e sua solução..."
              className="w-full min-h-[120px] rounded-md border border-green-200 p-3 outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>
        );

      case 'team':
        return (
          <div className="space-y-3">
            <div className="rounded border-l-4 border-cyan-500 bg-cyan-50 p-4">
              <h4 className="mb-2 font-medium text-cyan-800">Post para desenvolvimento em equipe</h4>
              <p className="text-sm text-cyan-700">
                Descreva a tarefa, divida os passos e publique um trecho inicial de codigo para comentarios e contribuicoes.
              </p>
            </div>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Descreva o objetivo da equipe, o desafio e o que cada pessoa pode contribuir..."
              className="w-full min-h-[120px] rounded-md border border-cyan-200 p-3 outline-none focus:ring-2 focus:ring-cyan-400"
            />
            <CodeEditor
              code={codeSnippet}
              language={codeLanguage}
              editable={true}
              onChange={setCodeSnippet}
              maxHeight="220px"
            />
          </div>
        );
      
      case 'question':
        return (
          <div className="space-y-3">
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
              <h4 className="font-medium text-blue-800 mb-2">Fazendo uma pergunta</h4>
              <p className="text-sm text-blue-700">
                Seja específico e inclua detalhes que ajudem as pessoas a entenderem sua dúvida.
              </p>
            </div>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Qual é a sua dúvida? Descreva com detalhes..."
              className="w-full min-h-[120px] rounded-md border border-blue-200 p-3 outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
        );
      
      default:
        return (
          <>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={selectedTemplate.placeholder}
              className="w-full min-h-[100px] rounded-md border border-slate-200 p-3 outline-none focus:ring-2 focus:ring-emerald-400"
            />
            {/* Opções de mídia */}
        <div className="flex items-center gap-2 p-2 bg-slate-50 rounded-md border border-slate-200">
          <button
            type="button"
            onClick={() => handleUploadClick('image/*')}
            className="flex flex-col items-center gap-1 p-2 rounded-md hover:bg-white border border-transparent hover:border-slate-200 transition-colors"
            title="Enviar Foto"
          >
            <ImageIcon className="h-4 w-4 text-blue-500" />
            <span className="text-xs text-slate-600">Foto</span>
          </button>
          <button
            type="button"
            onClick={() => handleUploadClick('video/*')}
            className="flex flex-col items-center gap-1 p-2 rounded-md hover:bg-white border border-transparent hover:border-slate-200 transition-colors"
            title="Enviar Vídeo"
          >
            <VideoIcon className="h-4 w-4 text-red-500" />
            <span className="text-xs text-slate-600">Vídeo</span>
          </button>
          <button
            type="button"
            onClick={() => handleUploadClick('.pdf,.doc,.docx,.txt')}
            className="flex flex-col items-center gap-1 p-2 rounded-md hover:bg-white border border-transparent hover:border-slate-200 transition-colors"
            title="Enviar Documento"
          >
            <FileUp className="h-4 w-4 text-green-500" />
            <span className="text-xs text-slate-600">Documento</span>
          </button>
          <button
            type="button"
            onClick={() => handleUploadClick('.js,.ts,.py,.java,.cpp,.c,.html,.css,.json')}
            className="flex flex-col items-center gap-1 p-2 rounded-md hover:bg-white border border-transparent hover:border-slate-200 transition-colors"
            title="Enviar Código"
          >
            <Code className="h-4 w-4 text-purple-500" />
            <span className="text-xs text-slate-600">Código</span>
          </button>
          <button
            type="button"
            onClick={() => handleUploadClick('.epub,.pdf,.mobi')}
            className="flex flex-col items-center gap-1 p-2 rounded-md hover:bg-white border border-transparent hover:border-slate-200 transition-colors"
            title="Enviar Livro"
          >
            <FileText className="h-4 w-4 text-amber-500" />
            <span className="text-xs text-slate-600">Livro</span>
          </button>
        </div>
          </>
        );
    }
  };

  return (
    <div className="rounded-xl border border-white/10 bg-white/80 backdrop-blur shadow-sm p-4">
      <div className="flex items-center gap-3 mb-3">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 text-white grid place-items-center font-semibold">
          {user.name?.[0]?.toUpperCase() || 'U'}
        </div>
        
        {/* Seletor de template */}
        <div className="relative flex-1">
          <button
            type="button"
            onClick={() => setShowTemplates(!showTemplates)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg ${selectedTemplate.color.split(' ')[0]} ${selectedTemplate.color.split(' ')[1]} border ${selectedTemplate.color.split(' ')[2]} text-sm font-medium`}
          >
            {selectedTemplate.icon}
            {selectedTemplate.name}
            <ChevronDown className="h-4 w-4 ml-1" />
          </button>
          
          {showTemplates && (
            <div className="absolute z-10 mt-1 w-56 rounded-lg bg-white shadow-lg border border-gray-200 py-1">
              {templates.map((template) => (
                <button
                  key={template.id}
                  type="button"
                  onClick={() => {
                    setSelectedType(template.id as PostType);
                    setShowTemplates(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm flex items-center gap-2 hover:bg-gray-50 ${selectedType === template.id ? 'bg-gray-50' : ''}`}
                >
                  <span className={template.color.split(' ')[1]}>
                    {template.icon}
                  </span>
                  {template.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-3">
        {renderContentByType()}
        
        {/* Preview de arquivos */}
        {files.length > 0 && (
          <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">{files.length} arquivo(s) selecionado(s)</span>
              <button
                type="button"
                onClick={() => setFiles([])}
                className="text-xs text-red-500 hover:text-red-700"
              >
                Remover todos
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {files.map((file, index) => (
                <div key={index} className="relative group">
                  {file.type.startsWith('image/') ? (
                    <img
                      src={URL.createObjectURL(file)}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-24 object-cover rounded"
                    />
                  ) : file.type.startsWith('video/') ? (
                    <video
                      src={URL.createObjectURL(file)}
                      className="w-full h-24 object-cover rounded"
                      muted
                    />
                  ) : (
                    <div className="w-full h-24 bg-gray-200 rounded flex items-center justify-center">
                      <FileText className="h-8 w-8 text-gray-400" />
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => setFiles(prev => prev.filter((_, i) => i !== index))}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Botão de envio */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={!canPublish() || loading}
            className={`px-4 py-2 rounded-md text-white font-medium text-sm ${
              !canPublish() || loading
                ? 'bg-gray-300 cursor-not-allowed'
                : `bg-gradient-to-r ${getButtonGradient(selectedType)} hover:opacity-90`
            }`}
          >
            {loading
              ? 'Publicando...'
              : selectedType === 'question'
              ? 'Publicar pergunta'
              : selectedType === 'solution'
              ? 'Publicar solucao'
              : selectedType === 'team'
              ? 'Publicar tarefa em equipe'
              : 'Publicar'}
          </button>
        </div>
      </form>
      
      {/* Input oculto para upload de arquivos */}
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileUpload}
        className="hidden"
        accept="*"
        multiple
      />
    </div>
  );
};

export default PostComposer;
