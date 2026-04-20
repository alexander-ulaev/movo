import { FC, memo, useCallback, useEffect, useState } from "react";

import styled from "@emotion/styled";
import DeleteIcon from "@mui/icons-material/Delete";
import ShareIcon from "@mui/icons-material/Share";
import { ListItemText, MenuItem, MenuList, Typography, Box } from "@mui/material";
import { IconButton } from "@mui/material";

import {
  deleteFileFromOPFS,
  listFilesInOPFS,
  readFileFromOPFS,
  shareFileFromOPFS,
} from "@/shared/utils";

const Root = styled.div`
  width: 100%;
  background: #ffffff;
  border-top: 1px solid #e2e8f0;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);
  margin-bottom: 56px;
  overflow-y: auto;
  max-height: 40vh;
`;

const Header = styled.div`
  padding: 12px 16px;
  border-bottom: 1px solid #e2e8f0;
  background: #f8fafc;
  position: sticky;
  top: 0;
  z-index: 1;
`;

const EmptyState = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 16px;
  color: #94a3b8;
  font-size: 0.95rem;
  text-align: center;
`;

const FileItem = styled(MenuItem)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px !important;
  border-bottom: 1px solid #f1f5f9;
  gap: 8px;

  &:hover {
    background-color: #f1f5f9;
  }

  .file-name {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .actions {
    display: flex;
    gap: 4px;
    flex-shrink: 0;
  }
`;

type Props = {
  onChange: (gpx: string) => void;
};

export const ListFiles: FC<Props> = memo(({ onChange }) => {
  const [listFiles, setListFiles] = useState<string[]>([]);

  const refreshList = useCallback(() => {
    listFilesInOPFS().then((result) => {
      setListFiles(result);
      console.log("result", result);
    });
  }, []);

  useEffect(() => {
    refreshList();
  }, [refreshList]);

  const onFileClick = useCallback((fileName: string) => {
    readFileFromOPFS(fileName).then((result) => {
      onChange(result as string);
    });
  }, []);

  const onClickShare = useCallback((fileName: string) => {
    shareFileFromOPFS(fileName);
  }, []);

  const onClickDelete = useCallback(
    (fileName: string) => {
      deleteFileFromOPFS(fileName);
      refreshList();
    },
    [refreshList]
  );

  return (
    <Root>
      <Header>
        <Typography
          variant="body2"
          sx={{
            fontWeight: 600,
            color: "#64748b",
            textTransform: "uppercase",
            fontSize: "0.75rem",
            letterSpacing: "0.05em",
          }}
        >
          Маршруты ({listFiles.length})
        </Typography>
      </Header>
      {listFiles.length === 0 && (
        <EmptyState>
          <Box>
            <Typography variant="body2" sx={{ color: "#94a3b8" }}>
              Нет сохранённых маршрутов
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: "#cbd5e1",
                display: "block",
                mt: 0.5,
              }}
            >
              Создайте новый маршрут чтобы начать
            </Typography>
          </Box>
        </EmptyState>
      )}
      <MenuList sx={{ p: 0 }}>
        {listFiles.map((fileName) => (
          <FileItem
            key={`list-files-${fileName}`}
            onClick={() => onFileClick(fileName)}
          >
            <ListItemText
              className="file-name"
              primary={fileName}
              primaryTypographyProps={{
                sx: {
                  fontWeight: 500,
                  fontSize: "0.95rem",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                },
              }}
            />
            <Box className="actions">
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  onClickShare(fileName);
                }}
                sx={{
                  color: "#06b6d4",
                  "&:hover": {
                    backgroundColor: "#cffafe",
                  },
                }}
              >
                <ShareIcon fontSize="small" />
              </IconButton>
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  onClickDelete(fileName);
                }}
                sx={{
                  color: "#ef4444",
                  "&:hover": {
                    backgroundColor: "#fee2e2",
                  },
                }}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Box>
          </FileItem>
        ))}
      </MenuList>
    </Root>
  );
});
