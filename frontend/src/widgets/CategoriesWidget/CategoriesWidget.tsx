'use client';

import Alert from '@mui/material/Alert';
import IconButton from '@mui/material/IconButton';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import CancelIcon from '@mui/icons-material/Cancel';
import CheckIcon from '@mui/icons-material/Check';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { useState } from 'react';
import {
  useCategories,
  useCreateCategory,
  useDeleteCategory,
  useUpdateCategory,
} from '@/shared/hooks/use-categories';
import { useErrorModal } from '@/shared/providers/error-modal-context';
import { Button } from '@/shared/ui/atoms/Button/Button';
import { Input } from '@/shared/ui/atoms/Input/Input';
import { Loader } from '@/shared/ui/atoms/Loader/Loader';
import { DeleteDialog } from '@/shared/ui/molecules/DeleteDialog/DeleteDialog';
import { getErrorMessage } from '@/shared/utils/get-error-message';

export function CategoriesWidget() {
  const [name, setName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteName, setDeleteName] = useState('');
  const { showError } = useErrorModal();

  const { data, isLoading, isError, error } = useCategories();
  const createMutation = useCreateCategory();
  const updateMutation = useUpdateCategory();
  const deleteMutation = useDeleteCategory();

  const handleCreate = async () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    try {
      await createMutation.mutateAsync(trimmed);
      setName('');
    } catch (err) {
      showError(getErrorMessage(err));
    }
  };

  const startEditing = (id: string, currentName: string) => {
    setEditingId(id);
    setEditName(currentName);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditName('');
  };

  const handleUpdate = async () => {
    if (!editingId) return;
    const trimmed = editName.trim();
    if (!trimmed) return;
    try {
      await updateMutation.mutateAsync({ id: editingId, name: trimmed });
      cancelEditing();
    } catch (err) {
      showError(getErrorMessage(err));
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteMutation.mutateAsync(deleteId);
      setDeleteId(null);
      setDeleteName('');
    } catch (err) {
      showError(getErrorMessage(err));
    }
  };

  if (isLoading) return <Loader />;
  if (isError) {
    return <Alert severity="error">{error?.message ?? 'Failed to load categories'}</Alert>;
  }

  return (
    <Stack spacing={3}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <Input
          label="New category name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && void handleCreate()}
        />
        <Button
          variant="contained"
          onClick={() => void handleCreate()}
          disabled={createMutation.isPending || !name.trim()}
          sx={{ minWidth: 140, alignSelf: { sm: 'center' } }}
        >
          Add category
        </Button>
      </Stack>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell align="right" width={160}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data?.length ? (
              data.map((category) => {
                const isEditing = editingId === category.id;

                return (
                  <TableRow key={category.id}>
                    <TableCell>
                      {isEditing ? (
                        <Input
                          label="Category name"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') void handleUpdate();
                            if (e.key === 'Escape') cancelEditing();
                          }}
                          autoFocus
                        />
                      ) : (
                        category.name
                      )}
                    </TableCell>
                    <TableCell align="right">
                      {isEditing ? (
                        <>
                          <IconButton
                            color="primary"
                            aria-label="Save category"
                            onClick={() => void handleUpdate()}
                            disabled={updateMutation.isPending || !editName.trim()}
                          >
                            <CheckIcon />
                          </IconButton>
                          <IconButton
                            aria-label="Cancel editing"
                            onClick={cancelEditing}
                            disabled={updateMutation.isPending}
                          >
                            <CancelIcon />
                          </IconButton>
                        </>
                      ) : (
                        <>
                          <IconButton
                            aria-label={`Edit ${category.name}`}
                            onClick={() => startEditing(category.id, category.name)}
                            disabled={!!editingId}
                          >
                            <EditIcon />
                          </IconButton>
                          <IconButton
                            color="error"
                            aria-label={`Delete ${category.name}`}
                            onClick={() => {
                              setDeleteId(category.id);
                              setDeleteName(category.name);
                            }}
                            disabled={!!editingId}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={2} align="center">
                  No categories yet. Add one above.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <DeleteDialog
        open={!!deleteId}
        title={deleteName}
        entityLabel="category"
        onConfirm={() => void handleDelete()}
        onCancel={() => {
          setDeleteId(null);
          setDeleteName('');
        }}
        loading={deleteMutation.isPending}
      />
    </Stack>
  );
}
