"use client";

import { Card, CardContent, Typography } from "@mui/material";

export default function RightSidebar() {
  return (
    <>
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6" mb={1} fontWeight={600}>
            LinkedIn News
          </Typography>

          <Typography variant="body2">✔ H-1B approvals jump</Typography>
          <Typography variant="body2">✔ Rupee falls to record low</Typography>
          <Typography variant="body2">✔ Silver surges globally</Typography>
          <Typography variant="body2">✔ Co-working goes mainstream</Typography>

          <Typography mt={2} color="primary" variant="body2">
            Show more
          </Typography>
        </CardContent>
      </Card>

      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6" mb={1} fontWeight={600}>
            Jobs for you
          </Typography>

          <Typography variant="body2">React Developer - India</Typography>
          <Typography variant="body2">UI/UX Designer - India</Typography>
          <Typography variant="body2">Backend Engineer - India</Typography>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="body2">About</Typography>
          <Typography variant="body2">Help Center</Typography>
          <Typography variant="body2">Privacy</Typography>
          <Typography variant="body2">Ad Choices</Typography>
          <Typography variant="body2">© 2025 LinkedIn</Typography>
        </CardContent>
      </Card>
    </>
  );
}
