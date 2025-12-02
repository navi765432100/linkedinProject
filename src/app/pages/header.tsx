"use client";

import { AppBar, Toolbar, Box, InputBase, Avatar } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import HomeIcon from "@mui/icons-material/Home";
import MessageIcon from "@mui/icons-material/Message";
import NotificationsIcon from "@mui/icons-material/Notifications";
import WorkIcon from "@mui/icons-material/Work";
import PeopleIcon from "@mui/icons-material/People";

export default function Header() {
  return (
    <AppBar position="sticky" color="inherit" elevation={1} sx={{ py: 1 }}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Box display="flex" alignItems="center" gap={2}>
          <Avatar src="/linkedin.png" sx={{ width: 30, height: 30 }} />

          <Box
            sx={{
              bgcolor: "rgb(255,255,255)",
              px: 2,
              py: 0.5,
              borderRadius: 5,
              display: "flex",
              border: "1px solid lightgray",
              alignItems: "center",
            }}
          >
            <SearchIcon fontSize="small" />
            <InputBase placeholder="Search" sx={{ ml: 1 }} />
          </Box>
        </Box>

        <Box display="flex" alignItems="center" gap={4}>
          <Box
            sx={{
              borderBottom: "3px solid #212121",
              pb: 0.5,
            }}
          >
            <HomeIcon sx={{ color: "#212121" }} />
          </Box>

          <PeopleIcon />
          <WorkIcon />
          <MessageIcon />
          <NotificationsIcon />
          <Avatar sx={{ width: 30, height: 30 }}>N</Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
