import { useState } from "react";
import { User, UserFormData } from "./types/user";
import { useUsers } from "./hooks/useUsers";
import UserTable from "./components/UserTable/UserTable";
import UserForm from "./components/UserForm/UserForm";
import Modal from "./components/Modal/Modal";
import Button from "./components/Button/Button";
import "./App.css";

function App() {
	const { users, loading, error, createUser, updateUser, deleteUser } =
		useUsers();
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [selectedUser, setSelectedUser] = useState<User | null>(null);
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleCreateClick = () => {
		setSelectedUser(null);
		setIsModalOpen(true);
	};

	const handleEditClick = (user: User) => {
		setSelectedUser(user);
		setIsModalOpen(true);
	};

	const handleDeleteClick = async (id: number) => {
		if (window.confirm("Are you sure you want to delete this user?")) {
			await deleteUser(id);
		}
	};

	const handleFormSubmit = async (formData: UserFormData) => {
		setIsSubmitting(true);
		let success = false;

		if (selectedUser) {
			success = await updateUser(selectedUser.id, formData);
		} else {
			success = await createUser(formData);
		}

		setIsSubmitting(false);

		if (success) {
			setIsModalOpen(false);
			setSelectedUser(null);
		}
	};

	const handleModalClose = () => {
		if (!isSubmitting) {
			setIsModalOpen(false);
			setSelectedUser(null);
		}
	};

	return (
		<div className='app'>
			<div className='app-container'>
				<header className='app-header'>
					<Button
						className='app-header-action'
						onClick={handleCreateClick}
						variant='primary'
					>
						<img src='/plusIcon.svg' alt='Plus Icon' />
						Create New User
					</Button>
				</header>

				{error && (
					<div className='error-banner'>
						<span>{error}</span>
					</div>
				)}

				{loading ? (
					<div className='loading-state'>
						<div className='spinner'></div>
						<p>Loading users...</p>
					</div>
				) : (
					<UserTable
						users={users}
						onEdit={handleEditClick}
						onDelete={handleDeleteClick}
					/>
				)}

				<Modal
					isOpen={isModalOpen}
					onClose={handleModalClose}
					title={selectedUser ? "Edit User Info" : "New User Info"}
				>
					<UserForm
						user={selectedUser}
						onSubmit={handleFormSubmit}
						isLoading={isSubmitting}
					/>
				</Modal>
			</div>
		</div>
	);
}

export default App;
