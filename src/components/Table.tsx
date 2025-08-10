import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Box, TableSortLabel, Avatar, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { database } from '../firebase';
import { ref, onValue } from 'firebase/database';
import avatar1 from '../assets/Avatar1.png';
import avatar2 from '../assets/Avatar2.png';
import avatar3 from '../assets/Avatar3.png';
import avatar4 from '../assets/Avatar4.png';
import avatar5 from '../assets/Avatar5.png';
import avatar6 from '../assets/Avatar6.png';
import avatar7 from '../assets/Avatar7.png';
import avatar8 from '../assets/Avatar8.png';
import avatar9 from '../assets/Avatar9.png';

const avatarFaces = [
    avatar1,
    avatar2,
    avatar3,
    avatar4,
    avatar5,
    avatar6,
    avatar7,
    avatar8,
    avatar9,
];

export const getRandomAvatar = () => {
    const index = Math.floor(Math.random() * avatarFaces.length);
    return avatarFaces[index];
};


type FormEntry = {
    id: string;
    name: string;
    email: string;
    departamento: string;
    isActive: boolean;
};
const DenseTable: React.FC = () => {
    const [rows, setRows] = useState<FormEntry[]>([]);
    const [orderBy, setOrderBy] = useState<keyof FormEntry>('name');
    const [order, setOrder] = useState<'asc' | 'desc'>('asc');

    const handleSort = (property: keyof FormEntry) => {
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
    };

    const sortedRows = [...rows].sort((a, b) => {
        const aValue = a[orderBy];
        const bValue = b[orderBy];

        if (typeof aValue === 'string' && typeof bValue === 'string') {
            return order === 'asc'
                ? aValue.localeCompare(bValue)
                : bValue.localeCompare(aValue);
        }

        if (typeof aValue === 'number' && typeof bValue === 'number') {
            return order === 'asc' ? aValue - bValue : bValue - aValue;
        }

        if (typeof aValue === 'boolean' && typeof bValue === 'boolean') {
            return order === 'asc'
                ? Number(aValue) - Number(bValue)
                : Number(bValue) - Number(aValue);
        }


        return 0;
    });

    type FirebaseFormData = {
        title: string;
        email: string;
        department: string;
        isActive: boolean;
    };
    useEffect(() => {
        const formRef = ref(database, 'forms');
        onValue(formRef, (snapshot) => {
            const rawData = snapshot.val() as Record<string, FirebaseFormData> | null;
            if (rawData) {
                const entries = Object.entries(rawData).map(([id, value]: [string, FirebaseFormData]) => ({
                    id,
                    name: value.title,
                    email: value.email,
                    departamento: value.department,
                    isActive: value.isActive,
                }));
                setRows(entries);
            }
        });
    }, []);

    return (
        <TableContainer component={Paper} sx={{ borderRadius: 4, maxHeight: 500, overflowY: 'auto' }}>
            <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
                <TableHead
                    sx={{
                        position: 'sticky',
                        top: 0,
                        backgroundColor: '#f5f5f5',
                        zIndex: 1,

                    }}
                >
                    <TableRow>
                        <TableCell
                            sortDirection="desc"
                            sx={{ color: '#666', backgroundColor: '#f5f5f5', py: 2 }}
                            align="left"
                        >
                            <TableSortLabel active direction="desc" onClick={() => handleSort('name')}>
                                Nome
                            </TableSortLabel>
                        </TableCell>
                        <TableCell
                            sortDirection="desc"
                            sx={{ color: '#666', backgroundColor: '#f5f5f5', py: 2 }}
                            align="left"
                        >
                            <TableSortLabel active direction="desc" onClick={() => handleSort('email')}>
                                Email
                            </TableSortLabel>
                        </TableCell>
                        <TableCell
                            sortDirection="desc"
                            sx={{ color: '#666', backgroundColor: '#f5f5f5', py: 2 }}
                            align="left"
                        >
                            <TableSortLabel active direction="desc" onClick={() => handleSort('departamento')}>
                                Departamento
                            </TableSortLabel>
                        </TableCell>
                        <TableCell
                            sortDirection="desc"
                            sx={{ color: '#666', backgroundColor: '#f5f5f5', py: 2 }}
                            align="right"
                        >
                            <Box>
                                <TableSortLabel
                                    active
                                    direction="desc"
                                    onClick={() => handleSort('isActive')}
                                >
                                    Status
                                </TableSortLabel>
                            </Box>
                        </TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {sortedRows.map((row) => (
                        <TableRow
                            key={row.id}
                            sx={{ '&:last-child td, &:last-child th': { border: 0 }, '& > *': { py: 2 } }}
                        >
                            <TableCell component="th" scope="row" align="left">
                                <Box sx={{
                                    display: 'flex',
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    p: 1,
                                    gap: 4,
                                }}
                                >
                                    <Avatar src={getRandomAvatar()} />
                                    <Typography>{row.name}</Typography>
                                </Box>
                            </TableCell>
                            <TableCell align="left">{row.email}</TableCell>
                            <TableCell align="left">{row.departamento}</TableCell>
                            <TableCell align="right">
                                <Box
                                    sx={{
                                        display: 'flex',
                                        justifyContent: 'flex-end', // aligns the badge to the right
                                    }}
                                >
                                    <Box
                                        sx={{
                                            px: 1.5,
                                            py: 0.5,
                                            backgroundColor: row.isActive === true ? '#e0f7e9' : '#fdecea',
                                            color: row.isActive === true ? '#2e7d32' : '#c62828',
                                            fontWeight: 600,
                                            borderRadius: 2,
                                            fontSize: '0.875rem',
                                            textAlign: 'center',
                                        }}
                                    >
                                        {row.isActive ? 'Ativo' : 'Inativo'}
                                    </Box>
                                </Box>
                            </TableCell>

                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}
export default DenseTable;