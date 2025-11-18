import { Paper, Typography, Divider, Box } from '@mui/material';
import { ASLState } from '../../types/asl';

interface StateDetailsProps {
  state: ASLState | null;
}

export default function StateDetails({ state }: StateDetailsProps) {
  if (!state) {
    return (
      <div className="p-4 text-gray-500">
        Select a node to view details
      </div>
    );
  }

  return (
    <Paper className="h-full p-4 overflow-auto" elevation={3}>
      <Typography variant="h6" className="mb-2">
        {state.Type} State
      </Typography>
      <Divider className="my-2" />
      
      <Box className="space-y-2">
        {Object.entries(state).map(([key, value]) => {
          // Skip rendering certain fields or complex objects for now
          if (key === 'Type' || value === null || value === undefined) {
            return null;
          }
          
          let displayValue = value;
          if (typeof value === 'object') {
            displayValue = JSON.stringify(value, null, 2);
          } else if (typeof value === 'boolean') {
            displayValue = value.toString();
          }

          return (
            <div key={key} className="break-words">
              <Typography variant="subtitle2" className="text-gray-600">
                {key}:
              </Typography>
              <Typography variant="body2" className="font-mono text-sm">
                {displayValue}
              </Typography>
            </div>
          );
        })}
      </Box>
    </Paper>
  );
}
