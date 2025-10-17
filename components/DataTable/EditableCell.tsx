import React, { useState } from 'react';
import { TextField } from '@mui/material';

interface EditableCellProps {
  value: any;
  field: string;
  onChange: (value: any) => void;
}

const EditableCell: React.FC<EditableCellProps> = ({ value, field, onChange }) => {
  const [localValue, setLocalValue] = useState(value);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = field === 'age' ? parseInt(e.target.value) || 0 : e.target.value;
    setLocalValue(newValue);
    onChange(newValue);
  };

  const getInputType = () => {
    if (field === 'age') return 'number';
    if (field === 'email') return 'email';
    return 'text';
  };

  return (
    <TextField
      value={localValue}
      onChange={handleChange}
      type={getInputType()}
      size="small"
      fullWidth
      variant="standard"
    />
  );
};

export default EditableCell;