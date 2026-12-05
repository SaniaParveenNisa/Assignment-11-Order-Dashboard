import { FormControl, MenuItem, Select, InputLabel } from "@mui/material";
import { FilterRow } from "../styles/DashboardStyles";

const selectSx = {
  minWidth: 145, bgcolor: "#fff", borderRadius: "11px",
  "& .MuiOutlinedInput-notchedOutline": { borderColor: "#e5dfeb" },
  "& .MuiSelect-select": { py: 1.35, fontSize: 13 },
};

function Filter({ label, value, onChange, options }) {
  return (
    <FormControl size="small" sx={selectSx}>
      <InputLabel>{label}</InputLabel>
      <Select value={value} label={label} onChange={e => onChange(e.target.value)}>
        {options.map(option => <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>)}
      </Select>
    </FormControl>
  );
}

export default function Filters({ dateRange, setDateRange, category, setCategory, status, setStatus }) {
  return (
    <FilterRow>
      <Filter label="Date Range" value={dateRange} onChange={setDateRange} options={[
        { value: "30", label: "Last 30 Days" }, { value: "7", label: "Last 7 Days" },
        { value: "90", label: "Last 90 Days" }, { value: "all", label: "All Time" },
      ]} />
      <Filter label="Category" value={category} onChange={setCategory} options={[
        { value: "all", label: "All Categories" }, ...["Electronics", "Fashion", "Home", "Accessories"].map(v => ({ value: v, label: v })),
      ]} />
      <Filter label="Status" value={status} onChange={setStatus} options={[
        { value: "all", label: "All Status" }, ...["Completed", "Processing", "Pending", "Cancelled"].map(v => ({ value: v, label: v })),
      ]} />
    </FilterRow>
  );
}