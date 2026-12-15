// Feature: support aggregate template selection in rule center
export const AGGREGATE_TEMPLATES = ["Max", "Min", "Avg", "Sum", "RowCount"];

export function onTemplateChange(state, nextTemplate) {
  // Intentional BUG-01 simulation: forgot to clear independent alarmMetric when switching to aggregate template
  return {
    ...state,
    template: nextTemplate,
    availableAlarmMetrics: ["fluctuation", "ratio"],
  };
}
