import React, { useEffect, useState } from 'react';
import Editor from '@monaco-editor/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Play, RotateCcw, Code2 } from 'lucide-react';
import { executeCode } from '../../utils/codeExecutor';

interface MonacoCodeEditorProps {
  initialCode: string;
  language: string;
  onCodeChange?: (code: string) => void;
  readOnly?: boolean;
  height?: string;
}

const MonacoCodeEditor: React.FC<MonacoCodeEditorProps> = ({ 
  initialCode, 
  language, 
  onCodeChange,
  readOnly = false,
  height = '540px'
}) => {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    setCode(initialCode);
  }, [initialCode]);

  const handleCodeChange = (newCode: string | undefined) => {
    if (newCode !== undefined) {
      setCode(newCode);
      onCodeChange?.(newCode);
    }
  };

  const runCode = async () => {
    setIsRunning(true);
    setError('');
    setOutput('Executando...');

    try {
      const result = await executeCode(code, language);
      
      if (result.error) {
        setError(result.error);
        setOutput('');
      } else {
        setOutput(result.output);
        setError('');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
      setOutput('');
    } finally {
      setIsRunning(false);
    }
  };

  const resetCode = () => {
    setCode(initialCode);
    onCodeChange?.(initialCode);
    setOutput('');
    setError('');
  };

  const getMonacoLanguage = () => {
    switch (language) {
      case 'javascript':
        return 'javascript';
      case 'php':
        return 'php';
      case 'python':
        return 'python';
      case 'logic':
        return 'plaintext';
      default:
        return 'plaintext';
    }
  };

  const getLanguageDisplayName = () => {
    switch (language) {
      case 'javascript':
        return 'JavaScript';
      case 'php':
        return 'PHP';
      case 'python':
        return 'Python';
      case 'logic':
        return 'Pseudocódigo';
      default:
        return language;
    }
  };

  const editorOptions = {
    readOnly,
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
  };

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-7 xl:items-stretch">
      <Card className="flex flex-col overflow-hidden xl:col-span-4">
        <CardHeader className="pb-3 border-b">
          <div className="flex justify-between items-center">
            <CardTitle className="text-lg flex items-center gap-2">
              <Code2 className="w-5 h-5" />
              Editor {getLanguageDisplayName()}
            </CardTitle>
            <div className="flex gap-2">
              <Button
                onClick={resetCode}
                variant="outline"
                size="sm"
                disabled={readOnly}
              >
                <RotateCcw className="w-4 h-4 mr-1" />
                Reset
              </Button>
              <Button
                onClick={runCode}
                disabled={isRunning}
                size="sm"
                className="bg-green-600 hover:bg-green-700"
              >
                <Play className="w-4 h-4 mr-1" />
                {isRunning ? 'Executando...' : 'Executar'}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-1 p-0">
          <div className="h-[540px]">
            <Editor
              height={height}
              language={getMonacoLanguage()}
              value={code}
              onChange={handleCodeChange}
              options={editorOptions}
              loading={<div className="flex items-center justify-center h-full">Carregando editor...</div>}
            />
          </div>
        </CardContent>
      </Card>

      <Card className="flex flex-col overflow-hidden xl:col-span-3">
        <CardHeader className="pb-2 border-b">
          <CardTitle className="text-lg">Console</CardTitle>
        </CardHeader>
        <CardContent className="flex-1">
          <Tabs defaultValue="output" className="h-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="output">Saída</TabsTrigger>
              <TabsTrigger value="error">Erros</TabsTrigger>
            </TabsList>
            
            <TabsContent value="output" className="mt-2">
              <div className="h-[500px] overflow-y-auto rounded font-mono text-sm p-4 border bg-[#111827] text-emerald-300">
                {output || 'Clique em "Executar" para ver a saída do seu código...'}
              </div>
            </TabsContent>
            
            <TabsContent value="error" className="mt-2">
              <div className="h-[500px] overflow-y-auto rounded font-mono text-sm p-4 border bg-[#111827] text-rose-300">
                {error || 'Nenhum erro encontrado.'}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default MonacoCodeEditor;
