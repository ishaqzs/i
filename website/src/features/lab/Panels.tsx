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
        // position: "sticky",
        // top: "56px",
        // zIndex: 1000,
        backgroundColor: theme.palette.background.default,
        pt: 1,
        borderBottom: 1,
        borderColor: theme.palette.divider,
        // overflowX: "auto",
      }}
    >
      <Box sx={{ maxWidth: "100%" }}>
        <GlyphPanel />
      </Box>
    </Box>
  );
};
