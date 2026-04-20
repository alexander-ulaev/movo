import { FC, memo } from "react";

import CancelIcon from "@mui/icons-material/Cancel";
import { ListItemIcon, ListItemText } from "@mui/material";
import MenuItem from "@mui/material/MenuItem";

type Props = { onClick: () => void };

export const MenuItemCancel: FC<Props> = memo(({ onClick }) => {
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
        <CancelIcon fontSize="small" />
      </ListItemIcon>
      <ListItemText
        primary="Отмена"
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
