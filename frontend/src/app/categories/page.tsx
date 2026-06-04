import Typography from '@mui/material/Typography';
import { CategoriesWidget } from '@/widgets/CategoriesWidget/CategoriesWidget';

export default function CategoriesPage() {
  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        Categories
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Create and manage event categories. Events must use a category from this list.
      </Typography>
      <CategoriesWidget />
    </>
  );
}
