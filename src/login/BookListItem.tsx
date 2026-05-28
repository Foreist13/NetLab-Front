import { ListItem, ListItemText, ListItemAvatar, Avatar, Typography, Divider } from "@mui/material";
import BookIcon from "@mui/icons-material/Book";
import React from "react";

export interface Book {
    id: number;
    title: string;
    author: string;
    yearPublished: number;
    availableCopies: number;
}

interface BookListItemProps {
    book: Book;
}

function BookListItem({ book }: BookListItemProps) {
    return (
        <React.Fragment>
            <ListItem alignItems="flex-start">
                <ListItemAvatar>
                    <Avatar sx={{ bgcolor: 'primary.main' }}>
                        <BookIcon />
                    </Avatar>
                </ListItemAvatar>
                <ListItemText
                    primary={book.title}
                    secondary={
                        <React.Fragment>
                            <Typography
                                sx={{ display: 'inline' }}
                                component="span"
                                variant="body2"
                                color="text.primary"
                            >
                                {book.author}
                            </Typography>
                            {` — Published: ${book.yearPublished} | Available Copies: ${book.availableCopies}`}
                        </React.Fragment>
                    }
                />
            </ListItem>
            <Divider variant="inset" component="li" />
        </React.Fragment>
    );
}

export default BookListItem;