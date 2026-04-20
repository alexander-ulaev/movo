import { FC, memo, useCallback, useRef } from "react";

import styled from "@emotion/styled";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import { ListItemIcon, ListItemText, MenuItem } from "@mui/material";

const HiddenInput = styled.input`
  display: none;
`;

const StyledMenuItem = styled(MenuItem)`
  py: 1.5 !important;
  px: 2 !important;
  background-color: #f0f9ff !important;
  border: 1px dashed #7dd3fc !important;
  border-radius: 8px !important;
  mx: 1 !important;
  mb: 1 !important;

  &:hover {
    background-color: #e0f2fe !important;
  }
`;

type Props = {
  onChangeGpx: (gpx: string, fileName: string) => void;
};

export const MenuItemUploadGpx: FC<Props> = memo(({ onChangeGpx }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const onUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const { target } = event;

    if (target.files) {
      const file = target.files[0];
      const reader = new FileReader();
      reader.readAsText(file);

      reader.onloadend = () => {
        onChangeGpx(reader.result as string, file.name);
      };
    }
  }, []);

  return (
    <StyledMenuItem
      onClick={() => {
        inputRef.current?.click();
      }}
      sx={{
        py: 1.5,
        px: 2,
        backgroundColor: "#f0f9ff",
        border: "1px dashed #7dd3fc",
        borderRadius: 1,
        mx: 1,
        mb: 1,
        "&:hover": {
          backgroundColor: "#e0f2fe",
        },
      }}
    >
      <ListItemIcon sx={{ color: "#06b6d4" }}>
        <FileUploadIcon fontSize="small" />
      </ListItemIcon>
      <ListItemText
        primary="Загрузить GPX файл"
        primaryTypographyProps={{
          sx: {
            fontWeight: 600,
            color: "#06b6d4",
          },
        }}
      />
      <HiddenInput
        ref={inputRef}
        type="file"
        accept=".gpx"
        onChange={onUpload}
      />
    </StyledMenuItem>
  );
});
