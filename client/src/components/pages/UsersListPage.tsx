import React, { useState, useEffect, useCallback } from 'react';
import { usersApi } from '@/api/usersApi';
import type {
  User,
  GetUsersQueryParams,
  NormalizedError,
  SortOrder,
  CreateUserDto,
} from '@/types';
import { DataTable } from '@/components/ui/DataTable';
import { Pagination } from '@/components/ui/Pagination';
import { Modal } from '@/components/ui/Modal';
import { UserForm } from '@/components/ui/UserForm';
import { Button } from '@/components/ui/Button';

interface QueryState {
  page: number;
  limit: number;
  search: string;
  sortBy: string;
  sortOrder: SortOrder;
}

interface ListState {
  users: User[];
  total: number;
  totalPages: number;
  isLoading: boolean;
  error: NormalizedError | null;
}

type ModalMode = 'create' | 'edit' | 'delete' | 'view' | null;

interface ModalState {
  mode: ModalMode;
  selectedUser: User | null;
  isSubmitting: boolean;
  submitError: NormalizedError | null;
}

export const UsersListPage: React.FC = () => {
  const [query, setQuery] = useState<QueryState>({
    page: 1,
    limit: 10,
    search: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  const [listState, setListState] = useState<ListState>({
    users: [],
    total: 0,
    totalPages: 0,
    isLoading: false,
    error: null,
  });

  const [modal, setModal] = useState<ModalState>({
    mode: null,
    selectedUser: null,
    isSubmitting: false,
    submitError: null,
  });

  const fetchUsers = useCallback(async () => {
    setListState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const params: GetUsersQueryParams = {
        page: query.page,
        limit: query.limit,
        sortBy: query.sortBy as GetUsersQueryParams['sortBy'],
        sortOrder: query.sortOrder,
        ...(query.search && { search: query.search }),
      };

      const result = await usersApi.getUsers(params);

      setListState({
        users: result.data,
        total: result.meta.total,
        totalPages: result.meta.totalPages,
        isLoading: false,
        error: null,
      });
    } catch (err) {
      setListState((prev) => ({
        ...prev,
        isLoading: false,
        error: err as NormalizedError,
      }));
    }
  }, [query]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const [searchInput, setSearchInput] = React.useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setQuery((prev) => ({ ...prev, search: searchInput, page: 1 }));
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const handleSort = (field: string) => {
    setQuery((prev) => ({
      ...prev,
      sortBy: field,
      sortOrder: prev.sortBy === field && prev.sortOrder === 'asc' ? 'desc' : 'asc',
      page: 1,
    }));
  };

  const handlePageChange = (page: number) => {
    setQuery((prev) => ({ ...prev, page }));
  };

  const openModal = (mode: ModalMode, user: User | null = null) => {
    setModal({ mode, selectedUser: user, isSubmitting: false, submitError: null });
  };

  const closeModal = () => {
    setModal({ mode: null, selectedUser: null, isSubmitting: false, submitError: null });
  };

  const handleCreate = async (values: CreateUserDto) => {
    setModal((prev) => ({ ...prev, isSubmitting: true, submitError: null }));
    try {
      await usersApi.createUser(values);
      closeModal();
      fetchUsers();
    } catch (err) {
      setModal((prev) => ({
        ...prev,
        isSubmitting: false,
        submitError: err as NormalizedError,
      }));
    }
  };

  const handleUpdate = async (values: CreateUserDto) => {
    if (!modal.selectedUser) return;
    setModal((prev) => ({ ...prev, isSubmitting: true, submitError: null }));
    try {
      await usersApi.updateUser(modal.selectedUser.id, values);
      closeModal();
      fetchUsers();
    } catch (err) {
      setModal((prev) => ({
        ...prev,
        isSubmitting: false,
        submitError: err as NormalizedError,
      }));
    }
  };

  const handleDelete = async () => {
    if (!modal.selectedUser) return;
    setModal((prev) => ({ ...prev, isSubmitting: true, submitError: null }));
    try {
      await usersApi.deleteUser(modal.selectedUser.id);
      closeModal();
      fetchUsers();
    } catch (err) {
      setModal((prev) => ({
        ...prev,
        isSubmitting: false,
        submitError: err as NormalizedError,
      }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Users</h1>
            <p className="text-sm text-gray-500 mt-1">
              {listState.total} total users
            </p>
          </div>
          <Button onClick={() => openModal('create')}>+ New User</Button>
        </div>

        <div className="mb-4">
          <input
            type="search"
            placeholder="Search by name or email..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full max-w-sm px-4 py-2 text-sm border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {listState.error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
            {listState.error.message}
            <button
              className="ml-3 underline text-red-600"
              onClick={() => fetchUsers()}
            >
              Retry
            </button>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <DataTable
            users={listState.users}
            isLoading={listState.isLoading}
            sortBy={query.sortBy}
            sortOrder={query.sortOrder}
            onSort={handleSort}
            onEdit={(user) => openModal('edit', user)}
            onDelete={(user) => openModal('delete', user)}
            onView={(user) => openModal('view', user)}
          />

          <Pagination
            page={query.page}
            totalPages={listState.totalPages}
            total={listState.total}
            limit={query.limit}
            onPageChange={handlePageChange}
          />
        </div>
      </div>

      <Modal
        isOpen={modal.mode === 'create'}
        title="Create New User"
        onClose={closeModal}
      >
        <UserForm
          onSubmit={handleCreate}
          isLoading={modal.isSubmitting}
          error={modal.submitError}
        />
      </Modal>

      <Modal
        isOpen={modal.mode === 'edit'}
        title="Edit User"
        onClose={closeModal}
      >
        {modal.selectedUser && (
          <UserForm
            initialValues={modal.selectedUser}
            onSubmit={handleUpdate}
            isLoading={modal.isSubmitting}
            error={modal.submitError}
          />
        )}
      </Modal>

      <Modal
        isOpen={modal.mode === 'delete'}
        title="Confirm Deletion"
        onClose={closeModal}
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={closeModal} disabled={modal.isSubmitting}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleDelete}
              isLoading={modal.isSubmitting}
            >
              Delete
            </Button>
          </>
        }
      >
        <p className="text-sm text-gray-600">
          Are you sure you want to delete{' '}
          <strong>
            {modal.selectedUser?.firstName} {modal.selectedUser?.lastName}
          </strong>
          ? This action cannot be undone.
        </p>
        {modal.submitError && (
          <p className="mt-2 text-sm text-red-600">{modal.submitError.message}</p>
        )}
      </Modal>

      <Modal
        isOpen={modal.mode === 'view'}
        title="User Details"
        onClose={closeModal}
        size="sm"
      >
        {modal.selectedUser && (
          <dl className="space-y-3 text-sm">
            {[
              ['Name', `${modal.selectedUser.firstName} ${modal.selectedUser.lastName}`],
              ['Email', modal.selectedUser.email],
              ['Role', modal.selectedUser.role],
              ['Status', modal.selectedUser.status],
              ['Department', modal.selectedUser.department?.name ?? '—'],
              ['Created', new Date(modal.selectedUser.createdAt).toLocaleDateString()],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between">
                <dt className="font-medium text-gray-500">{label}</dt>
                <dd className="text-gray-900">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </Modal>
    </div>
  );
};
