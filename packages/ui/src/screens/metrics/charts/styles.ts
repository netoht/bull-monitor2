// Styles using Tailwind classes and HSL colors
export const useChartStyles = () => ({
  root: 'p-4 overflow-hidden flex flex-col h-full',
  tooltipLabel: 'text-black',
});

export const processingTimePalette = {
  min: 'hsl(142, 76%, 36%)', // green-400
  max: 'hsl(0, 72%, 51%)', // red-400
  avg: 'hsl(221, 83%, 53%)', // blue-400
};
