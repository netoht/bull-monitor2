import { JobStatus } from '@/typings/gql';

// Color palette using HSL values compatible with Tailwind
const palette: Record<JobStatus, string> = {
  [JobStatus.Failed]: 'hsl(0, 72%, 51%)', // red-500
  [JobStatus.Completed]: 'hsl(142, 71%, 45%)', // green-500
  [JobStatus.Delayed]: 'hsl(221, 83%, 33%)', // blue-800
  [JobStatus.Waiting]: 'hsl(263, 70%, 50%)', // deepPurple-500
  [JobStatus.Paused]: 'hsl(220, 9%, 46%)', // grey-600
  [JobStatus.Active]: 'hsl(187, 71%, 45%)', // cyan-500
  [JobStatus.Stuck]: 'hsl(220, 9%, 60%)', // grey-400
  [JobStatus.Unknown]: 'hsl(220, 9%, 83%)', // grey-300
};

export const useJobStatusesPalette = () => palette;
export const useJobStatusColor = (status: JobStatus): string => {
  return palette[status];
};
