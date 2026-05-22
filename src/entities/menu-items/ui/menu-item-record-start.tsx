import { FC, memo } from "react";

import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import { ListItemIcon, ListItemText } from "@mui/material";
import MenuItem from "@mui/material/MenuItem";

type Props = { onClick: () => void };

export const MenuItemRecordStart: FC<Props> = memo(({ onClick }) => {
  return (
    <MenuItem
      onClick={onClick}
      sx={{
        py: 1.5,
        px: 2,
        backgroundColor: "#fef2f2",
        border: "1px solid #fee2e2",
        borderRadius: 1,
        mx: 1,
        mb: 1,
        "&:hover": {
          backgroundColor: "#fecaca",
        },
      }}
    >
      <ListItemIcon sx={{ color: "#ef4444" }}>
        <FiberManualRecordIcon fontSize="small" />
      </ListItemIcon>
      <ListItemText
        primary="Начать запись"
        primaryTypographyProps={{
          sx: {
            fontWeight: 600,
            color: "#ef4444",
          },
        }}
      />
    </MenuItem>
  );
});
