import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { LineChartdata } from "../../data/chartsData";
import { Box, Typography } from "@mui/material";

const CustomTooltip = ({ active, data, isDarkMode }) => {
  if (active && data && data.length) {
    const currentValue = data[0]?.value || 0;
    const previousValue = data[1]?.value || 0;
    const difference = currentValue - previousValue;
    const isPositive = difference > 0;

    return (
      <Box
        sx={{
          backgroundColor: isDarkMode ? "#1C1C1C" : "white",
          border: `1px solid ${isDarkMode ? "#FFFFFF1A" : "#E0E0E0"}`,
          borderRadius: "12px",
          padding: "16px",
          boxShadow: isDarkMode
            ? "0 4px 20px rgba(0, 0, 0, 0.4)"
            : "0 4px 20px rgba(0, 0, 0, 0.1)",
          minWidth: "200px",
        }}
      >
        <Typography
          sx={{
            fontSize: "12px",
            fontWeight: 500,
            color: isDarkMode ? "#FFFFFF80" : "#666666",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
            mb: "12px",
          }}
        >
          Weekly Revenue
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", mb: "8px" }}>
          <Box
            sx={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              backgroundColor: isDarkMode ? "#A8C5DA" : "#000",
              mr: "8px",
            }}
          />
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 600,
              color: isDarkMode ? "#FFFFFF" : "#1C1C1C",
              flex: 1,
            }}
          >
            Current Week
          </Typography>
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 700,
              color: isDarkMode ? "#A8C5DA" : "#000",
            }}
          >
            ${currentValue}M
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", mb: "8px" }}>
          <Box
            sx={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              backgroundColor: isDarkMode ? "#C6C7F8" : "#8da4c9",
              mr: "8px",
            }}
          />
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 600,
              color: isDarkMode ? "#FFFFFF" : "#1C1C1C",
              flex: 1,
            }}
          >
            Previous Week
          </Typography>
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 700,
              color: isDarkMode ? "#C6C7F8" : "#8da4c9",
            }}
          >
            ${previousValue}M
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            mt: "12px",
            pt: "12px",
            borderTop: `1px solid ${isDarkMode ? "#FFFFFF1A" : "#E0E0E0"}`,
          }}
        >
          <Typography
            sx={{
              fontSize: "12px",
              fontWeight: 600,
              color: isDarkMode ? "#FFFFFF80" : "#666666",
              mr: "8px",
            }}
          >
            Change:
          </Typography>
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 700,
              color: isPositive
                ? (isDarkMode ? "#4CAF50" : "#2E7D32")
                : (isDarkMode ? "#F44336" : "#D32F2F"),
            }}
          >
            {isPositive ? "+" : ""}{difference}M ({isPositive ? "+" : ""}{((difference / previousValue) * 100).toFixed(1)}%)
          </Typography>
        </Box>
      </Box>
    );
  }

  return null;
};

const RevenueChart = ({ isDarkMode }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart
        data={LineChartdata}
        margin={{ top: 20, right: 30, bottom: 5 }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          vertical={false}
          stroke="#E0E0E0"
        />
        <XAxis
          dataKey="month"
          tickLine={false}
          tick={{
            fill: isDarkMode ? "#FFFFFF66" : "#1C1C1C66",
            dy: 12,
            fontSize: 12,
          }}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => (value === 0 ? value : `${value}M`)}
          domain={[0, 30]}
          ticks={[0, 10, 20, 30]}
          tick={{
            fill: isDarkMode ? "#FFFFFF66" : "#1C1C1C66",
            dx: -12,
            fontSize: 12,
          }}
        />
        <Tooltip content={<CustomTooltip isDarkMode={isDarkMode} />} />

        <Line
          type="monotone"
          dataKey="currentWeek"
          stroke={isDarkMode ? "#A8C5DA" : "#000"}
          strokeWidth={3}
          dot={false}
          activeDot={{ r: 5 }}
        />
        <Line
          type="monotone"
          dataKey="previousWeek"
          stroke={isDarkMode ? "#C6C7F8" : "#8da4c9"}
          strokeWidth={3}
          dot={false}
          strokeDasharray="5 5"
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default RevenueChart;
