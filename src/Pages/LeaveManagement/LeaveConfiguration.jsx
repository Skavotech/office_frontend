import { useEffect, useMemo, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import {
  Box,
  Button,
  Chip,
  CircularProgress,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";

import DeleteConfirmationModal from "../../UILibrary/CommonModel/DeleteConfirmationModal";

import {
  getLeaveTypes,
  deleteLeaveType,
} from "../../redux/slices/leaveSlice";

import { useTablePagination } from "../../UILibrary/data-display/useTablePagination";


const leaveStatusSx = (status) => {
  const styles = {
    APPROVED: {
      backgroundColor: "#eaf8f0",
      border: "1px solid #ccebd9",
      color: "#25805a",
    },

    ACTIVE: {
      backgroundColor: "#eaf8f0",
      border: "1px solid #ccebd9",
      color: "#25805a",
    },

    PENDING: {
      backgroundColor: "#fff6e6",
      border: "1px solid #f4dfb7",
      color: "#b66a08",
    },

    REJECTED: {
      backgroundColor: "#fff0ef",
      border: "1px solid #f3d0cd",
      color: "#c94d47",
    },

    INACTIVE: {
      backgroundColor: "#f3f6f4",
      border: "1px solid #e1e8e4",
      color: "#60716a",
    },
  };

  const normalizedStatus = String(
    status || ""
  ).toUpperCase();

  return {
    height: 27,
    borderRadius: "8px",
    fontSize: 9.5,
    fontWeight: 700,

    ...(styles[normalizedStatus] || {
      backgroundColor: "#f3f6f4",
      border: "1px solid #e1e8e4",
      color: "#60716a",
    }),

    "& .MuiChip-label": {
      px: 1.1,
    },
  };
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

  "& .MuiTableBody-root .MuiTableRow-root:last-child .MuiTableCell-root": {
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
 * Normalize API response.
 *
 * Supports:
 * [
 *   ...
 * ]
 *
 * and:
 *
 * {
 *   leaveTypes: [...]
 * }
 *
 * and:
 *
 * {
 *   data: [...]
 * }
 */
const normalizeLeaveTypes = (response) => {
  let types = [];

  if (Array.isArray(response)) {
    types = response;
  } else if (Array.isArray(response?.leaveTypes)) {
    types = response.leaveTypes;
  } else if (Array.isArray(response?.types)) {
    types = response.types;
  } else if (Array.isArray(response?.data)) {
    types = response.data;
  }

  return types.map((type) => {
    const active = type.isActive ?? type.is_active ?? true;
    const paid = type.paid ?? type.isPaid ?? type.is_paid ?? false;
    const carryForward =
      type.carryForward ?? type.carry_forward ?? false;
    const annualLimit =
      type.annualLimit ??
      type.annualAllocation ??
      type.annual_allocation ??
      type.annual_limit ??
      0;

    return {
      ...type,
      annualLimit: Number(annualLimit) || 0,
      paid: paid === true || Number(paid) === 1,
      carryForward:
        carryForward === true || Number(carryForward) === 1,
      carryForwardLimit: Number(
        type.carryForwardLimit ?? type.carry_forward_limit ?? 0
      ) || 0,
      maxConsecutiveDays: Number(
        type.maxConsecutiveDays ?? type.max_consecutive_days ?? 0
      ) || 0,
      minimumNoticeDays: Number(
        type.minimumNoticeDays ?? type.minimum_notice_days ?? 0
      ) || 0,
      status:
        type.status ??
        (active === false || Number(active) === 0
          ? "INACTIVE"
          : "ACTIVE"),
    };
  });
};


export default function LeaveConfiguration({
  onAdd,
  onEdit,
  onDelete,
}) {
  const dispatch = useDispatch();

  const {
    leaveTypes: reduxLeaveTypes = [],
    configLoading = false,
    actionLoading = false,
    error,
    successMessage,
  } = useSelector((state) => state.leave);


  const [deleteTarget, setDeleteTarget] =
    useState(null);


  /*
   * Load leave types from backend.
   */
  useEffect(() => {
    dispatch(getLeaveTypes());
  }, [dispatch]);


  const leaveTypes = useMemo(
    () => normalizeLeaveTypes(reduxLeaveTypes),
    [reduxLeaveTypes]
  );

  const { visibleRows, pagination } = useTablePagination(leaveTypes);


  /*
   * Add leave type.
   *
   * onAdd can still be used by the parent if
   * you already have a LeaveTypeConfigDialog.
   */
  const handleAdd = () => {
    if (onAdd) {
      onAdd();
    }
  };


  /*
   * Edit leave type.
   */
  const handleEdit = (item) => {
    if (onEdit) {
      onEdit(item);
    }
  };


  /*
   * Delete leave type.
   */
  const confirmDelete = async () => {
    if (!deleteTarget) return;

    const result = await dispatch(
      deleteLeaveType(deleteTarget.id)
    );

    if (
      deleteLeaveType.fulfilled.match(result)
    ) {
      setDeleteTarget(null);

      /*
       * Refresh from backend so the table
       * always represents database state.
       */
      dispatch(getLeaveTypes());

      if (onDelete) {
        onDelete(deleteTarget.id);
      }
    }
  };


  return (
    <>
      <Box sx={{ p: 3 }}>
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <Box>
            <Typography
              variant="h6"
              fontWeight={700}
            >
              Leave Configuration
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              Configure leave types and company
              leave policies.
            </Typography>
          </Box>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAdd}
            disabled={actionLoading}
            sx={{
              textTransform: "none",
              borderRadius: "8px",
            }}
          >
            Add Leave Type
          </Button>
        </Box>


        {/* Error */}
        {error && (
          <Box
            sx={{
              mb: 2,
              p: 1.5,
              borderRadius: "10px",
              border:
                "1px solid #f3d0cd",
              backgroundColor: "#fff7f6",
              color: "#c94d47",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            {error}
          </Box>
        )}


        {/* Success */}
        {successMessage && (
          <Box
            sx={{
              mb: 2,
              p: 1.5,
              borderRadius: "10px",
              border:
                "1px solid #ccebd9",
              backgroundColor: "#f0faf5",
              color: "#25805a",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            {successMessage}
          </Box>
        )}


        <TableContainer
          sx={leaveTableContainerSx}
        >
          <Table sx={leaveTableSx}>
            <TableHead>
              <TableRow>
                <TableCell>
                  Leave Type
                </TableCell>

                <TableCell>
                  Code
                </TableCell>

                <TableCell>
                  Annual Limit
                </TableCell>

                <TableCell>
                  Paid
                </TableCell>

                <TableCell>
                  Carry Forward
                </TableCell>

                <TableCell>
                  Max Consecutive
                </TableCell>

                <TableCell>
                  Notice
                </TableCell>

                <TableCell>
                  Status
                </TableCell>

                <TableCell align="right">
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>


            <TableBody>
              {configLoading ? (
                <TableRow>
                  <TableCell
                    colSpan={9}
                    align="center"
                  >
                    <Box
                      sx={{
                        py: 6,
                        display: "flex",
                        justifyContent:
                          "center",
                      }}
                    >
                      <CircularProgress
                        size={28}
                        sx={{
                          color: "#2d765c",
                        }}
                      />
                    </Box>
                  </TableCell>
                </TableRow>
              ) : leaveTypes.length > 0 ? (
                visibleRows.map((item) => {
                  const status =
                    String(
                      item.status ||
                        "ACTIVE"
                    ).toUpperCase();

                  return (
                    <TableRow
                      key={item.id}
                      hover
                    >
                      {/* Leave Type */}
                      <TableCell>
                        <Typography
                          fontWeight={600}
                        >
                          {item.name}
                        </Typography>
                      </TableCell>


                      {/* Code */}
                      <TableCell>
                        <Chip
                          size="small"
                          label={
                            item.code ||
                            "-"
                          }
                          sx={{
                            height: 27,
                            borderRadius:
                              "8px",
                            backgroundColor:
                              "#f1f7f4",
                            border:
                              "1px solid #dfece5",
                            color:
                              "#2d765c",
                            fontSize: 9.5,
                            fontWeight: 700,
                          }}
                        />
                      </TableCell>


                      {/* Annual Limit */}
                      <TableCell>
                        {item.annualLimit} days
                      </TableCell>


                      {/* Paid */}
                      <TableCell>
                        {item.paid
                          ? "Yes"
                          : "No"}
                      </TableCell>


                      {/* Carry Forward */}
                      <TableCell>
                        {item.carryForward ||
                        item.carry_forward
                          ? `Yes (${
                              item.carryForwardLimit ??
                              item.carry_forward_limit ??
                              0
                            })`
                          : "No"}
                      </TableCell>


                      {/* Max Consecutive */}
                      <TableCell>
                        {item.maxConsecutiveDays ??
                          item.max_consecutive_days ??
                          0}{" "}
                        days
                      </TableCell>


                      {/* Notice */}
                      <TableCell>
                        {item.minimumNoticeDays ??
                          item.minimum_notice_days ??
                          0}{" "}
                        days
                      </TableCell>


                      {/* Status */}
                      <TableCell>
                        <Chip
                          size="small"
                          label={status}
                          sx={leaveStatusSx(
                            status
                          )}
                        />
                      </TableCell>


                      {/* Actions */}
                      <TableCell align="right">
                        <IconButton
                          onClick={() =>
                            handleEdit(item)
                          }
                          disabled={
                            actionLoading
                          }
                          sx={{
                            width: 31,
                            height: 31,
                            borderRadius:
                              "8px",
                            mr: 0.7,
                            backgroundColor:
                              "#f1f8f4",
                            border:
                              "1px solid #deebe4",
                            color:
                              "#2d7a5f",

                            "&:hover": {
                              backgroundColor:
                                "#e5f3ec",
                            },
                          }}
                        >
                          <EditOutlinedIcon
                            sx={{
                              fontSize: 16,
                            }}
                          />
                        </IconButton>


                        <IconButton
                          onClick={() =>
                            setDeleteTarget(
                              item
                            )
                          }
                          disabled={
                            actionLoading
                          }
                          sx={{
                            width: 31,
                            height: 31,
                            borderRadius:
                              "8px",
                            backgroundColor:
                              "#fff0ef",
                            border:
                              "1px solid #f3d0cd",
                            color:
                              "#c94d47",

                            "&:hover": {
                              backgroundColor:
                                "#ffe5e3",
                            },
                          }}
                        >
                          <DeleteIcon
                            sx={{
                              fontSize: 16,
                            }}
                          />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={9}
                    align="center"
                  >
                    <Box
                      sx={{
                        py: 6,
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: 13,
                          fontWeight: 700,
                          color: "#52625B",
                        }}
                      >
                        No leave types found
                      </Typography>

                      <Typography
                        sx={{
                          mt: 0.5,
                          fontSize: 11,
                          color: "#94A19B",
                        }}
                      >
                        Add a leave type to
                        configure company
                        leave policies.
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


      {/* Delete Confirmation */}
      <DeleteConfirmationModal
        open={Boolean(deleteTarget)}
        onClose={() =>
          setDeleteTarget(null)
        }
        onConfirm={confirmDelete}
        title="Delete Leave Type"
        itemName={deleteTarget?.name}
        description="This action cannot be undone. Are you sure you want to delete this leave type?"
      />
    </>
  );
}