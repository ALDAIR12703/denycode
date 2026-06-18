
// Simulador de execução de código para fins educacionais
export const executeCode = (code: string, language: string): Promise<{ output: string; error?: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      try {
        let output = '';
        
        if (language === 'javascript') {
          // Simulação básica de execução JavaScript
          const logs: string[] = [];
          const mockConsole = {
            log: (...args: any[]) => logs.push(args.join(' '))
          };
          
          // Replace console.log calls
          const modifiedCode = code.replace(/console\.log\(/g, 'mockConsole.log(');
          
          // Simple evaluation for basic operations
          try {
            const func = new Function('mockConsole', modifiedCode);
            func(mockConsole);
            output = logs.join('\n');
          } catch (e) {
            output = `Erro: ${e}`;
          }
        } else if (language === 'php') {
          // Simulação básica de PHP
          if (code.includes('echo ')) {
            const matches = code.match(/echo\s+["']([^"']*)["']/g);
            if (matches) {
              output = matches.map(match => 
                match.replace(/echo\s+["']([^"']*)["']/, '$1')
              ).join('\n');
            }
          }
        } else if (language === 'python') {
          // Simulação avançada de Python
          const lines = code.split('\n');
          const outputs: string[] = [];
          const variables: { [key: string]: any } = {};
          const functions: { [key: string]: any } = {};
          
          for (const line of lines) {
            const trimmedLine = line.trim();
            
            // Skip comments and empty lines
            if (trimmedLine.startsWith('#') || !trimmedLine) continue;
            
            // Print statements
            if (trimmedLine.includes('print(')) {
              const match = trimmedLine.match(/print\((.*)\)/);
              if (match) {
                let content = match[1];
                
                // Handle f-strings
                if (content.startsWith('f"') || content.startsWith("f'")) {
                  content = content.substring(2, content.length - 1);
                  // Replace {variable} with actual values
                  content = content.replace(/\{([^}]+)\}/g, (_, expr) => {
                    // Simple expression evaluation
                    if (variables[expr] !== undefined) {
                      return variables[expr];
                    }
                    // Handle simple operations like len(variable)
                    if (expr.startsWith('len(') && expr.endsWith(')')) {
                      const varName = expr.slice(4, -1);
                      if (variables[varName] && Array.isArray(variables[varName])) {
                        return variables[varName].length;
                      }
                    }
                    return expr;
                  });
                  outputs.push(content);
                } else if (content.startsWith('"') || content.startsWith("'")) {
                  // Regular string
                  outputs.push(content.substring(1, content.length - 1));
                } else {
                  // Variable or expression
                  outputs.push(variables[content] || content);
                }
              }
            }
            
            // Variable assignments
            if (trimmedLine.includes(' = ') && !trimmedLine.startsWith('print') && !trimmedLine.includes('def ')) {
              const [varName, value] = trimmedLine.split(' = ', 2);
              const cleanVarName = varName.trim();
              const cleanValue = value.trim();
              
              if (cleanValue.startsWith('"') || cleanValue.startsWith("'")) {
                variables[cleanVarName] = cleanValue.substring(1, cleanValue.length - 1);
              } else if (cleanValue.startsWith('[') && cleanValue.endsWith(']')) {
                // Simple list parsing
                try {
                  variables[cleanVarName] = JSON.parse(cleanValue.replace(/'/g, '"'));
                } catch {
                  variables[cleanVarName] = cleanValue;
                }
              } else if (cleanValue.startsWith('{') && cleanValue.endsWith('}')) {
                // Simple dict parsing
                try {
                  variables[cleanVarName] = JSON.parse(cleanValue.replace(/'/g, '"'));
                } catch {
                  variables[cleanVarName] = cleanValue;
                }
              } else if (!isNaN(Number(cleanValue))) {
                variables[cleanVarName] = Number(cleanValue);
              } else if (cleanValue === 'True') {
                variables[cleanVarName] = true;
              } else if (cleanValue === 'False') {
                variables[cleanVarName] = false;
              } else if (cleanValue.includes('sum(')) {
                // Handle sum() function
                const match = cleanValue.match(/sum\(([^)]+)\)/);
                if (match && variables[match[1]]) {
                  variables[cleanVarName] = variables[match[1]].reduce((a: number, b: number) => a + b, 0);
                }
              } else {
                variables[cleanVarName] = cleanValue;
              }
            }

            // Function definitions (basic)
            if (trimmedLine.startsWith('def ')) {
              const funcMatch = trimmedLine.match(/def\s+(\w+)\s*\([^)]*\):/);
              if (funcMatch) {
                functions[funcMatch[1]] = true;
              }
            }

            // For loops (basic)
            if (trimmedLine.startsWith('for ')) {
              const forMatch = trimmedLine.match(/for\s+(\w+)\s+in\s+(.+):/);
              if (forMatch) {
                const varName = forMatch[1];
                const iterable = forMatch[2];
                
                if (variables[iterable] && Array.isArray(variables[iterable])) {
                  // This is a simplified approach - in reality we'd need to parse the indented block
                  // For now, just set the variable to the first item for basic compatibility
                  variables[varName] = variables[iterable][0];
                }
              }
            }
          }
          
          output = outputs.join('\n');
        } else {
          // Pseudocódigo - interpretação básica
          const lines = code.split('\n');
          const outputs: string[] = [];
          
          for (const line of lines) {
            if (line.trim().startsWith('ESCREVA')) {
              const match = line.match(/ESCREVA\s*["']([^"']*)["']/);
              if (match) {
                outputs.push(match[1]);
              }
            }
          }
          output = outputs.join('\n');
        }
        
        resolve({ output: output || 'Código executado com sucesso!' });
      } catch (error) {
        resolve({ output: '', error: `Erro de execução: ${error}` });
      }
    }, 500);
  });
};

export const validateExercise = (userCode: string, expectedOutput: string, language: string): Promise<boolean> => {
  return executeCode(userCode, language).then(result => {
    if (result.error) return false;
    return result.output.trim() === expectedOutput.trim();
  });
};
