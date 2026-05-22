import { FC, memo } from "react";

import { TextField } from "@mui/material";
import MenuItem from "@mui/material/MenuItem";

type Props = {
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  value: string | null;
  label: string;
  placeholder?: string;
};

export const MenuItemTextField: FC<Props> = memo(
  ({ onChange, value, label, placeholder }) => {
    return (
      <MenuItem
        sx={{
          py: 2,
          px: 2,
        }}
      >
        <TextField
          fullWidth
          id="outlined-basic"
          label={label}
          variant="outlined"
          color="primary"
          onChange={onChange}
          value={value}
          placeholder={placeholder}
          sx={{
            "& .MuiOutlinedInput-root": {
              backgroundColor: "#f8fafc",
              "& fieldset": {
                borderColor: "#e2e8f0",
              },
              "&:hover fieldset": {
                borderColor: "#cbd5e1",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#2563eb",
              },
            },
            "& .MuiInputBase-input": {
              color: "#1e293b",
            },
          }}
        />
      </MenuItem>
    );
  }
);
