"use client";

import {
  Card,
  CardContent,
  Avatar,
  Typography,
  TextField,
  Button,
  Box,
} from "@mui/material";

export default function Feed() {
  return (
    <>
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Box display="flex" gap={2}>
            <Avatar>N</Avatar>

            <TextField
              placeholder="Start a post"
              size="small"
              fullWidth
              sx={{
                "& .MuiInputBase-input::placeholder": {
                  fontSize: "14px",
                  opacity: 1,
                },
                "& .MuiOutlinedInput-root": {
                  borderRadius: "30px",
                },
              }}
            />

            <Button variant="contained">Post</Button>
          </Box>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Box display="flex" gap={2} mb={1}>
            <Avatar>S</Avatar>
            <Box>
              <Typography variant="subtitle1">Suneha Mahajan</Typography>
              <Typography variant="body2" color="text.secondary">
                Career Coach | Guiding Job Seekers to Success 🎯 | 📢 Daily Job
                Alert • 2h
              </Typography>
            </Box>
          </Box>

          <Typography mt={2}>
            Learning composition & accessibility today. Such a great progress!
          </Typography>
          <Typography mt={1}>
            🚀 We’re &nbsp;
            <Typography component="span" color="info.main">
              #Hiring
            </Typography>{" "}
            – Software Frontend Developer 🚀
          </Typography>

          <Typography mt={1}>
            Are you passionate about creating stunning user interfaces and
            bringing ideas to life through code?
          </Typography>

          <Typography mt={1}>
            Join our dynamic team at Maylancer Techios and be part of innovative
            projects that make an impact!
          </Typography>
          <Typography mt={2}>Skills Required:</Typography>
          <Box>
            <Typography variant="body2">HTML, CSS, JavaScript</Typography>
            <Typography variant="body2">React.js / Angular / Vue.js</Typography>
            <Typography variant="body2">Responsive Web Design</Typography>
            <Typography variant="body2">
              API Integration & Basic UI/UX Understanding
            </Typography>
          </Box>

          <Typography variant="body2" mt={2}>
            📩 Send your CV to hr@maylancertechios.com
          </Typography>

          <Typography variant="body2" mt={2}>
            📞 Contact: +91 90259 24325 🌐 Visit us: www.maylancertechios.com
          </Typography>

          <Box mt={2} display="flex" justifyContent="space-around">
            <Typography variant="body2">Like</Typography>
            <Typography variant="body2">Comment</Typography>
            <Typography variant="body2">Repost</Typography>
            <Typography variant="body2">Send</Typography>
          </Box>
        </CardContent>
      </Card>
    </>
  );
}
