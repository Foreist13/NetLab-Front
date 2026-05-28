import { useEffect, useState } from "react";
import { Typography, CircularProgress, Box } from "@mui/material";
import GenericList from "./GenericList";
import UserListItem, { User } from "./UserListItem";
import { api } from "./api";

function UserListDisplay() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await api.get('/users');
                setUsers(response.data);
            } catch (err) {
                setError("Failed to fetch users from the server.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return <Typography color="error" align="center">{error}</Typography>;
    }

    return (
        <div>
            <GenericList
                items={users}
                renderItem={(user) => (
                    <UserListItem key={user.id} user={user} />
                )}
            />
        </div>
    );
}

export default UserListDisplay;