import React, { useContext, useMemo, useState } from "react";
import { UserContext } from "../context/UserContext";
import UserCard from "../components/UserCard/UserCard";
import UserForm from "../components/UserFrom/UserForm";
import useDebounce from "../hooks/useDebounce";

function UsersPage() {
	const { users, loading, error, addUser } = useContext(UserContext);
	const [search, setSearch] = useState("");
	const debouncedSearch = useDebounce(search, 500);

	const filteredUsers = useMemo(() => {
		const value = debouncedSearch.trim().toLowerCase();

		if (!value) {
			return users;
		}

		return users.filter((user) => user.firstName.toLowerCase().includes(value));
	}, [users, debouncedSearch]);

	if (loading) {
		return <p className="users-page__state">Loading...</p>;
	}

	if (error) {
		return <p className="users-page__state users-page__state--error">Error: {error}</p>;
	}

	if (!users.length) {
		return <p className="users-page__state">No users</p>;
	}

	return (
		<main className="users-page">
			<h1 className="users-page__title">Users</h1>
			<UserForm onAddUser={addUser} />
			<input
				className="users-page__search"
				type="text"
				placeholder="Search by name"
				value={search}
				onChange={(event) => setSearch(event.target.value)}
			/>

			{filteredUsers.length === 0 ? (
				<p className="users-page__state">No users found</p>
			) : (
			<section className="users-page__list">
				{filteredUsers.map((user) => (
					<UserCard key={user.id} user={user} />
				))}
			</section>
			)}
		</main>
	);
}

export default UsersPage;
