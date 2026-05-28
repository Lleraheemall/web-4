import React from 'react';
import type { User } from '@/types';
import { formatFullName, formatDate, formatRole } from '@/utils/formatters';
import { Button } from './Button';

interface Column {
  key: string;
  label: string;
  sortable?: boolean;
}

interface DataTableProps {
  users: User[];
  isLoading: boolean;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
  onSort: (field: string) => void;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
  onView: (user: User) => void;
}

const COLUMNS: Column[] = [
  { key: 'firstName', label: 'Full Name', sortable: true },
  { key: 'email', label: 'Email', sortable: true },
  { key: 'role', label: 'Role' },
  { key: 'status', label: 'Status' },
  { key: 'department', label: 'Department' },
  { key: 'createdAt', label: 'Created', sortable: true },
  { key: 'actions', label: 'Actions' },
];

export const DataTable: React.FC<DataTableProps> = ({
  users,
  isLoading,
  sortBy,
  sortOrder,
  onSort,
  onEdit,
  onDelete,
  onView,
}) => {
  const SortIcon = ({ field }: { field: string }) => {
    if (sortBy !== field) return <span className="text-gray-300 ml-1">↕</span>;
    return <span className="ml-1">{sortOrder === 'asc' ? '↑' : '↓'}</span>;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-48 text-gray-400">
        Loading users...
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        <thead className="bg-gray-50">
          <tr>
            {COLUMNS.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={[
                  'px-4 py-3 text-left font-semibold text-gray-600 uppercase tracking-wider',
                  col.sortable ? 'cursor-pointer hover:text-gray-900 select-none' : '',
                ].join(' ')}
                onClick={() => col.sortable && onSort(col.key)}
              >
                {col.label}
                {col.sortable && <SortIcon field={col.key} />}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="bg-white divide-y divide-gray-100">
          {users.length === 0 ? (
            <tr>
              <td colSpan={COLUMNS.length} className="px-4 py-10 text-center text-gray-400">
                No users found.
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 font-medium text-gray-900">
                  {formatFullName(user.firstName, user.lastName)}
                </td>
                <td className="px-4 py-3 text-gray-600">{user.email}</td>
                <td className="px-4 py-3">
                  <RoleBadge role={user.role} />
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={user.status} />
                </td>
                <td className="px-4 py-3 text-gray-600">
                  {user.department?.name ?? '—'}
                </td>
                <td className="px-4 py-3 text-gray-500">{formatDate(user.createdAt)}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={() => onView(user)}>
                      View
                    </Button>
                    <Button variant="secondary" size="sm" onClick={() => onEdit(user)}>
                      Edit
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => onDelete(user)}>
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

const roleColors: Record<string, string> = {
  ADMIN: 'bg-purple-100 text-purple-800',
  EDITOR: 'bg-blue-100 text-blue-800',
  VIEWER: 'bg-gray-100 text-gray-700',
};

const RoleBadge: React.FC<{ role: string }> = ({ role }) => (
  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${roleColors[role] ?? ''}`}>
    {formatRole(role)}
  </span>
);

const StatusBadge: React.FC<{ status: string }> = ({ status }) => (
  <span
    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
      status === 'ACTIVE'
        ? 'bg-green-100 text-green-800'
        : 'bg-red-100 text-red-700'
    }`}
  >
    {status === 'ACTIVE' ? 'Active' : 'Inactive'}
  </span>
);
