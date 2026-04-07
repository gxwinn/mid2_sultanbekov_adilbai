import { createContext, useMemo, useState } from "react";
import useFetch from "../hooks/useFetch";

export const UserContext = createContext(null);

export function UserProvider({ children }) {
	const { data, loading, error } = useFetch("https://dummyjson.com/users");
	const [addedUsers, setAddedUsers] = useState([]);

	const addUser = (user) => {
		setAddedUsers((prev) => [user, ...prev]);
	};

	const usersFromApi = data?.users || [];
	const users = [...addedUsers, ...usersFromApi];

	const value = useMemo(
		() => ({
			users,
			loading,
			error,
			addUser,
		}),
		[users, loading, error]
	);

	return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}
