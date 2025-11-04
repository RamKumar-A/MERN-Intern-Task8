import SelectDropdown from './SelectDropdown';

const STATUS_OPTIONS = [
  { label: 'Completed', value: true },
  { label: 'Pending', value: false },
];

function StatusFilter() {
  return (
    <div className="relative">
      <SelectDropdown options={STATUS_OPTIONS} placeholder="Select Status" />
    </div>
  );
}

export default StatusFilter;
