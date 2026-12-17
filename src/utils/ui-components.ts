/** movk 组件层从 `#components` 具名导入的 @nuxt/ui 组件（去 U 前缀映射到 @nuxt/ui/components/<Name>.vue） */
export const UI_COMPONENTS = [
  'UAccordion',
  'UButton', 'UBadge', 'UCheckbox', 'UCollapsible', 'UForm', 'UDropdownMenu', 'UIcon', 'UInput',
  'UModal', 'UPagination', 'USelect', 'UPopover', 'UCalendar', 'UTable', 'UFormField',
  'UTooltip', 'UInputNumber', 'USwitch', 'UTextarea', 'USlider', 'UPinInput', 'UInputTags',
  'UFileUpload', 'USelectMenu', 'UInputMenu', 'UCheckboxGroup', 'URadioGroup', 'UInputDate',
  'UInputTime', 'UListbox', 'UTree', 'USkeleton', 'UTheme', 'UToggle', 'UToggleGroup'
] as const

export function includeMovkUiComponents(detection: true | string[]): string[] {
  const components = UI_COMPONENTS.map(name => name.slice(1))
  return detection === true ? components : [...new Set([...detection, ...components])]
}
