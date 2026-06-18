import React, { useState } from 'react';
import { Code, Copy, Check } from 'lucide-react';
import Editor from '@monaco-editor/react';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atomOneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';

interface CodeEditorProps {
  code: string;
  language: string;
  editable?: boolean;
  onChange?: (code: string) => void;
  maxHeight?: string;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ 
  code, 
  language, 
  editable = false, 
  onChange, 
  maxHeight = '300px' 
}) => {
  const [copied, setCopied] = useState(false);
  const [localCode, setLocalCode] = useState(code);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(localCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleChange = (value: string | undefined) => {
    if (value !== undefined) {
      setLocalCode(value);
      if (onChange) {
        onChange(value);
      }
    }
  };

  const getMonacoLanguage = (lang: string): string => {
    const langMap: Record<string, string> = {
      javascript: 'javascript',
      typescript: 'typescript',
      python: 'python',
      java: 'java',
      c: 'c',
      cpp: 'cpp',
      csharp: 'csharp',
      php: 'php',
      ruby: 'ruby',
      go: 'go',
      rust: 'rust',
      swift: 'swift',
      kotlin: 'kotlin',
      dart: 'dart',
      html: 'html',
      css: 'css',
      json: 'json',
    };
    return langMap[lang] || 'plaintext';
  };

  return (
    <div className="border border-slate-200 rounded-lg overflow-hidden bg-slate-900">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <Code className="h-4 w-4 text-slate-400" />
          <span className="text-sm font-medium text-slate-300">{language}</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 px-2 py-1 text-xs text-slate-400 hover:text-white hover:bg-slate-700 rounded transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3" />
              Copiado!
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              Copiar
            </>
          )}
        </button>
      </div>
      
      {editable ? (
        <div style={{ maxHeight, overflow: 'hidden' }}>
          <Editor
            height={maxHeight}
            language={getMonacoLanguage(language)}
            value={localCode}
            onChange={handleChange}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              lineNumbers: 'on',
              roundedSelection: true,
              scrollBeyondLastLine: false,
              automaticLayout: true,
              theme: 'vs-dark',
              wordWrap: 'on',
              tabSize: 2,
              insertSpaces: true,
              suggestOnTriggerCharacters: true,
              quickSuggestions: true,
            }}
            loading={<div className="p-4 text-slate-400">Carregando editor...</div>}
          />
        </div>
      ) : (
        <div style={{ maxHeight, overflow: 'auto' }}>
          <SyntaxHighlighter
            language={language}
            style={atomOneDark}
            customStyle={{
              margin: 0,
              padding: '1rem',
              backgroundColor: '#0f172a',
              fontSize: '14px',
              fontFamily: 'Fira Code, Consolas, Monaco, monospace',
              lineHeight: '1.5',
            }}
            showLineNumbers
            lineNumberStyle={{
              color: '#64748b',
              marginRight: '1rem',
              fontSize: '12px',
            }}
          >
            {localCode}
          </SyntaxHighlighter>
        </div>
      )}
    </div>
  );
};

export default CodeEditor;
