import { FC } from "react";
import Box from "@mui/material/Box";
import { useTheme } from "@mui/material/styles";

import { GlyphPanel } from "./GlyphPanel";

export const Panels: FC = () => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        flexWrap: "wrap",
        backgroundColor: theme.palette.background.default,
        pt: 1,
        borderBottom: 1,
        borderColor: theme.palette.divider,
      }}
    >
      <Box sx={{ maxWidth: "100%" }}>
        <GlyphPanel />
      </Box>
    </Box>
  );
};
