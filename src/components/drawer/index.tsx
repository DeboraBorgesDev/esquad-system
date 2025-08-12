import React, { useState, type JSX } from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Collapse,
  Typography,
  Box,
  useTheme,
  useMediaQuery,
  IconButton,
} from "@mui/material";
import { ExpandLess, ExpandMore, Menu } from "@mui/icons-material";
import { Link, useLocation } from "react-router-dom";

interface NestedItem {
  label: string;
  link: string;
  icon: JSX.Element;
}

interface DrawerItem {
  label: string;
  link?: string;
  icon: JSX.Element;
  onClick?: () => void;
  open?: boolean;
  nestedItems?: NestedItem[];
}

interface ResponsiveDrawerProps {
  items: DrawerItem[];
}

const drawerWidth = 240;
const drawerMobileWidth = 60;

const ResponsiveDrawer: React.FC<ResponsiveDrawerProps> = ({ items }) => {
  const theme = useTheme();
  const isSmUp = useMediaQuery(theme.breakpoints.up("sm"));
  const { pathname } = useLocation();

  // Controle do drawer aberto/fechado no mobile
  const [mobileOpen, setMobileOpen] = useState(false);

  // Controle de quais menus estão abertos (nested)
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const handleToggleNested = (label: string) => {
    setOpenItems((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  // Link customizado para integração com react-router-dom e TS
  const CustomLink = React.forwardRef<
    HTMLAnchorElement,
    React.ComponentProps<typeof Link>
  >((props, ref) => <Link role="button" ref={ref} {...props} />);

  // Função para fechar drawer mobile
  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // Conteúdo do drawer
  const drawerContent = (
    <Box
      sx={{
        width: isSmUp ? drawerWidth : drawerMobileWidth,
        bgcolor: theme.palette.primary.main,
        height: "100%",
        color: theme.palette.secondary.main,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box sx={{ p: 2, textAlign: "center" }}>
       <Typography
                   component="span"
                   sx={{
                     bgcolor: "#00648C", 
                     color: "white",
                     fontSize: 20,
                     py: 0.5,
                     px: 0.5,
                     marginLeft: 2,
                     fontFamily: "Arial, sans-serif",
                   }}
                 >
                   ESQUAD
                 </Typography>
                 <Typography
                   component="span"
                   sx={{
                     bgcolor: "white",
                     color: "#00648C", 
                     fontSize: 20,
                     py: 0.5,
                     px: 0.5,
                     fontFamily: "Arial, sans-serif",
                   }}
                 >
                   SYSTEM
                 </Typography>
      </Box>

      <List sx={{ flexGrow: 1 }}>
        {items.map((item) => {
          const isActive = item.link === pathname;
          const isNestedOpen = openItems[item.label] ?? item.open ?? false;

          return (
            <Box key={item.label}>
              <ListItem
                component={item.link ? CustomLink : "div"}
                {...(item.link ? { to: item.link } : {})} // só passa 'to' se link existir
                onClick={
                  item.nestedItems
                    ? () => handleToggleNested(item.label)
                    : item.onClick
                }
                sx={{
                  bgcolor:
                    item.link === pathname
                      ? theme.palette.secondary.main
                      : "transparent",
                  "&:hover": {
                    bgcolor: theme.palette.secondary.main,
                  },
                  px: isSmUp ? 2 : 1,
                  borderLeft:
                    item.link === pathname
                      ? `4px solid ${theme.palette.secondary.main}`
                      : "4px solid transparent",
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 50,
                    color: theme.palette.background.default,
                  }}
                >
                  {item.icon}
                </ListItemIcon>

                {isSmUp && <ListItemText primary={item.label}   primaryTypographyProps={{ sx: { color: theme.palette.background.default } }}  />}

                {item.nestedItems &&
                  (isNestedOpen ? <ExpandLess /> : <ExpandMore />)}
              </ListItem>

              {item.nestedItems && (
                <Collapse in={isNestedOpen} timeout="auto" unmountOnExit>
                  <List component="div" disablePadding>
                    {item.nestedItems.map((nestedItem) => {
                      const isNestedActive = nestedItem.link === pathname;
                      return (
                        <ListItem
                          component={item.link ? CustomLink : "div"}
                          {...(item.link ? { to: item.link } : {})} // só passa 'to' se link existir
                          onClick={
                            item.nestedItems
                              ? () => handleToggleNested(item.label)
                              : item.onClick
                          }
                          sx={{
                            bgcolor:
                              item.link === pathname
                                ? theme.palette.secondary.main
                                : "transparent",
                            "&:hover": {
                              bgcolor: theme.palette.secondary.main,
                            },
                            px: isSmUp ? 2 : 1,
                            borderLeft:
                              item.link === pathname
                                ? `4px solid ${theme.palette.secondary.main}`
                                : "4px solid transparent",
                          }}
                        >
                          <ListItemIcon
                            sx={{ color: theme.palette.background.default }}
                          >
                            {nestedItem.icon}
                          </ListItemIcon>
                          <ListItemText primary={nestedItem.label}    primaryTypographyProps={{ sx: { color: theme.palette.background.default } }} />
                        </ListItem>
                      );
                    })}
                  </List>
                </Collapse>
              )}
            </Box>
          );
        })}
      </List>
    </Box>
  );

  return (
    <>
      {/* Botão para abrir/fechar drawer no mobile */}
      {!isSmUp && (
        <IconButton
          onClick={handleDrawerToggle}
          sx={{
            position: "fixed",
            color: theme.palette.background.default,
            top: 8,
            left: 8,
            zIndex: theme.zIndex.drawer + 1,
          }}
          size="large"
        >
          <Menu sx={{ color: theme.palette.primary.main }} />
        </IconButton>
      )}

      {/* Drawer */}
      <Drawer
        variant={isSmUp ? "permanent" : "temporary"}
        open={isSmUp ? true : mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Melhor performance no mobile
        }}
        sx={{
          "& .MuiDrawer-paper": {
            width: isSmUp ? drawerWidth : drawerMobileWidth,
            boxSizing: "border-box",
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

export default ResponsiveDrawer;
