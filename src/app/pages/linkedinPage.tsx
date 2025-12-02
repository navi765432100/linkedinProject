import { Box } from "@mui/material";
import { Grid } from "@mui/material";
import Header from "./header";
import LeftSidebar from "./leftSidebar";
import Feed from "./feed";
import RightSidebar from "./rightSidebar";

export default function LinkedInHome() {
  return (
    <Box sx={{ bgcolor: "#f3f2ef", minHeight: "100vh" }}>
      <Header />

      <Grid container spacing={2} sx={{ mt: 2, px: 2 }}>
        <Grid xs={12} md={3}>
          <LeftSidebar />
        </Grid>

        <Grid xs={12} md={6}>
          <Feed />
        </Grid>

        <Grid xs={12} md={3}>
          <RightSidebar />
        </Grid>
      </Grid>
    </Box>
  );
}
