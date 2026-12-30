import { useEffect, useMemo, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import {
  Avatar,
  Box,
  Chip,
  CircularProgress,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import {
  getEmployeeLeaveBalance,
} from "../../redux/slices/leaveSlice";

import { useTablePagination } from "../../UILibrary/data-display/useTablePagination";


const getInitials = (name = "") =>
  name
    .split(" ")
    .map((word) => word.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();


const leaveStatusSx = {
  height: 27,
  borderRadius: "8px",
  backgroundColor: "#eaf8f0",
  border: "1px solid #ccebd9",
  color: "#25805a",
  fontSize: 9.5,
  fontWeight: 700,

  "& .MuiChip-label": {
    px: 1.1,
  },
};


const leaveTableSx = {
  minWidth: 950,
  tableLayout: "fixed",

  "& .MuiTableHead-root": {
    backgroundColor: "#f8faf9",
  },

  "& .MuiTableHead-root .MuiTableCell-root": {
    color: "#708078",
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: "0.055em",
    textTransform: "uppercase",
    whiteSpace: "nowrap",
    px: 1.5,
    py: 1.4,
    borderBottom: "1px solid #e9efec",
  },

  "& .MuiTableHead-root .MuiTableCell-root:first-of-type": {
    px: 2.5,
  },

  "& .MuiTableBody-root .MuiTableCell-root": {
    color: "#53645d",
    fontSize: 11.5,
    fontWeight: 500,
    px: 1.5,
    py: 1.7,
    borderBottom: "1px solid #f0f3f1",
  },

  "& .MuiTableBody-root .MuiTableCell-root:first-of-type": {
    px: 2.5,
  },

  "& .MuiTableBody-root .MuiTableRow-root:hover": {
    backgroundColor: "#fbfdfc",
  },

  "& .MuiTableBody-root .MuiTableRow-root:last-child .MuiTableCell-root":
    {
      borderBottom: 0,
    },
};


const leaveTableContainerSx = {
  overflowX: "auto",

  "&::-webkit-scrollbar": {
    height: 6,
  },

  "&::-webkit-scrollbar-thumb": {
    backgroundColor: "#dce5e0",
    borderRadius: 10,
  },
};


/*
 * Normalize different possible API response formats.
 */
const normalizeBalances = (response) => {
  if (Array.isArray(response)) {
    return response;
  }

  if (Array.isArray(response?.balances)) {
    return response.balances;
  }

  if (Array.isArray(response?.data)) {
    return response.data;
  }

  return [];
};


/*
 * Find a particular leave type from the API response.
 */
const findLeaveBalance = (balances, typeNames = []) => {
  const balance = balances.find((item) => {
    const type = String(
      item.leaveType ||
        item.leaveTypeName ||
        item.type ||
        item.name ||
        ""
    )
      .trim()
      .toLowerCase();

    return typeNames.some(
      (name) =>
        type === String(name).trim().toLowerCase()
    );
  });

  if (!balance) {
    return 0;
  }

  const allocated = Number(
    balance.allocated ??
      balance.allocatedDays ??
      balance.allocated_days ??
      balance.annualAllocation ??
      balance.annual_allocation ??
      balance.total ??
      0
  );
  const used = Number(
    balance.used ??
      balance.usedDays ??
      balance.used_days ??
      0
  );

  return Math.max(
    Number(
      balance.remaining ??
        balance.remainingDays ??
        balance.remaining_days ??
        balance.balance ??
        balance.available ??
        allocated - used
    ) || 0,
    0
  );
};


export default function EmployeeLeaveBalance({
  employees = [],
}) {
  const dispatch = useDispatch();

  const {
    employeeBalance = [],
    balanceLoading = false,
    error,
  } = useSelector((state) => state.leave);

  /*
   * Store balances separately for every employee.
   *
   * {
   *   1: [...],
   *   2: [...],
   *   3: [...]
   * }
   */
  const [balancesByEmployee, setBalancesByEmployee] =
    useState({});

  const [loadingEmployees, setLoadingEmployees] =
    useState({});


  /*
   * Fetch balance for every employee.
   *
   * We use the existing:
   *
   * GET /api/leaves/balance/:employeeId
   *
   * endpoint.
   */
  useEffect(() => {
    if (!employees.length) {
      setBalancesByEmployee({});
      return;
    }

    let cancelled = false;

    const loadBalances = async () => {
      const initialLoading = {};

      employees.forEach((employee) => {
        initialLoading[employee.id] = true;
      });

      setLoadingEmployees(initialLoading);

      const results = await Promise.all(
        employees.map(async (employee) => {
          try {
            const action = await dispatch(
              getEmployeeLeaveBalance(employee.id)
            );

            if (
              getEmployeeLeaveBalance.fulfilled.match(
                action
              )
            ) {
              return {
                employeeId: employee.id,
                balances: normalizeBalances(
                  action.payload
                ),
              };
            }

            return {
              employeeId: employee.id,
              balances: [],
            };
          } catch {
            return {
              employeeId: employee.id,
              balances: [],
            };
          }
        })
      );

      if (cancelled) return;

      const nextBalances = {};

      results.forEach(
        ({ employeeId, balances }) => {
          nextBalances[employeeId] = balances;
        }
      );

      setBalancesByEmployee(nextBalances);

      const finishedLoading = {};

      employees.forEach((employee) => {
        finishedLoading[employee.id] = false;
      });

      setLoadingEmployees(finishedLoading);
    };

    loadBalances();

    return () => {
      cancelled = true;
    };
  }, [dispatch, employees]);


  /*
   * Build the table rows from employees + API balances.
   */
  const rows = useMemo(() => {
    return employees.map((employee) => {
      const balances =
        balancesByEmployee[employee.id] || [];

      const casual = findLeaveBalance(
        balances,
        ["Casual Leave", "Casual"]
      );

      const sick = findLeaveBalance(
        balances,
        ["Sick Leave", "Sick"]
      );

      const unpaid = findLeaveBalance(
        balances,
        ["Unpaid Leave", "Unpaid"]
      );

      const totalRemaining =
        casual + sick;

      return {
        ...employee,
        casual,
        sick,
        unpaid,
        totalRemaining,
      };
    });
  }, [employees, balancesByEmployee]);

  const { visibleRows, pagination } = useTablePagination(rows);


  return (
    <Box sx={{ p: 3 }}>
      <Typography
        variant="h6"
        fontWeight={700}
        sx={{ mb: 3 }}
      >
        Employee Leave Balance
      </Typography>


      {error && (
        <Box
          sx={{
            mb: 2,
            p: 1.5,
            borderRadius: "10px",
            border: "1px solid #F3D2D2",
            backgroundColor: "#FFF7F7",
            color: "#C24141",
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          {error}
        </Box>
      )}


      <TableContainer
        sx={leaveTableContainerSx}
      >
        <Table sx={leaveTableSx}>
          <TableHead>
            <TableRow>
              <TableCell>
                Employee
              </TableCell>

              <TableCell>
                Department
              </TableCell>

              <TableCell>
                Casual Leave
              </TableCell>

              <TableCell>
                Sick Leave
              </TableCell>

              <TableCell>
                Unpaid Leave
              </TableCell>

              <TableCell>
                Paid Leave Remaining
              </TableCell>
            </TableRow>
          </TableHead>


          <TableBody>
            {rows.length > 0 ? (
              visibleRows.map((employee) => {
                const employeeLoading =
                  loadingEmployees[
                    employee.id
                  ];

                return (
                  <TableRow
                    key={employee.id}
                    hover
                  >
                    <TableCell>
                      <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                      >
                        <Avatar
                          sx={{
                            width: 32,
                            height: 32,
                            borderRadius: "10px",
                            fontSize: 11,
                            fontWeight: 800,
                            background:
                              "linear-gradient(135deg, #eaf6f0 0%, #dceee6 100%)",
                            border:
                              "1px solid #d5e8df",
                            color: "#2d765c",
                          }}
                        >
                          {getInitials(
                            employee.name
                          )}
                        </Avatar>

                        <Typography
                          sx={{
                            color: "#293b34",
                            fontSize: 12,
                            fontWeight: 700,
                          }}
                        >
                          {employee.name}
                        </Typography>
                      </Stack>
                    </TableCell>


                    <TableCell>
                      {employee.department ||
                        "-"}
                    </TableCell>


                    <TableCell>
                      {employeeLoading ? (
                        <CircularProgress
                          size={16}
                          sx={{
                            color: "#25805a",
                          }}
                        />
                      ) : (
                        <Chip
                          size="small"
                          label={employee.casual}
                          sx={leaveStatusSx}
                        />
                      )}
                    </TableCell>


                    <TableCell>
                      {employeeLoading ? (
                        <CircularProgress
                          size={16}
                          sx={{
                            color: "#25805a",
                          }}
                        />
                      ) : (
                        <Chip
                          size="small"
                          label={employee.sick}
                          sx={leaveStatusSx}
                        />
                      )}
                    </TableCell>


                    <TableCell>
                      {employeeLoading ? (
                        <CircularProgress
                          size={16}
                          sx={{
                            color: "#25805a",
                          }}
                        />
                      ) : (
                        <Chip
                          size="small"
                          label={employee.unpaid}
                          sx={leaveStatusSx}
                        />
                      )}
                    </TableCell>


                    <TableCell>
                      {employeeLoading ? (
                        <CircularProgress
                          size={16}
                          sx={{
                            color: "#25805a",
                          }}
                        />
                      ) : (
                        <Typography
                          fontWeight={700}
                        >
                          {employee.totalRemaining}{" "}
                          Days
                        </Typography>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={6}
                  align="center"
                >
                  <Box
                    sx={{
                      py: 6,
                      color: "#8A9690",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: 700,
                      }}
                    >
                      No employees found
                    </Typography>

                    <Typography
                      sx={{
                        mt: 0.5,
                        fontSize: 11,
                      }}
                    >
                      Employee leave balances
                      will appear here.
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {pagination}
    </Box>
  );
}