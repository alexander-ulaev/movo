import { createTheme } from "@mui/material"

export const useMuiTheme = () => {
    return createTheme({
        palette: {
            primary: {
                main: '#2563eb',
                light: '#60a5fa',
                dark: '#1d4ed8',
            },
            secondary: {
                main: '#06b6d4',
                light: '#22d3ee',
                dark: '#0891b2',
            },
            success: {
                main: '#10b981',
                light: '#6ee7b7',
                dark: '#059669',
            },
            error: {
                main: '#ef4444',
                light: '#f87171',
                dark: '#dc2626',
            },
            background: {
                default: '#f8fafc',
                paper: '#ffffff',
            },
            text: {
                primary: '#1e293b',
                secondary: '#64748b',
            },
        },
        typography: {
            fontFamily: '"Inter", "Segoe UI", "Helvetica Neue", sans-serif',
            h5: {
                fontWeight: 700,
                fontSize: '1.5rem',
                letterSpacing: '-0.01em',
            },
            h6: {
                fontWeight: 600,
                fontSize: '1.1rem',
            },
            body1: {
                fontSize: '0.95rem',
                lineHeight: 1.6,
            },
            body2: {
                fontSize: '0.875rem',
                lineHeight: 1.5,
            },
        },
        components: {
            MuiAppBar: {
                styleOverrides: {
                    root: {
                        backgroundColor: '#ffffff',
                        color: '#1e293b',
                        boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)',
                    },
                },
            },
            MuiBottomNavigation: {
                styleOverrides: {
                    root: {
                        backgroundColor: '#ffffff',
                        borderTop: '1px solid #e2e8f0',
                        boxShadow: '0 -1px 3px 0 rgb(0 0 0 / 0.1)',
                    },
                },
            },
            MuiBottomNavigationAction: {
                styleOverrides: {
                    root: {
                        color: '#94a3b8',
                        '&.Mui-selected': {
                            color: '#2563eb',
                            fontWeight: 600,
                        },
                    },
                },
            },
            MuiMenuItem: {
                styleOverrides: {
                    root: {
                        '&:hover': {
                            backgroundColor: '#f1f5f9',
                        },
                        '&.Mui-selected': {
                            backgroundColor: '#eff6ff',
                            '&:hover': {
                                backgroundColor: '#dbeafe',
                            },
                        },
                    },
                },
            },
            MuiListItemText: {
                styleOverrides: {
                    primary: {
                        fontWeight: 500,
                        color: '#1e293b',
                    },
                },
            },
            MuiIconButton: {
                styleOverrides: {
                    root: {
                        '&:hover': {
                            backgroundColor: '#f1f5f9',
                        },
                    },
                },
            },
        },
    });
}
