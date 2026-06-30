import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  Menu,
  MenuItem,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Collapse,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CloseIcon from "@mui/icons-material/Close";
import FacebookIcon from "@mui/icons-material/Facebook";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import logo from "../assets/logo.jpeg";

const TEAL = "#5499a0";
const NAV_TEXT = "#333333";
const FONT = "'Segoe UI', system-ui, sans-serif";

const homeLinks = [
  { label: "About Us", path: "/about-us" },
  { label: "Our Aim", path: "/our-aim" },
  { label: "Vision & Mission", path: "/vision-mission" },
  { label: "Governing Body", path: "/governing-body" },
  { label: "IGS HQ", path: "https://www.geosyntheticssociety.org/", target: "_blank" },
];

const membershipLinks = [
  { label: "Benefits & Fee", path: "/benefits-fee" },
  { label: "Existing Members", path: "/existing-members" },
  { label: "Join Us", path: "https://membership.geosyntheticsindia.org/" },
  { label: "Download Form", path: "https://geosyntheticsindia.org/PDF/IGS%20MEMBERSHIP%20FORM.pdf", target: "_blank" },
];

const eventsLinks = [
  { label: "Forthcoming Events", path: "/forthcoming-events" },
  { label: "Past Events", path: "/past-events" },
];

const navLinkSx = {
  color: NAV_TEXT,
  fontFamily: FONT,
  fontWeight: 500,
  fontSize: "0.88rem",
  textTransform: "none",
  px: 1.2,
  minWidth: "auto",
  borderRadius: "20px",
  "&:hover": { bgcolor: "rgba(84,153,160,0.08)", color: TEAL },
};

function NavDropdown({ label, basePath, links, anchorEl, setAnchorEl }) {
  const open = Boolean(anchorEl);
  const id = label.toLowerCase().replace(/\s/g, "-");

  const handleOpen = (e) => {
    setAnchorEl(e.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box onMouseEnter={handleOpen} onMouseLeave={handleClose}>
      <Button
        id={`${id}-btn`}
        component={Link}
        to={basePath}
        endIcon={
          <KeyboardArrowDownIcon sx={{ fontSize: 16, color: NAV_TEXT }} />
        }
        sx={navLinkSx}
      >
        {label}
      </Button>

      <Menu
        id={`${id}-menu`}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        disableScrollLock
        MenuListProps={{
          onMouseLeave: handleClose,
        }}
        sx={{
          pointerEvents: "none",
          "& .MuiPaper-root": {
            pointerEvents: "auto",
            mt: 1,
            minWidth: 200,
            borderRadius: 2,
            boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
          },
        }}
      >
        {links.map((link) => (
  <MenuItem
    key={link.path}
    component={link.target ? "a" : Link}
    href={link.target ? link.path : undefined}
    to={!link.target ? link.path : undefined}
    target={link.target}
    rel={link.target ? "noopener noreferrer" : undefined}
    onClick={handleClose}
    sx={{
      fontFamily: FONT,
      fontSize: "0.88rem",
      py: 1.2,
      "&:hover": { color: TEAL, bgcolor: "#f0f8f9" },
    }}
  >
    {link.label}
  </MenuItem>
))}
      </Menu>
    </Box>
  );
}

function NavLink({ to, label }) {
  return (
    <Button component={Link} to={to} sx={navLinkSx}>
      {label}
    </Button>
  );
}

function SocialIcon({ children }) {
  return (
    <IconButton
      size="small"
      sx={{
        bgcolor: "#f0f2f5",
        color: NAV_TEXT,
        width: 32,
        height: 32,
        "&:hover": { bgcolor: TEAL, color: "#fff" },
      }}
    >
      {children}
    </IconButton>
  );
}

function IgsLogo() {
  return (
    <Box
      component={Link}
      to="/"
      sx={{
        display: 'flex',
        alignItems: 'center',
        textDecoration: 'none',
        flexShrink: 0,
      }}
    >
      <Box
        component="img"
        src={logo}
        alt="IGS India Logo"
        sx={{
          height: { xs: 34, md: 34 },
          maxWidth: 180,
          objectFit: 'contain',
          display: 'block',
        }}
      />
    </Box>
  );
}

function Header() {
  const [homeAnchor, setHomeAnchor] = useState(null);
  const [membershipAnchor, setMembershipAnchor] = useState(null);
  const [eventsAnchor, setEventsAnchor] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileHomeOpen, setMobileHomeOpen] = useState(false);
  const [mobileMembershipOpen, setMobileMembershipOpen] = useState(false);
  const [mobileEventsOpen, setMobileEventsOpen] = useState(false);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <Box
      sx={{
        position: "fixed",
        top: { xs: 12, md: 25 },
        left: 0,
        right: 0,
        zIndex: 1100,
        px: { xs: 2, md: 3 },
        fontFamily: FONT,
      }}
    >
      <Box
        sx={{
          maxWidth: 1200,
          mx: "auto",
          bgcolor: "#fff",
          borderRadius: "50px",
          boxShadow: "0px 4px 20px rgba(0,0,0,0.12)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: { xs: 2, md: 3.5 },
          py: { xs: 1, md: 2 },
          gap: 1,
        }}
      >
        <IgsLogo />

        <Box
          sx={{
            display: { xs: "none", lg: "flex" },
            alignItems: "center",
            gap: 4,
            flex: 1,
            justifyContent: "center",
          }}
        >
          <NavDropdown
            label="Home"
            basePath="/"
            links={homeLinks}
            anchorEl={homeAnchor}
            setAnchorEl={setHomeAnchor}
          />
          <NavLink to="/journals" label="Journals" />
          <NavLink to="/publications" label="Publications" />
          <NavDropdown
            label="Membership"
            basePath="/benefits-fee"
            links={membershipLinks}
            anchorEl={membershipAnchor}
            setAnchorEl={setMembershipAnchor}
          />
          <NavDropdown
            label="Events"
            basePath="/forthcoming-events"
            links={eventsLinks}
            anchorEl={eventsAnchor}
            setAnchorEl={setEventsAnchor}
          />
          <NavLink to="/gallery" label="Gallery" />
          <NavLink to="/contact-us" label="Contact Us" />
        </Box>

        <Box
          sx={{
            display: { xs: "none", lg: "flex" },
            alignItems: "center",
            gap: 0.8,
            flexShrink: 0,
          }}
        >
          <SocialIcon>
            <FacebookIcon sx={{ fontSize: 16 }} />
          </SocialIcon>
          <SocialIcon>
            <TwitterIcon sx={{ fontSize: 16 }} />
          </SocialIcon>
          <SocialIcon>
            <LinkedInIcon sx={{ fontSize: 16 }} />
          </SocialIcon>
        </Box>

        <IconButton
          sx={{ display: { lg: "none" }, color: NAV_TEXT }}
          onClick={() => setDrawerOpen(true)}
        >
          <MenuIcon />
        </IconButton>
      </Box>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={closeDrawer}
        disableScrollLock
        PaperProps={{ sx: { width: 280 } }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            p: 2,
          }}
        >
          <IgsLogo />
          <IconButton onClick={closeDrawer}>
            <CloseIcon />
          </IconButton>
        </Box>
        <List sx={{ fontFamily: FONT }}>
          <ListItem disablePadding>
            <ListItemButton onClick={() => setMobileHomeOpen(!mobileHomeOpen)}>
              <ListItemText primary="Home" />
              {mobileHomeOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
            </ListItemButton>
          </ListItem>
          <Collapse in={mobileHomeOpen}>
            <List component="div" disablePadding>
              <ListItemButton
                component={Link}
                to="/"
                sx={{ pl: 4 }}
                onClick={closeDrawer}
              >
                <ListItemText primary="Home" />
              </ListItemButton>
              {homeLinks.map((l) => (
                <ListItemButton
                  key={l.path}
                  component={Link}
                  to={l.path}
                  sx={{ pl: 4 }}
                  onClick={closeDrawer}
                >
                  <ListItemText primary={l.label} />
                </ListItemButton>
              ))}
            </List>
          </Collapse>
          <ListItemButton component={Link} to="/journals" onClick={closeDrawer}>
            <ListItemText primary="Journals" />
          </ListItemButton>
          <ListItemButton
            component={Link}
            to="/publications"
            onClick={closeDrawer}
          >
            <ListItemText primary="Publications" />
          </ListItemButton>
          <ListItem disablePadding>
            <ListItemButton
              onClick={() => setMobileMembershipOpen(!mobileMembershipOpen)}
            >
              <ListItemText primary="Membership" />
              {mobileMembershipOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
            </ListItemButton>
          </ListItem>
          <Collapse in={mobileMembershipOpen}>
            <List component="div" disablePadding>
              <ListItemButton
                component={Link}
                to="/benefits-fee"
                sx={{ pl: 4 }}
                onClick={closeDrawer}
              >
                <ListItemText primary="Membership" />
              </ListItemButton>
              {membershipLinks.map((l) => (
  <ListItemButton
    key={l.path}
    component={l.target ? "a" : Link}
    href={l.target ? l.path : undefined}
    to={!l.target ? l.path : undefined}
    target={l.target}
    rel={l.target ? "noopener noreferrer" : undefined}
    sx={{ pl: 4 }}
    onClick={closeDrawer}
  >
    <ListItemText primary={l.label} />
  </ListItemButton>
))}
            </List>
          </Collapse>
          <ListItem disablePadding>
            <ListItemButton
              onClick={() => setMobileEventsOpen(!mobileEventsOpen)}
            >
              <ListItemText primary="Events" />
              {mobileEventsOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
            </ListItemButton>
          </ListItem>
          <Collapse in={mobileEventsOpen}>
            <List component="div" disablePadding>
              <ListItemButton
                component={Link}
                to="/forthcoming-events"
                sx={{ pl: 4 }}
                onClick={closeDrawer}
              >
                <ListItemText primary="Events" />
              </ListItemButton>
              {eventsLinks.map((l) => (
                <ListItemButton
                  key={l.path}
                  component={Link}
                  to={l.path}
                  sx={{ pl: 4 }}
                  onClick={closeDrawer}
                >
                  <ListItemText primary={l.label} />
                </ListItemButton>
              ))}
            </List>
          </Collapse>
          <ListItemButton component={Link} to="/gallery" onClick={closeDrawer}>
            <ListItemText primary="Gallery" />
          </ListItemButton>
          <ListItemButton
            component={Link}
            to="/contact-us"
            onClick={closeDrawer}
          >
            <ListItemText primary="Contact Us" />
          </ListItemButton>
        </List>
      </Drawer>
    </Box>
  );
}

export default Header;
