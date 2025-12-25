import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import ProgressBar from "../ProgressBar/ProgressBar";
import React from "react";

function createData(name, calories, fat, carbs, protein) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData(
    "Introduction to Web DevelopmentCS-001",
    "Sarah Johnson",
    6.0,
    <ProgressBar percentage={"75%"} value={75} color="bg-blue-200" />,
    <button className="bg-gray-900 text-white text-center p-3 rounded w-24 mx-auto">
      active
    </button>
  ),
  createData(
    "Advanced React Patterns CS-002",
    "Michael Chen",
    9.0,
    <ProgressBar percentage={"30%"} value={30} color="bg-blue-200" />,
    <button className="bg-gray-900 text-white text-center p-3 rounded w-24 mx-auto">
      active
    </button>
  ),
  createData(
    "Python for Data Science CS-003",
    "Emma Williams",
    26.0,
    <ProgressBar percentage={"90%"} value={90} color="bg-blue-200" />,
    <button className="bg-gray-900 text-white text-center p-3 rounded w-24 mx-auto">
      active
    </button>
  ),
  createData(
    "Mobile App Development CS-004",
    "David Martinez",
    3.7,
    <ProgressBar percentage={"37%"} value={37} color="bg-blue-200" />,
    <button className="bg-gray-200  text-center p-3 rounded w-24 mx-auto">
      draft
    </button>
  ),
  createData(
    "UI/UX Design FundamentalsCS-005",
    "Lisa Anderson",
    26.0,
    <ProgressBar percentage={"50%"} value={50} color="bg-blue-200" />,
    <button className="bg-gray-900 text-white text-center p-3 rounded w-24 mx-auto">
      active
    </button>
  ),
];

function DashboardTable() {
  return (
    <TableContainer component={Paper} className="my-8">
      <Table sx={{ minWidth: 650 }} aria-label="simple table" >
        <TableHead>
          <TableRow>
            <TableCell>Course</TableCell>
            <TableCell>Instructor</TableCell>
            <TableCell>Students</TableCell>
            <TableCell>Progress</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.name}
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.name}
              </TableCell>
              <TableCell>{row.calories}</TableCell>
              <TableCell>{row.fat}</TableCell>
              <TableCell>{row.carbs}</TableCell>
              <TableCell>{row.protein}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default DashboardTable;
