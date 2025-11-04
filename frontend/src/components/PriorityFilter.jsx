import SelectDropdown from './SelectDropdown';
const PRIORITY_OPTIONS = [
  {
    value: 'High',
    label: 'High',
  },
  {
    value: 'Medium',
    label: 'Medium',
  },
  {
    value: 'Low',
    label: 'Low',
  },
];

function PriorityFilter() {
  return (
    <div className="relative">
      <SelectDropdown
        options={PRIORITY_OPTIONS}
        placeholder="Select Priority"
      />
    </div>
  );
}

export default PriorityFilter;
