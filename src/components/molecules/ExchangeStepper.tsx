import { Box, Paper, Typography } from "@mui/material";

interface ExchangeStepperProps {
  activeStep: 1 | 2 | 3;
}

const STEPS = [
  { id: 1, label: "Exchange" },
  { id: 2, label: "Confirm" },
  { id: 3, label: "Complete" },
] as const;

export const ExchangeStepper = ({ activeStep }: ExchangeStepperProps) => {
  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        maxWidth: "1140px",
        maxHeight: { xs: "none", sm: "90px" },
        mx: "auto",
        mb: { xs: 3, sm: 5 },
        py: { xs: 1.75, sm: 3 },
        px: { xs: 1.5, sm: 4 },
        borderRadius: { xs: "18px", sm: "30px" },
        bgcolor: "#2A3342",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: { xs: 1, sm: 4 },
      }}
    >
      {STEPS.map((step, index) => {
        const isActive = step.id <= activeStep;

        return (
          <Box
            key={step.id}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 1, sm: 3 },
            }}
          >
            {/* دایره شماره + اسم مرحله */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: { xs: 0.75, sm: 1.5 },
              }}
            >
              <Box
                sx={{
                  width: { xs: 24, sm: 28 },
                  height: { xs: 24, sm: 28 },
                  borderRadius: "50%",
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: { xs: "0.75rem", sm: "0.875rem" },
                  fontWeight: 700,
                  bgcolor: isActive ? "#40A578" : "#4A5568",
                  color: "#FFFFFF",
                  boxShadow: isActive
                    ? "0px 0px 12px rgba(64, 165, 120, 0.7)"
                    : "none",
                }}
              >
                {step.id}
              </Box>
              <Typography
                variant="body2"
                sx={{
                  fontSize: { xs: "0.72rem", sm: "0.875rem" },
                  fontWeight: isActive ? 700 : 400,
                  color: isActive ? "#40A578" : "#718096",
                  whiteSpace: "nowrap",
                }}
              >
                {step.label}
              </Typography>
            </Box>

            {/* خط افقی بین مراحل */}
            {index < STEPS.length - 1 && (
              <Box
                sx={{
                  width: { xs: 12, sm: 80 },
                  height: "1px",
                  bgcolor: "#4A5568",
                  flexShrink: 0,
                }}
              />
            )}
          </Box>
        );
      })}
    </Paper>
  );
};
