import { useState, useCallback } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box, AppBar, Toolbar, Typography, Container } from '@mui/material';
import Flow from './components/Flow/Flow';
import FileUpload from './components/FileUpload/FileUpload';
import StateDetails from './components/StateDetails/StateDetails';
import { ASLDefinition } from './types/asl';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#3182ce',
    },
    background: {
      default: '#1a202c',
      paper: '#2d3748',
    },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          background: '#2d3748',
        },
      },
    },
  },
});

function App() {
  const [definition, setDefinition] = useState<ASLDefinition | null>(null);
  const [selectedNode, setSelectedNode] = useState<ASLDefinition['States'][string] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = useCallback((content: string) => {
    try {
      const parsed = JSON.parse(content);
      
      // Basic validation
      if (!parsed.States || typeof parsed.States !== 'object') {
        throw new Error('Invalid ASL definition: Missing or invalid States field');
      }
      
      if (!parsed.StartAt || typeof parsed.StartAt !== 'string') {
        throw new Error('Invalid ASL definition: Missing or invalid StartAt field');
      }
      
      setDefinition(parsed);
      setError(null);
    } catch (err) {
      setError(`Error parsing ASL definition: ${err instanceof Error ? err.message : 'Unknown error'}`);
      setDefinition(null);
    }
  }, []);

  const handleNodeClick = useCallback((node: any) => {
    if (node?.data?.state) {
      setSelectedNode(node.data.state);
    }
  }, []);

  const handleReset = useCallback(() => {
    setDefinition(null);
    setSelectedNode(null);
    setError(null);
  }, []);

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <div className="flex flex-col h-screen">
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              ASL State Machine Visualizer
            </Typography>
            {definition && (
              <button 
                onClick={handleReset}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md text-sm font-medium"
              >
                Load New File
              </button>
            )}
          </Toolbar>
        </AppBar>

        <main className="flex-1 overflow-hidden">
          {error && (
            <div className="bg-red-500 text-white p-4">
              {error}
            </div>
          )}

          {!definition ? (
            <Container maxWidth="md" className="h-full flex items-center justify-center">
              <FileUpload onFileUpload={handleFileUpload} />
            </Container>
          ) : (
            <div className="flex h-full">
              <div className="flex-1 border-r border-gray-700">
                <Flow 
                  definition={definition} 
                  onNodeClick={handleNodeClick} 
                />
              </div>
              <div className="w-1/3 min-w-[300px] h-full overflow-auto">
                <StateDetails state={selectedNode} />
              </div>
            </div>
          )}
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;
