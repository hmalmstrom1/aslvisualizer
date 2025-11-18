import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload as UploadIcon } from '@mui/icons-material';
import { Typography, Paper } from '@mui/material';

interface FileUploadProps {
  onFileUpload: (content: string) => void;
}

export default function FileUpload({ onFileUpload }: FileUploadProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    
    const file = acceptedFiles[0];
    const reader = new FileReader();
    
    reader.onload = (event) => {
      const content = event.target?.result as string;
      onFileUpload(content);
    };
    
    reader.readAsText(file);
  }, [onFileUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/json': ['.json', '.asl.json'],
    },
    maxFiles: 1,
  });

  return (
    <Paper
      {...getRootProps()}
      className="p-8 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 transition-colors text-center"
      elevation={0}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center space-y-2">
        <UploadIcon className="text-4xl text-gray-400" />
        <Typography variant="h6">
          {isDragActive ? 'Drop the ASL file here' : 'Drag & drop an ASL JSON file here, or click to select'}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Only *.json files are accepted
        </Typography>
      </div>
    </Paper>
  );
}
