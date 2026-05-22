import { FC, memo } from "react";

import StopIcon from "@mui/icons-material/Stop";
import { ListItemIcon, ListItemText } from "@mui/material";
import MenuItem from "@mui/material/MenuItem";

type Props = { onClick: () => void };

export const MenuItemRecordStop: FC<Props> = memo(({ onClick }) => {
  return (
    <MenuItem
      onClick={onClick}
      sx={{
        py: 1.5,
        px: 2,
        backgroundColor: "#eff6ff",
        border: "1px solid #bfdbfe",
        borderRadius: 1,
        mx: 1,
        mb: 1,
        "&:hover": {
          backgroundColor: "#dbeafe",
        },
      }}
    >
      <ListItemIcon sx={{ color: "#2563eb" }}>
        <StopIcon fontSize="small" />
      </ListItemIcon>
      <ListItemText
        primary="Остановить"
        primaryTypographyProps={{
          sx: {
            fontWeight: 600,
            color: "#2563eb",
          },
        }}
      />
    </MenuItem>
  );
});
