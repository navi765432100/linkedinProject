"use client";

import {
  Box,
  Card,
  CardContent,
  Avatar,
  Typography,
  Divider,
} from "@mui/material";
import PeopleIcon from "@mui/icons-material/People";
import MessageIcon from "@mui/icons-material/Message";
import NotificationsIcon from "@mui/icons-material/Notifications";
import BookmarkIcon from "@mui/icons-material/Bookmark";

export default function LeftSidebar() {
  return (
    <>
      <Box sx={{ height: 60, bgcolor: "#0a66c2" }}></Box>
      <Card sx={{ mb: 1 }}>
        <CardContent sx={{ textAlign: "center" }}>
          <Avatar sx={{ width: 70, height: 70, mx: "auto", mt: -1 }}>N</Avatar>

          <Typography variant="h6" mt={1} fontWeight={600}>
            Navjot Kaur
          </Typography>
          <Typography variant="body2" color="text.primary">
            Frontend Web Developer
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Sahibzada Ajit Singh Nagar, Punjab
          </Typography>
          <Typography variant="body2" color="text.primary" mt={1}>
            Capanicus
          </Typography>
        </CardContent>
      </Card>
      <Divider />
      <Card sx={{ mb: 1, borderRadius: 3, boxShadow: "0 0 5px #eee" }}>
        <CardContent sx={{ py: 1.5 }}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            sx={{ mb: 1 }}
          >
            <Typography variant="body2" sx={{ fontWeight: 550, mt: 0.5 }}>
              Profile viewers
            </Typography>

            <Typography
              variant="body2"
              color="info.main"
              sx={{ fontWeight: 600, cursor: "pointer" }}
            >
              206
            </Typography>
          </Box>

          <Typography variant="body2" sx={{ fontWeight: 550, mt: 0.5 }}>
            View all analytics
          </Typography>
        </CardContent>
      </Card>

      <Divider />
      <Card sx={{ mb: 1 }}>
        <CardContent>
          <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
            <BookmarkIcon fontSize="small" sx={{ mr: 1 }} />
            <Typography variant="body2">Saved items</Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
            <PeopleIcon fontSize="small" sx={{ mr: 1 }} />
            <Typography variant="body2">Groups</Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
            <MessageIcon fontSize="small" sx={{ mr: 1 }} />
            <Typography variant="body2">Newsletters</Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
            <NotificationsIcon fontSize="small" sx={{ mr: 1 }} />
            <Typography variant="body2">Events</Typography>
          </Box>
        </CardContent>
      </Card>
    </>
  );
}
