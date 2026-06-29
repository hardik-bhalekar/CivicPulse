export const durations = {
  fast: '150ms',
  normal: '300ms',
  slow: '500ms',
  mapFly: '1200ms',
};

export const easing = {
  drawer: 'cubic-bezier(0.16, 1, 0.3, 1)', // Snappy out, smooth in
  fade: 'ease-in-out',
  spring: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)', // Slight bounce
};

export const transitions = {
  drawer: `transform ${durations.normal} ${easing.drawer}`,
  fade: `opacity ${durations.fast} ${easing.fade}`,
  color: `background-color ${durations.fast} ${easing.fade}, color ${durations.fast} ${easing.fade}, border-color ${durations.fast} ${easing.fade}`,
  pulse: `pulse ${durations.slow} ${easing.fade} infinite`,
};

export const motion = {
  durations,
  easing,
  transitions,
};

export default motion;
