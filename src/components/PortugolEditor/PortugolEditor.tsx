
import React, { useMemo, useRef, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Play, RotateCcw, Terminal, Code2, CheckCircle2, Sparkles } from 'lucide-react';

interface PortugolEditorProps {
  initialCode?: string;
  onComplete?: () => void;
  onClose?: () => void;
}

export const PortugolEditor: React.FC<PortugolEditorProps> = ({ 
  initialCode, 
  onComplete, 
  onClose 
}) => {
  const defaultCode = "INÍCIO\n  // Digite seu código em Portugol aqui\n  ESCREVA \"Olá, mundo!\"\nFIM";
  const starterTemplates = [
    {
      label: 'Base pronta',
      code: "INÍCIO\n  // Escreva seu algoritmo aqui\nFIM"
    },
    {
      label: 'SE / SENAO',
      code: "INÍCIO\n  valor <- 10\n  SE (valor >= 7) ENTÃO\n    ESCREVA \"Aprovado\"\n  SENÃO\n    ESCREVA \"Reprovado\"\n  FIM SE\nFIM"
    },
    {
      label: 'PARA',
      code: "INÍCIO\n  PARA i DE 1 ATÉ 5 FAÇA\n    ESCREVA i\n  FIM PARA\nFIM"
    },
    {
      label: 'ENQUANTO',
      code: "INÍCIO\n  contador <- 1\n  ENQUANTO (contador <= 3) FAÇA\n    ESCREVA contador\n    contador <- contador + 1\n  FIM ENQUANTO\nFIM"
    }
  ];
  const [code, setCode] = useState(initialCode || defaultCode);
  const [output, setOutput] = useState('');
  const [running, setRunning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);

  const lineNumbers = useMemo(() => {
    const totalLines = Math.max(code.split('\n').length, 12);
    return Array.from({ length: totalLines }, (_, index) => index + 1);
  }, [code]);

  // Simple interpreter for Portugol-like logic syntax
  const executeCode = () => {
    setRunning(true);
    setOutput('');
    let outputLines: string[] = [];

    try {
      const cleanedCode = code
        .replace(/\/\/.*$/gm, '') // Remove comments
        .replace(/INÍCIO/g, '')
        .replace(/FIM/g, '')
        .trim();

      const lines = cleanedCode.split('\n').map(l => l.trim()).filter(l => l);

      // Simulate some execution
      for (let line of lines) {
        line = line.trim();
        if (line.startsWith('ESCREVA')) {
          const text = line.replace(/ESCREVA\s*/, '').replace(/^"|"$/g, '');
          outputLines.push(text);
        }
      }

      if (outputLines.length === 0) {
        outputLines.push('Executado com sucesso! Nenhuma saída.');
      }

      setOutput(outputLines.join('\n'));
      setIsCompleted(true);
    } catch (err) {
      setOutput('Erro na execução!');
    } finally {
      setRunning(false);
    }
  };

  const syncGutterScroll = () => {
    if (editorRef.current && gutterRef.current) {
      gutterRef.current.scrollTop = editorRef.current.scrollTop;
    }
  };

  return (
    <Card className="w-full overflow-hidden rounded-none border-slate-800 bg-slate-950 text-slate-100 shadow-2xl shadow-slate-950/25">
      <CardHeader className="border-b border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Code2 className="w-5 h-5" />
            Editor de Portugol
          </CardTitle>
          {isCompleted && (
            <div className="flex items-center gap-2 text-emerald-600 font-semibold">
              <CheckCircle2 className="w-5 h-5" />
              Concluído!
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Badge className="border border-cyan-400/30 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-500/10">
            Visual inspirado no VS Code
          </Badge>
          <Badge className="border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-900">
            Pratica de logica
          </Badge>
          <Badge className="border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-900">
            Portugol estruturado
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 p-5 xl:p-6">
        <div className="grid gap-5 2xl:grid-cols-8">
          <div className="space-y-3 2xl:col-span-5">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-200">
              <Code2 className="w-4 h-4" />
              Codigo
            </div>

            <div className="overflow-hidden rounded-none border border-slate-800 bg-[#1e1e1e]">
              <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 bg-[#181818] px-4 py-2">
                <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
                <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
                <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
                <span className="ml-3 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-xs text-slate-300">
                  desafio-logica.portugol
                </span>
                <span className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-1 font-mono text-xs text-cyan-200">
                  Portugol Online
                </span>
              </div>

              <div className="flex min-h-[520px]">
                <div
                  ref={gutterRef}
                  className="hidden w-14 shrink-0 overflow-hidden border-r border-slate-800 bg-[#181818] px-3 py-4 font-mono text-xs leading-6 text-slate-500 sm:block"
                >
                  {lineNumbers.map((lineNumber) => (
                    <div key={lineNumber}>{lineNumber}</div>
                  ))}
                </div>

                <textarea
                  ref={editorRef}
                  value={code}
                  onChange={e => setCode(e.target.value)}
                  onScroll={syncGutterScroll}
                  spellCheck={false}
                  className="min-h-[520px] w-full resize-none border-0 bg-[#1e1e1e] px-4 py-4 font-mono text-sm leading-6 text-slate-100 outline-none placeholder:text-slate-500"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button 
                onClick={executeCode} 
                disabled={running}
                className="rounded-none bg-emerald-500 text-slate-950 hover:bg-emerald-400"
              >
                <Play className="w-4 h-4 mr-2" />
                Executar
              </Button>
              <Button 
                variant="secondary"
                onClick={() => {
                  setCode(initialCode || defaultCode);
                  setOutput('');
                  setIsCompleted(false);
                }}
                className="rounded-none border border-slate-700 bg-slate-900 text-slate-100 hover:bg-slate-800"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Resetar
              </Button>
            </div>
          </div>

          <div className="space-y-4 2xl:col-span-3">
            <div className="rounded-none border border-slate-800 bg-slate-900/80 p-4">
              <div className="text-sm font-semibold text-slate-100">Estruturas prontas</div>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Escolha uma base pronta no estilo Portugol Online para acelerar a resolucao.
              </p>
              <div className="mt-4 grid gap-2">
                {starterTemplates.map((template) => (
                  <Button
                    key={template.label}
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setCode(template.code);
                      setOutput('');
                      setIsCompleted(false);
                    }}
                    className="justify-start rounded-none border-slate-700 bg-slate-950 text-left text-slate-100 hover:bg-slate-800"
                  >
                    {template.label}
                  </Button>
                ))}
              </div>
            </div>

            <div className="rounded-none border border-slate-800 bg-slate-900/80 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-cyan-200">
                <Sparkles className="h-4 w-4" />
                Assistente IA
              </div>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
                <li>Comece sempre com INICIO e finalize com FIM.</li>
                <li>Use ESCREVA para mostrar a resposta na tela.</li>
                <li>Compare a saida do console com o enunciado do exercicio.</li>
                <li>Se precisar, ajuste texto, espacos e pontuacao antes de validar.</li>
              </ul>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-200">
                <Terminal className="w-4 h-4" />
                Console
              </div>
              <div className="min-h-[260px] rounded-none border border-slate-800 bg-[#111827] p-4 font-mono text-sm whitespace-pre-wrap text-emerald-300">
                {output || 'Execute o codigo para ver o resultado aqui.'}
              </div>
            </div>
          </div>
        </div>
      </CardContent>

      {isCompleted && onComplete && (
        <CardFooter className="justify-end border-t border-slate-800 bg-slate-950">
          <Button onClick={onComplete} className={cn('rounded-none bg-gradient-to-r from-blue-500 to-indigo-600')}>
            Finalizar Exercício
          </Button>
        </CardFooter>
      )}
    </Card>
  );
};
