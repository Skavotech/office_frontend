import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  Box,
  Chip,
  IconButton,
  Paper,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";

import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded";

/**import {
  getLeaveCalendar,
} from "../../store/slices/leaveSlice";
**/
import { getLeaveCalendar } from "../../redux/slices/leaveSlice";
import { getCompanyWorkCalendar } from "../../redux/slices/attendanceSlice";

// ======================================================
// MONTHS
// ======================================================

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// ======================================================
// HELPERS
// ======================================================

const getLeaveTypeLabel = (leaveType) => {
  if (!leaveType) return "Leave";

  const value = String(leaveType);

  return value
    .replace(/\s*Leave$/i, "")
    .trim();
};

const getEventStyle = (type) => {
  switch (String(type || "").toLowerCase()) {
    case "casual":
      return {
        backgroundColor: "#E8F1FF",
        color: "#2563EB",
        borderColor: "#D5E4FF",
      };

    case "sick":
      return {
        backgroundColor: "#FFF0F0",
        color: "#DC2626",
        borderColor: "#FFD7D7",
      };

    case "earned":
      return {
        backgroundColor: "#ECFDF3",
        color: "#16A34A",
        borderColor: "#CDEFD9",
      };

    case "unpaid":
      return {
        backgroundColor: "#F3F4F6",
        color: "#475569",
        borderColor: "#E2E8F0",
      };

    default:
      return {
        backgroundColor: "#F3F4F6",
        color: "#475569",
        borderColor: "#E2E8F0",
      };
  }
};

// ======================================================
// NORMALIZE CALENDAR RESPONSE
// ======================================================

const normalizeCalendarEvent = (item) => {
  if (!item) return null;

  return {
    id: item.id,

    employeeId:
      item.employeeId ??
      item.employee_id ??
      item.userId ??
      item.user_id,

    name:
      item.name ??
      item.employee ??
      item.employeeName ??
      item.employee_name ??
      "Unknown Employee",

    department:
      item.department ??
      item.departmentName ??
      item.department_name ??
      "",

    leaveType:
      item.leaveType ??
      item.leave_type ??
      item.type ??
      "Leave",

    fromDate:
      item.fromDate ??
      item.from_date ??
      item.from,

    toDate:
      item.toDate ??
      item.to_date ??
      item.to,

    days: Number(item.days || 0),

    status:
      item.status || "Approved",
  };
};

// ======================================================
// GET DATE KEY
// ======================================================

const getDateKey = (date) => {
  if (!date) return null;

  /*
    If backend sends YYYY-MM-DD,
    keep it exactly as it is.
  */

  if (
    typeof date === "string" &&
    /^\d{4}-\d{2}-\d{2}/.test(date)
  ) {
    return date.substring(0, 10);
  }

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  const year = parsed.getFullYear();

  const month = String(
    parsed.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    parsed.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// ======================================================
// FORMAT DATE FOR TOOLTIP
// ======================================================

const formatTooltipDate = (date) => {
  if (!date) return "-";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return date;
  }

  return parsed.toLocaleDateString(
    "en-US",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
};

// ======================================================
// MAIN COMPONENT
// ======================================================

const LeaveCalendar = () => {
  const dispatch = useDispatch();

  // ======================================================
  // REDUX
  // ======================================================

  const {
    leaveCalendar,
    calendarLoading,
    error,
  } = useSelector(
    (state) => state.leave
  );
  const workCalendar = useSelector(
    (state) => state.attendance?.workCalendar || { saturdayOff: false }
  );

  useEffect(() => {
    dispatch(getCompanyWorkCalendar());
  }, [dispatch]);

  // ======================================================
  // MONTH / YEAR
  // ======================================================

  const today = new Date();

  const [monthIndex, setMonthIndex] =
    useState(today.getMonth());

  const [year, setYear] = useState(
    today.getFullYear()
  );

  // ======================================================
  // LOAD CALENDAR
  // ======================================================

  useEffect(() => {
    dispatch(
      getLeaveCalendar({
        year,
        month: monthIndex + 1,
      })
    );
  }, [
    dispatch,
    monthIndex,
    year,
  ]);

  // ======================================================
  // CALENDAR DATA
  // ======================================================

  const month = months[monthIndex];

  const calendarEvents = useMemo(() => {
    return (
      Array.isArray(leaveCalendar)
        ? leaveCalendar
        : []
    )
      .map(normalizeCalendarEvent)
      .filter(Boolean);
  }, [leaveCalendar]);

  // ======================================================
  // BUILD EVENTS BY DAY
  // ======================================================

  const leaveEvents = useMemo(() => {
    const eventsByDay = {};

    calendarEvents.forEach((event) => {
      if (
        !event.fromDate ||
        !event.toDate
      ) {
        return;
      }

      const fromKey = getDateKey(
        event.fromDate
      );

      const toKey = getDateKey(
        event.toDate
      );

      if (!fromKey || !toKey) {
        return;
      }

      const from = new Date(
        `${fromKey}T00:00:00`
      );

      const to = new Date(
        `${toKey}T00:00:00`
      );

      if (
        Number.isNaN(from.getTime()) ||
        Number.isNaN(to.getTime())
      ) {
        return;
      }

      const current = new Date(from);

      while (current <= to) {
        const currentYear =
          current.getFullYear();

        const currentMonth =
          current.getMonth();

        if (
          currentYear === year &&
          currentMonth === monthIndex
        ) {
          const day =
            current.getDate();

          if (!eventsByDay[day]) {
            eventsByDay[day] = [];
          }

          const alreadyExists =
            eventsByDay[day].some(
              (item) =>
                String(item.id) ===
                String(event.id)
            );

          if (!alreadyExists) {
            eventsByDay[day].push({
              ...event,
              type:
                getLeaveTypeLabel(
                  event.leaveType
                ),
            });
          }
        }

        current.setDate(
          current.getDate() + 1
        );
      }
    });

    return eventsByDay;
  }, [
    calendarEvents,
    monthIndex,
    year,
  ]);

  // ======================================================
  // MONTH INFORMATION
  // ======================================================

  const firstDay = useMemo(() => {
    return (
      new Date(
        year,
        monthIndex,
        1
      ).getDay() + 6
    ) % 7;
  }, [
    year,
    monthIndex,
  ]);

  const totalDays = useMemo(() => {
    return new Date(
      year,
      monthIndex + 1,
      0
    ).getDate();
  }, [
    year,
    monthIndex,
  ]);

  const days = useMemo(() => {
    return Array.from(
      {
        length: totalDays,
      },
      (_, index) => index + 1
    );
  }, [totalDays]);

  // ======================================================
  // PREVIOUS MONTH
  // ======================================================

  const previousMonth = () => {
    if (monthIndex === 0) {
      setMonthIndex(11);

      setYear(
        (previousYear) =>
          previousYear - 1
      );
    } else {
      setMonthIndex(
        (previousMonthIndex) =>
          previousMonthIndex - 1
      );
    }
  };

  // ======================================================
  // NEXT MONTH
  // ======================================================

  const nextMonth = () => {
    if (monthIndex === 11) {
      setMonthIndex(0);

      setYear(
        (previousYear) =>
          previousYear + 1
      );
    } else {
      setMonthIndex(
        (previousMonthIndex) =>
          previousMonthIndex + 1
      );
    }
  };

  // ======================================================
  // DAY NAME
  // ======================================================

  const getDayName = (day) => {
    return new Date(
      year,
      monthIndex,
      day
    ).toLocaleDateString(
      "en-US",
      {
        weekday: "short",
      }
    );
  };

  // ======================================================
  // TODAY
  // ======================================================

  const isToday = (day) => {
    return (
      today.getFullYear() === year &&
      today.getMonth() === monthIndex &&
      today.getDate() === day
    );
  };

  // ======================================================
  // WEEKEND
  // ======================================================

  const isWeekend = (day) => {
    const date = new Date(
      year,
      monthIndex,
      day
    );

    const dayOfWeek =
      date.getDay();

    return (
      dayOfWeek === 0 ||
      (dayOfWeek === 6 && workCalendar.saturdayOff)
    );
  };

  // ======================================================
  // TOTAL LEAVE DAYS DISPLAYED
  // ======================================================

  const totalLeaveDays = useMemo(() => {
    return Object.values(
      leaveEvents
    ).reduce(
      (total, events) =>
        total + events.length,
      0
    );
  }, [leaveEvents]);

  // ======================================================
  // TOOLTIP CONTENT
  // ======================================================

  const renderLeaveTooltip = (
    event
  ) => {
    return (
      <Box
        sx={{
          minWidth: {
            xs: 190,
            sm: 220,
          },
          maxWidth: 260,
          py: 0.5,
        }}
      >
        <Typography
          sx={{
            fontSize: "12px",
            fontWeight: 700,
            color: "#FFFFFF",
            mb: 0.6,
          }}
        >
          {event.name}
        </Typography>

        {event.department && (
          <Typography
            sx={{
              fontSize: "10px",
              color: "#D9E8E0",
              mb: 0.5,
            }}
          >
            Department:{" "}
            {event.department}
          </Typography>
        )}

        <Box
          sx={{
            height: "1px",
            backgroundColor:
              "rgba(255,255,255,0.16)",
            mb: 0.7,
          }}
        />

        <Typography
          sx={{
            fontSize: "10px",
            color: "#FFFFFF",
            mb: 0.35,
          }}
        >
          <strong>Leave:</strong>{" "}
          {event.type}
        </Typography>

        <Typography
          sx={{
            fontSize: "10px",
            color: "#FFFFFF",
            mb: 0.35,
          }}
        >
          <strong>From:</strong>{" "}
          {formatTooltipDate(
            event.fromDate
          )}
        </Typography>

        <Typography
          sx={{
            fontSize: "10px",
            color: "#FFFFFF",
            mb: 0.35,
          }}
        >
          <strong>To:</strong>{" "}
          {formatTooltipDate(
            event.toDate
          )}
        </Typography>

        <Typography
          sx={{
            fontSize: "10px",
            color: "#FFFFFF",
            mb: 0.35,
          }}
        >
          <strong>Days:</strong>{" "}
          {event.days || "-"}
        </Typography>

        <Typography
          sx={{
            fontSize: "10px",
            color: "#FFFFFF",
          }}
        >
          <strong>Status:</strong>{" "}
          {event.status || "Approved"}
        </Typography>
      </Box>
    );
  };

  // ======================================================
  // RENDER
  // ======================================================

  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
      }}
    >
      {/* =================================================
          HEADER
      ================================================= */}

      <Paper
        elevation={0}
        sx={{
          mb: 2,
          px: {
            xs: 1.5,
            sm: 2,
            md: 2.5,
          },
          py: {
            xs: 1.5,
            sm: 2,
          },
          border:
            "1px solid #E3EBE6",
          borderRadius: "16px",
          background:
            "linear-gradient(135deg, #FFFFFF 0%, #F8FCF9 100%)",
        }}
      >
        <Stack
          direction={{
            xs: "column",
            sm: "row",
          }}
          alignItems={{
            xs: "stretch",
            sm: "center",
          }}
          justifyContent="space-between"
          spacing={1.5}
        >
          {/* HEADER TITLE */}

          <Stack
            direction="row"
            alignItems="center"
            spacing={1.2}
          >
            <Box
              sx={{
                width: {
                  xs: 40,
                  sm: 46,
                },
                height: {
                  xs: 40,
                  sm: 46,
                },
                minWidth: {
                  xs: 40,
                  sm: 46,
                },
                borderRadius: "13px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background:
                  "linear-gradient(135deg, #E8F5EE 0%, #DDF0E6 100%)",
                color: "#2F7E5D",
                border:
                  "1px solid #D5E9DD",
              }}
            >
              <EventAvailableRoundedIcon
                sx={{
                  fontSize: {
                    xs: 21,
                    sm: 24,
                  },
                }}
              />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: {
                    xs: "18px",
                    sm: "21px",
                  },
                  fontWeight: 700,
                  lineHeight: 1.2,
                  color: "#263A32",
                }}
              >
                Leave Calendar
              </Typography>

              <Typography
                sx={{
                  mt: 0.4,
                  fontSize: {
                    xs: "11px",
                    sm: "12px",
                  },
                  color: "#82918B",
                }}
              >
                View employee leave
                schedules and upcoming
                absences
              </Typography>
            </Box>
          </Stack>

          {/* MONTH NAVIGATION */}

          <Stack
            direction="row"
            alignItems="center"
            justifyContent={{
              xs: "space-between",
              sm: "flex-end",
            }}
            spacing={0.7}
          >
            <IconButton
              onClick={previousMonth}
              disabled={
                calendarLoading
              }
              aria-label="Previous month"
              sx={{
                width: 36,
                height: 36,
                border:
                  "1px solid #DFE9E3",
                borderRadius: "10px",
                color: "#547267",
                backgroundColor:
                  "#FFFFFF",

                "&:hover": {
                  backgroundColor:
                    "#F0F7F3",
                },
              }}
            >
              <ChevronLeftRoundedIcon
                sx={{
                  fontSize: 21,
                }}
              />
            </IconButton>

            <Box
              sx={{
                minWidth: {
                  xs: 125,
                  sm: 145,
                },
                textAlign: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: {
                    xs: "14px",
                    sm: "15px",
                  },
                  fontWeight: 700,
                  color: "#2D4038",
                }}
              >
                {month}
              </Typography>

              <Typography
                sx={{
                  fontSize: "10px",
                  color: "#8A9892",
                  mt: 0.15,
                }}
              >
                {year}
              </Typography>
            </Box>

            <IconButton
              onClick={nextMonth}
              disabled={
                calendarLoading
              }
              aria-label="Next month"
              sx={{
                width: 36,
                height: 36,
                border:
                  "1px solid #DFE9E3",
                borderRadius: "10px",
                color: "#547267",
                backgroundColor:
                  "#FFFFFF",

                "&:hover": {
                  backgroundColor:
                    "#F0F7F3",
                },
              }}
            >
              <ChevronRightRoundedIcon
                sx={{
                  fontSize: 21,
                }}
              />
            </IconButton>
          </Stack>
        </Stack>
      </Paper>

      {/* =================================================
          ERROR
      ================================================= */}

      {error && (
        <Box
          sx={{
            mb: 2,
            px: 1.5,
            py: 1.25,
            borderRadius: "12px",
            backgroundColor: "#FFF8F8",
            border:
              "1px solid #F1C5C5",
          }}
        >
          <Typography
            sx={{
              fontSize: 12,
              color: "#C62828",
              fontWeight: 600,
            }}
          >
            {error}
          </Typography>
        </Box>
      )}

      {/* =================================================
          CALENDAR
      ================================================= */}

      <Paper
        elevation={0}
        sx={{
          position: "relative",
          width: "100%",
          minWidth: 0,
          border:
            "1px solid #E2E8F0",
          borderRadius: {
            xs: "10px",
            sm: "14px",
          },
          overflow: "hidden",
          backgroundColor:
            "#FFFFFF",
        }}
      >
        {/* =================================================
            LOADING OVERLAY
        ================================================= */}

        {calendarLoading && (
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              zIndex: 5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor:
                "rgba(255,255,255,0.68)",
              backdropFilter:
                "blur(2px)",
              pointerEvents: "none",
            }}
          >
            <Box
              sx={{
                px: 1.8,
                py: 1,
                borderRadius: "10px",
                backgroundColor:
                  "#FFFFFF",
                border:
                  "1px solid #DCE9E1",
                boxShadow:
                  "0 5px 20px rgba(0,0,0,0.06)",
              }}
            >
              <Typography
                sx={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: "#2F7E5D",
                }}
              >
                Loading leave calendar...
              </Typography>
            </Box>
          </Box>
        )}

        {/* =================================================
            WEEK HEADER
        ================================================= */}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns:
              "repeat(7, minmax(0, 1fr))",
            backgroundColor:
              "#F7FAF7",
            borderBottom:
              "1px solid #E6EDE8",
          }}
        >
          {[
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ].map((day, index) => (
            <Box
              key={day}
              sx={{
                py: {
                  xs: 1,
                  sm: 1.4,
                },
                px: {
                  xs: 0.2,
                  sm: 0.5,
                },
                textAlign: "center",
                borderRight:
                  "1px solid #E6EDE8",
                backgroundColor:
                  index >= 5
                    ? "#F4F7F5"
                    : "#F7FAF7",

                "&:last-child": {
                  borderRight: "none",
                },
              }}
            >
              <Typography
                sx={{
                  fontSize: {
                    xs: "8px",
                    sm: "10px",
                  },
                  fontWeight: 700,
                  color:
                    index >= 5
                      ? "#87958F"
                      : "#74857D",
                  textTransform:
                    "uppercase",
                  letterSpacing: {
                    xs: 0,
                    sm: "0.5px",
                  },
                }}
              >
                {/* Full day name on desktop,
                    first letter on very small screens */}

                <Box
                  component="span"
                  sx={{
                    display: {
                      xs: "none",
                      sm: "inline",
                    },
                  }}
                >
                  {day.substring(0, 3)}
                </Box>

                <Box
                  component="span"
                  sx={{
                    display: {
                      xs: "inline",
                      sm: "none",
                    },
                  }}
                >
                  {day.charAt(0)}
                </Box>
              </Typography>
            </Box>
          ))}
        </Box>

        {/* =================================================
            CALENDAR GRID
        ================================================= */}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns:
              "repeat(7, minmax(0, 1fr))",
            width: "100%",
          }}
        >
          {/* =================================================
              EMPTY CELLS
          ================================================= */}

          {Array.from({
            length: firstDay,
          }).map((_, index) => (
            <Box
              key={`empty-${index}`}
              sx={{
                minWidth: 0,
                height: {
                  xs: 78,
                  sm: 105,
                  md: 120,
                },
                borderRight:
                  "1px solid #E9EFEA",
                borderBottom:
                  "1px solid #E9EFEA",
                backgroundColor:
                  "#FBFCFB",
              }}
            />
          ))}

          {/* =================================================
              DAYS
          ================================================= */}

          {days.map((day) => {
            const events =
              leaveEvents[day] || [];

            const dayName =
              getDayName(day);

            const todayCell =
              isToday(day);

            const weekend =
              isWeekend(day);

            return (
              <Box
                key={day}
                sx={{
                  position: "relative",
                  minWidth: 0,
                  height: {
                    xs: 78,
                    sm: 105,
                    md: 120,
                  },
                  p: {
                    xs: 0.45,
                    sm: 0.9,
                    md: 1.15,
                  },
                  borderRight:
                    "1px solid #E9EFEA",
                  borderBottom:
                    "1px solid #E9EFEA",
                  backgroundColor:
                    todayCell
                      ? "#F3FAF6"
                      : weekend
                      ? "#FAFBFA"
                      : "#FFFFFF",
                  overflow: "hidden",
                  transition:
                    "background-color 0.2s ease",

                  "&:hover": {
                    backgroundColor:
                      todayCell
                        ? "#EDF8F1"
                        : "#F7FBF8",
                  },
                }}
              >
                {/* TODAY INDICATOR */}

                {todayCell && (
                  <Box
                    sx={{
                      position:
                        "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: {
                        xs: 2,
                        sm: 3,
                      },
                      backgroundColor:
                        "#2F7E5D",
                    }}
                  />
                )}

                {/* =================================================
                    DATE HEADER
                ================================================= */}

                <Box
                  sx={{
                    display: "flex",
                    alignItems:
                      "center",
                    justifyContent:
                      "space-between",
                    mb: {
                      xs: 0.3,
                      sm: 0.7,
                    },
                  }}
                >
                  {/* DATE */}

                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={{
                      xs: 0.25,
                      sm: 0.5,
                    }}
                  >
                    <Box
                      sx={{
                        width: {
                          xs: 21,
                          sm: 27,
                        },
                        height: {
                          xs: 21,
                          sm: 27,
                        },
                        borderRadius: {
                          xs: "6px",
                          sm: "8px",
                        },
                        display: "flex",
                        alignItems:
                          "center",
                        justifyContent:
                          "center",
                        backgroundColor:
                          todayCell
                            ? "#2F7E5D"
                            : "transparent",
                        color:
                          todayCell
                            ? "#FFFFFF"
                            : weekend
                            ? "#82918B"
                            : "#52635B",
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: {
                            xs: "9px",
                            sm: "12px",
                          },
                          fontWeight: 700,
                          lineHeight: 1,
                        }}
                      >
                        {day}
                      </Typography>
                    </Box>

                    {/* Desktop weekday */}

                    <Typography
                      sx={{
                        display: {
                          xs: "none",
                          sm: "block",
                        },
                        fontSize: "9px",
                        fontWeight: 600,
                        color:
                          todayCell
                            ? "#2F7E5D"
                            : "#9AA7A1",
                        textTransform:
                          "uppercase",
                      }}
                    >
                      {dayName}
                    </Typography>
                  </Stack>

                  {/* LEAVE ICON */}

                  {events.length > 0 && (
                    <Tooltip
                      arrow
                      placement="top"
                      title={
                        <Typography
                          sx={{
                            fontSize: 10,
                          }}
                        >
                          {events.length}{" "}
                          leave
                          {events.length >
                          1
                            ? "s"
                            : ""}
                        </Typography>
                      }
                    >
                      <Box
                        sx={{
                          width: {
                            xs: 19,
                            sm: 26,
                          },
                          height: {
                            xs: 19,
                            sm: 26,
                          },
                          borderRadius: {
                            xs: "5px",
                            sm: "8px",
                          },
                          display: "flex",
                          alignItems:
                            "center",
                          justifyContent:
                            "center",
                          backgroundColor:
                            "#F0F9FF",
                          color:
                            "#0284C7",
                          flexShrink: 0,
                        }}
                      >
                        <EventAvailableRoundedIcon
                          sx={{
                            fontSize: {
                              xs: 12,
                              sm: 16,
                            },
                          }}
                        />
                      </Box>
                    </Tooltip>
                  )}
                </Box>

                {/* TODAY LABEL */}

                {todayCell && (
                  <Typography
                    sx={{
                      display: {
                        xs: "none",
                        sm: "block",
                      },
                      fontSize: "8px",
                      fontWeight: 700,
                      color: "#2F7E5D",
                      mb: 0.5,
                    }}
                  >
                    TODAY
                  </Typography>
                )}

                {/* =================================================
                    MOBILE LEAVE EVENTS
                ================================================= */}

                <Stack
                  spacing={0.35}
                  sx={{
                    display: {
                      xs: "flex",
                      sm: "none",
                    },
                  }}
                >
                  {events.map(
                    (
                      event,
                      index
                    ) => {
                      const eventStyle =
                        getEventStyle(
                          event.type
                        );

                      return (
                        <Tooltip
                          key={`${event.id || event.name}-${index}`}
                          arrow
                          placement="top"
                          enterTouchDelay={0}
                          leaveTouchDelay={
                            3500
                          }
                          title={renderLeaveTooltip(
                            event
                          )}
                        >
                          <Box
                            sx={{
                              width:
                                "100%",
                              height: 19,
                              px: 0.3,
                              borderRadius:
                                "5px",
                              display:
                                "flex",
                              alignItems:
                                "center",
                              justifyContent:
                                "center",
                              backgroundColor:
                                eventStyle.backgroundColor,
                              color:
                                eventStyle.color,
                              border:
                                `1px solid ${eventStyle.borderColor}`,
                              cursor:
                                "pointer",
                              overflow:
                                "hidden",
                              "&:active":
                                {
                                  transform:
                                    "scale(0.96)",
                                },
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize:
                                  "7px",
                                fontWeight:
                                  700,
                                lineHeight:
                                  1,
                                whiteSpace:
                                  "nowrap",
                                overflow:
                                  "hidden",
                                textOverflow:
                                  "ellipsis",
                                maxWidth:
                                  "100%",
                              }}
                            >
                              {event.name
                                ? event.name
                                    .split(
                                      " "
                                    )
                                    .map(
                                      (
                                        part
                                      ) =>
                                        part.charAt(
                                          0
                                        )
                                    )
                                    .join(
                                      ""
                                    )
                                    .substring(
                                      0,
                                      3
                                    )
                                : "LV"}
                            </Typography>
                          </Box>
                        </Tooltip>
                      );
                    }
                  )}
                </Stack>

                {/* =================================================
                    DESKTOP LEAVE EVENTS
                ================================================= */}

                <Stack
                  spacing={0.55}
                  sx={{
                    display: {
                      xs: "none",
                      sm: "flex",
                    },
                  }}
                >
                  {events.map(
                    (
                      event,
                      index
                    ) => {
                      const eventStyle =
                        getEventStyle(
                          event.type
                        );

                      return (
                        <Tooltip
                          key={`${event.id || event.name}-${index}`}
                          arrow
                          placement="top"
                          title={renderLeaveTooltip(
                            event
                          )}
                        >
                          <Chip
                            label={
                              <Box
                                sx={{
                                  width:
                                    "100%",
                                  overflow:
                                    "hidden",
                                }}
                              >
                                <Typography
                                  sx={{
                                    fontSize:
                                      "9px",
                                    fontWeight:
                                      700,
                                    lineHeight:
                                      1.3,
                                    color:
                                      "inherit",
                                    whiteSpace:
                                      "nowrap",
                                    overflow:
                                      "hidden",
                                    textOverflow:
                                      "ellipsis",
                                  }}
                                >
                                  {
                                    event.name
                                  }
                                </Typography>

                                <Typography
                                  sx={{
                                    fontSize:
                                      "8px",
                                    lineHeight:
                                      1.3,
                                    color:
                                      "inherit",
                                    opacity:
                                      0.78,
                                    whiteSpace:
                                      "nowrap",
                                    overflow:
                                      "hidden",
                                    textOverflow:
                                      "ellipsis",
                                  }}
                                >
                                  {
                                    event.type
                                  }{" "}
                                  Leave
                                </Typography>
                              </Box>
                            }
                            sx={{
                              width:
                                "100%",
                              height:
                                "auto",
                              minHeight: 32,
                              borderRadius:
                                "7px",
                              justifyContent:
                                "flex-start",
                              backgroundColor:
                                eventStyle.backgroundColor,
                              color:
                                eventStyle.color,
                              border:
                                `1px solid ${eventStyle.borderColor}`,
                              cursor:
                                "pointer",

                              "& .MuiChip-label":
                                {
                                  width:
                                    "100%",
                                  px: 0.8,
                                  py: 0.55,
                                },

                              "&:hover": {
                                boxShadow:
                                  "0 3px 8px rgba(0,0,0,0.06)",
                              },
                            }}
                          />
                        </Tooltip>
                      );
                    }
                  )}
                </Stack>
              </Box>
            );
          })}
        </Box>
      </Paper>

      {/* =================================================
          MOBILE TOOLTIP HINT
      ================================================= */}

      <Box
        sx={{
          display: {
            xs: "flex",
            sm: "none",
          },
          alignItems: "center",
          gap: 0.6,
          mt: 1,
          px: 1,
        }}
      >
        <EventAvailableRoundedIcon
          sx={{
            fontSize: 14,
            color: "#2F7E5D",
          }}
        />

        <Typography
          sx={{
            fontSize: "10px",
            color: "#8A9892",
          }}
        >
          Tap a leave indicator to view
          employee and leave details
        </Typography>
      </Box>

      {/* =================================================
          FOOTER / LEGEND
      ================================================= */}

      <Paper
        elevation={0}
        sx={{
          mt: 1.5,
          px: {
            xs: 1.2,
            sm: 2,
          },
          py: 1.25,
          border:
            "1px solid #E3EBE6",
          borderRadius: "12px",
          backgroundColor:
            "#FBFDFC",
        }}
      >
        <Stack
          direction={{
            xs: "column",
            sm: "row",
          }}
          alignItems={{
            xs: "flex-start",
            sm: "center",
          }}
          justifyContent="space-between"
          spacing={1.2}
        >
          {/* LEGEND */}

          <Stack
            direction="row"
            spacing={{
              xs: 1.2,
              sm: 2,
            }}
            flexWrap="wrap"
            useFlexGap
          >
            {/* CASUAL */}

            <Stack
              direction="row"
              alignItems="center"
              spacing={0.7}
            >
              <Box
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius:
                    "50%",
                  backgroundColor:
                    "#2563EB",
                }}
              />

              <Typography
                sx={{
                  fontSize: "10px",
                  color: "#64756D",
                  fontWeight: 500,
                }}
              >
                Casual
              </Typography>
            </Stack>

            {/* SICK */}

            <Stack
              direction="row"
              alignItems="center"
              spacing={0.7}
            >
              <Box
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius:
                    "50%",
                  backgroundColor:
                    "#DC2626",
                }}
              />

              <Typography
                sx={{
                  fontSize: "10px",
                  color: "#64756D",
                  fontWeight: 500,
                }}
              >
                Sick
              </Typography>
            </Stack>

            {/* EARNED */}

            <Stack
              direction="row"
              alignItems="center"
              spacing={0.7}
            >
              <Box
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius:
                    "50%",
                  backgroundColor:
                    "#16A34A",
                }}
              />

              <Typography
                sx={{
                  fontSize: "10px",
                  color: "#64756D",
                  fontWeight: 500,
                }}
              >
                Earned
              </Typography>
            </Stack>

            {/* UNPAID */}

            <Stack
              direction="row"
              alignItems="center"
              spacing={0.7}
            >
              <Box
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius:
                    "50%",
                  backgroundColor:
                    "#475569",
                }}
              />

              <Typography
                sx={{
                  fontSize: "10px",
                  color: "#64756D",
                  fontWeight: 500,
                }}
              >
                Unpaid
              </Typography>
            </Stack>
          </Stack>

          {/* TOTAL */}

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.6,
              px: 1.1,
              py: 0.55,
              borderRadius: "8px",
              backgroundColor:
                "#F0F7F3",
              border:
                "1px solid #DCEBE2",
            }}
          >
            <EventAvailableRoundedIcon
              sx={{
                fontSize: 14,
                color: "#2F7E5D",
              }}
            />

            <Typography
              sx={{
                fontSize: "10px",
                fontWeight: 700,
                color: "#527064",
              }}
            >
              {totalLeaveDays} Leave
              Days
            </Typography>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
};

export default LeaveCalendar;
