import { useEffect, useState } from "react";
import { Typography, CircularProgress, Box } from "@mui/material";
import GenericList from "./GenericList";
import BookListItem, { Book } from "./BookListItem";
import { api } from "./api";

function BookListDisplay() {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await api.get('/books');
                setBooks(response.data);
            } catch (err) {
                setError("Failed to fetch books from the server.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchBooks();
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
                items={books}
                renderItem={(book) => (
                    <BookListItem key={book.id} book={book} />
                )}
            />
        </div>
    );
}

export default BookListDisplay;