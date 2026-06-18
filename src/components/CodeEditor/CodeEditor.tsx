import React from 'react';
import MonacoCodeEditor from './MonacoCodeEditor';

interface CodeEditorProps {
  initialCode: string;
  language: string;
  onCodeChange?: (code: string) => void;
  readOnly?: boolean;
  height?: string;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ 
  initialCode, 
  language, 
  onCodeChange,
  readOnly = false,
  height
}) => {
  return (
    <MonacoCodeEditor
      initialCode={initialCode}
      language={language}
      onCodeChange={onCodeChange}
      readOnly={readOnly}
      height={height}
    />
  );
};

export default CodeEditor;
