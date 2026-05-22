import { useNavigate, useRouterState } from "@tanstack/react-router";

import CreateIcon from "@mui/icons-material/Create";
import RouteIcon from "@mui/icons-material/Route";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import { BottomNavigationAction } from "@mui/material";
import BottomNavigation from "@mui/material/BottomNavigation";
import styled from "@emotion/styled";

const StyledBottomNavigation = styled(BottomNavigation)`
  width: 100%;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 100;
`;

export const Menu = () => {
  const navigate = useNavigate();
  const router = useRouterState();

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    navigate({ to: newValue });
  };

  return (
    <StyledBottomNavigation
      value={router.location.pathname}
      onChange={handleChange}
      sx={{
        backgroundColor: "#ffffff",
        borderTop: "1px solid #e2e8f0",
        boxShadow: "0 -1px 3px 0 rgb(0 0 0 / 0.1)",
      }}
    >
      <BottomNavigationAction
        label="Маршруты"
        value="/"
        icon={<RouteIcon />}
        sx={{
          color: "#94a3b8",
          "&.Mui-selected": {
            color: "#2563eb",
            fontWeight: 600,
          },
        }}
      />
      <BottomNavigationAction
        label="Создать"
        value="/create"
        icon={<CreateIcon />}
        sx={{
          color: "#94a3b8",
          "&.Mui-selected": {
            color: "#2563eb",
            fontWeight: 600,
          },
        }}
      />
      <BottomNavigationAction
        label="Запись"
        value="/record"
        icon={<FiberManualRecordIcon />}
        sx={{
          color: "#94a3b8",
          "&.Mui-selected": {
            color: "#ef4444",
            fontWeight: 600,
          },
        }}
      />
    </StyledBottomNavigation>
  );
};
