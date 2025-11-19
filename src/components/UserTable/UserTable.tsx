import { User } from '../../types/user';
import './UserTable.css';

interface UserTableProps {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (id: number) => void;
}

const UserTable: React.FC<UserTableProps> = ({ users, onEdit, onDelete }) => {
  return (
    <div className="table-container">
      <table className="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan={5} className="empty-state">
                No users found. Click "Create New User" to add one.
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id}>
                <td data-label="ID">{user.id}</td>
                <td data-label="Name">{user.name}</td>
                <td data-label="Email">{user.email}</td>
                <td data-label="Phone">{user.phone}</td>
                <td data-label="Actions">
                  <div className="action-buttons">
                    <button
                      className="action-btn action-btn--edit"
                      onClick={() => onEdit(user)}
                      aria-label={`Edit ${user.name}`}
                    >
                      <img src="/editIcon.svg" alt="Edit" width="13" height="13" />
                    </button>
                    <button
                      className="action-btn action-btn--delete"
                      onClick={() => onDelete(user.id)}
                      aria-label={`Delete ${user.name}`}
                    >
                      <img src="/deleteIcon.svg" alt="Delete" width="15" height="16" />
                    </button>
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

export default UserTable;
