import React, { useState } from "react";
import {
  Typography,
  Box,
  Stack,
  Card,
  CardContent,
  Chip,
  Tabs,
  Tab,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
  Link,
} from "@mui/material";

import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import ForumIcon from "@mui/icons-material/Forum";
import GitHubIcon from "@mui/icons-material/GitHub";
import ChatIcon from "@mui/icons-material/Chat";
import ExploreIcon from "@mui/icons-material/Explore";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import AppLayout from "../layout/AppLayout";

const Community: React.FC = () => {
  const [tab, setTab] =
    useState<"channels" | "involvement" | "growth">("channels");

  return (
    <AppLayout>
      <Box sx={{ px: { xs: 2, md: 4 }, pb: 6 }}>
        {/* =======================================================
           HERO SECTION
        ======================================================== */}
        <Box
          sx={{
            py: { xs: 5, md: 7 },
            mb: 6,
            borderRadius: 3,
            px: { xs: 3, md: 5 },
            background:
              "linear-gradient(135deg, rgba(232,106,56,0.22), rgba(17,18,20,0.98))",
          }}
        >
          <Stack direction="row" spacing={1.5} alignItems="center" mb={2}>
            <PeopleAltIcon color="primary" fontSize="small" />
            <Chip
              label="Community & collaboration"
              size="small"
              sx={{
                borderRadius: 999,
                bgcolor: "rgba(0,0,0,0.35)",
                border: "1px solid rgba(255,255,255,0.2)",
                fontSize: "0.7rem",
              }}
            />
          </Stack>

          <Stack spacing={3}>
            <Typography variant="h3" sx={{ fontWeight: 600 }}>
              The <Box component="span" sx={{ color: "primary.main" }}>Pyrrha Community</Box>
            </Typography>

            <Typography variant="body1" color="text.secondary">
              Pyrrha grows only through a healthy community of miners,
              developers, node operators, and curious explorers. This page lists
              how to get involved and where to follow the project.
            </Typography>

            {/* Feature Cards */}
            <Stack
              direction={{ xs: "column", md: "row" }}
              spacing={2}
              sx={{ mt: 1 }}
            >
              <Card elevation={0} sx={{ flex: 1 }}>
                <CardContent>
                  <Stack direction="row" spacing={2}>
                    <ForumIcon color="primary" />
                    <Box>
                      <Typography variant="subtitle1">Open discussions</Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        Community channels will include Discord/Matrix, forums,
                        and collaborative boards.
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>

              <Card elevation={0} sx={{ flex: 1 }}>
                <CardContent>
                  <Stack direction="row" spacing={2}>
                    <GitHubIcon color="secondary" />
                    <Box>
                      <Typography variant="subtitle1">Transparent development</Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        All development lives in public GitHub repositories,
                        open for discussion and review.
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>

              <Card elevation={0} sx={{ flex: 1 }}>
                <CardContent>
                  <Stack direction="row" spacing={2}>
                    <ExploreIcon color="primary" />
                    <Box>
                      <Typography variant="subtitle1">Grassroots growth</Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        Pyrrha expands from devnet experiments, solo miners,
                        and community initiatives.
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Stack>
          </Stack>
        </Box>

        {/* =======================================================
           TABS SECTION
        ======================================================== */}
        <Box
          sx={{
            mb: 6,
            borderRadius: 3,
            bgcolor: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.05)",
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              px: 3,
              pt: 2,
            }}
          >
            <Typography variant="h6" sx={{ mb: 1 }}>
              Community channels & involvement
            </Typography>

            <Tabs
              value={tab}
              onChange={(_, v) => setTab(v)}
              textColor="inherit"
              indicatorColor="primary"
            >
              <Tab
                value="channels"
                label="Channels"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
              <Tab
                value="involvement"
                label="How to help"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
              <Tab
                value="growth"
                label="Growth roadmap"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
            </Tabs>
          </Box>

          <Box sx={{ p: 3 }}>
            {/* ========== TAB: CHANNELS ========== */}
            {tab === "channels" && (
              <Stack spacing={3}>
                <Typography variant="subtitle1" gutterBottom>
                  Communication channels (initial draft)
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                  • Discord or Matrix for real-time collaboration <br />
                  • Forum / discussion boards for long-form topics <br />
                  • Social updates for releases & milestones <br />
                  • GitHub for code + issue discussions <br />
                </Typography>

                <Divider />

                <Typography variant="body1" color="text.secondary">
                  Until everything is launched, follow development here:
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                  • GitHub organization:{" "}
                  <Link
                    href="https://github.com/Pyrrha-Foundation"
                    target="_blank"
                    rel="noopener noreferrer"
                    color="secondary"
                  >
                    Pyrrha-Foundation
                  </Link>
                </Typography>

                <Accordion
                  disableGutters
                  sx={{
                    mt: 2,
                    bgcolor: "transparent",
                    borderRadius: 2,
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography variant="subtitle2">When will Discord/Matrix open?</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      Once devnet stabilizes, public channels will open so that
                      miners and developers can coordinate tests, share logs,
                      and propose improvements.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Stack>
            )}

            {/* ========== TAB: HOW TO HELP ========== */}
            {tab === "involvement" && (
              <Stack spacing={3}>
                <Typography variant="subtitle1" gutterBottom>
                  How you can help
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                  • Run devnet nodes and share logs or bugs <br />
                  • Test mining on various CPUs / GPUs <br />
                  • Help translate docs & guides <br />
                  • Build dashboards, explorers, monitoring tools <br />
                  • Invite solo miners or devs to experiment <br />
                </Typography>

                <Divider />

                <Accordion
                  disableGutters
                  sx={{
                    bgcolor: "transparent",
                    borderRadius: 2,
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography variant="subtitle2">
                      Do I need programming skills?
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      Not at all. Running nodes, providing feedback, writing
                      guides, or sharing miner performance results are equally
                      valuable contributions.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Stack>
            )}

            {/* ========== TAB: GROWTH ROADMAP ========== */}
            {tab === "growth" && (
              <Stack spacing={3}>
                <Typography variant="subtitle1" gutterBottom>
                  Community growth plan
                </Typography>

                <Typography variant="body1" color="text.secondary">
                  As Pyrrha evolves from devnet to testnet and then mainnet,
                  the community roadmap expands to:
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                  • Launch official discussion channels <br />
                  • Form working groups for mining, docs, and tooling <br />
                  • Gather feedback from home miners <br />
                  • Launch community-built explorers & apps <br />
                  • Establish transparent improvement proposal processes <br />
                </Typography>

                <Divider />

                <Accordion
                  disableGutters
                  sx={{
                    bgcolor: "transparent",
                    borderRadius: 2,
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography variant="subtitle2">
                      How big will Pyrrha become?
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      Growth depends entirely on miners, developers, and
                      enthusiasts who believe in human-first Proof-of-Work.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Stack>
            )}
          </Box>
        </Box>
      </Box>
    </AppLayout>
  );
};

export default Community;
