import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import FilterListIcon from '@mui/icons-material/FilterList';

export default function FilterPanel({ children, open, onToggle }) {
  return (
    <>
      <IconButton onClick={onToggle}>
        <FilterListIcon />
      </IconButton>
      <Collapse in={open}>
        {children}
      </Collapse>
    </>
  );
}
