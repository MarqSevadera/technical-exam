import React from 'react';
import { Chip, Stack } from '@mui/material';

const CATEGORY_COLORS = {
  Work: '#1976d2',
  Personal: '#9c27b0',
  Health: '#43a047',
  Finance: '#ffa000',
  Other: '#757575',
};

function CategoryChips({ categories, completed }) {
  if (!categories?.length) return null;
  return (
    <Stack direction="row" spacing={1}>
      {categories.map(cat => (
        <Chip
          key={cat}
          label={cat}
          size="small"
          sx={{
            backgroundColor: CATEGORY_COLORS[cat] || '#bdbdbd',
            color: '#fff',
            ...(completed && { textDecoration: 'line-through', opacity: 0.6 }),
          }}
        />
      ))}
    </Stack>
  );
}

export default CategoryChips;
