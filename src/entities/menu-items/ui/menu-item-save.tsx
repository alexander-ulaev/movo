import { FC, memo } from "react";

import SaveIcon from '@mui/icons-material/Save';
import { ListItemIcon, ListItemText } from "@mui/material";
import MenuItem from "@mui/material/MenuItem";

type Props = { onClick: () => void };

export const MenuItemSave: FC<Props> = memo(({ onClick }) => {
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
        <SaveIcon fontSize="small" />
      </ListItemIcon>
      <ListItemText
        primary="Сохранить"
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
