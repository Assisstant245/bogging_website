// src/components/ManuscriptsTable.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel, Paper, TextField
} from '@mui/material';

const ManuscriptsTable = () => {
  const [manuscripts, setManuscripts] = useState([]);
  const [order, setOrder] = useState('asc');
  const [orderBy, setOrderBy] = useState('manu_id');
  const [filter, setFilter] = useState('');

  useEffect(() => {
    // Fetch data from the API
    axios.get(`${import.meta.env.VITE_API_URL}/getAllMeManuAdmin`)
      .then(response => setManuscripts(response.data.manuscripts))
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleFilterChange = (event) => {
    setFilter(event.target.value);
  };

  const filteredData = manuscripts.filter((row) =>
    row.manu_user_name.toLowerCase().includes(filter.toLowerCase())
  );

  const sortedData = filteredData.sort((a, b) => {
    if (orderBy === 'manu_id') {
      return order === 'asc' ? a[orderBy] - b[orderBy] : b[orderBy] - a[orderBy];
    } else {
      return order === 'asc'
        ? a[orderBy].localeCompare(b[orderBy])
        : b[orderBy].localeCompare(a[orderBy]);
    }
  });

  return (
    <Paper>
      <TextField
        label="Filter by User Name"
        variant="outlined"
        value={filter}
        onChange={handleFilterChange}
        style={{ margin: '20px' }}
      />
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <TableSortLabel
                  active={orderBy === 'manu_id'}
                  direction={orderBy === 'manu_id' ? order : 'asc'}
                  onClick={() => handleRequestSort('manu_id')}
                >
                  ID
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={orderBy === 'manu_user_name'}
                  direction={orderBy === 'manu_user_name' ? order : 'asc'}
                  onClick={() => handleRequestSort('manu_user_name')}
                >
                  User Name
                </TableSortLabel>
              </TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Title</TableCell>
              <TableCell>Year</TableCell>
              <TableCell>Page Number</TableCell>
              <TableCell>Corresponding Author</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Download Status</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>File</TableCell>
              <TableCell>Similarity</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sortedData.map((row) => (
              <TableRow key={row.manu_id}>
                <TableCell>{row.manu_id}</TableCell>
                <TableCell>{row.manu_user_name}</TableCell>
                <TableCell>{row.manu_user_email}</TableCell>
                <TableCell>{row.manu_title}</TableCell>
                <TableCell>{row.manu_year}</TableCell>
                <TableCell>{row.manu_pno}</TableCell>
                <TableCell>{row.manu_cor_author_name}</TableCell>
                <TableCell>{row.manu_status}</TableCell>
                <TableCell>{row.manu_down_status}</TableCell>
                <TableCell>{row.manu_date}</TableCell>
                <TableCell>{row.manu_file}</TableCell>
                <TableCell>{row.manu_similarity}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default ManuscriptsTable;
