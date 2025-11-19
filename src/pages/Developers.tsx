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

import CodeIcon from "@mui/icons-material/Code";
import LanIcon from "@mui/icons-material/Lan";
import ConstructionIcon from "@mui/icons-material/Construction";
import ExploreIcon from "@mui/icons-material/Explore";
import GitHubIcon from "@mui/icons-material/GitHub";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import AppLayout from "../layout/AppLayout";

const Developers: React.FC = () => {
  const [tab, setTab] =
    useState<"phase1" | "phase2" | "contrib" | "repos">("phase1");

  return (
    <AppLayout>
      <Box sx={{ px: { xs: 2, md: 4 }, pb: 6 }}>
        {/* =======================================================
           HERO SECTION
        ======================================================== */}
        <Box
          sx={{
            py: { xs: 6, md: 7 },
            mb: 6,
            borderRadius: 3,
            px: { xs: 3, md: 5 },
            background:
              "linear-gradient(135deg, rgba(232,106,56,0.22), rgba(17,18,20,0.98))",
          }}
        >
          <Stack direction="row" spacing={1.5} alignItems="center" mb={2}>
            <CodeIcon color="primary" fontSize="small" />
            <Chip
              label="Developer documentation"
              size="small"
              sx={{
                borderRadius: 999,
                bgcolor: "rgba(0,0,0,0.35)",
                border: "1px solid rgba(255,255,255,0.2)",
                fontSize: "0.7rem",
              }}
            />
          </Stack>

          {/* HERO SECTION – STACKED LAYOUT */}
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={4}
            alignItems="flex-start"
          >
            {/* LEFT SIDE TEXT */}
            <Box sx={{ flex: 2 }}>
              <Stack spacing={2.5}>
                <Typography variant="h3" sx={{ fontWeight: 600 }}>
                  Build the future of{" "}
                  <Box component="span" sx={{ color: "primary.main" }}>
                    Pyrrha
                  </Box>
                </Typography>

                <Typography variant="body1" color="text.secondary">
                  Pyrrha is completely open-source. Whether you&apos;re
                  interested in consensus, networking, wallets, dashboards, or
                  ecosystem tooling — you&apos;re welcome to join.
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  The development process is transparent, intentional, and
                  community-driven.
                </Typography>
              </Stack>
            </Box>

            {/* RIGHT SIDE FEATURE CARDS */}
            <Box sx={{ flex: 1, minWidth: 260 }}>
              <Stack spacing={2}>
                <Card elevation={0}>
                  <CardContent>
                    <Stack direction="row" spacing={2}>
                      <GitHubIcon color="primary" />
                      <Box>
                        <Typography variant="subtitle1">
                          Open-source by design
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Core node, tools, and ecosystem code live publicly on
                          GitHub.
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>

                <Card elevation={0}>
                  <CardContent>
                    <Stack direction="row" spacing={2}>
                      <ConstructionIcon color="secondary" />
                      <Box>
                        <Typography variant="subtitle1">
                          Hackable architecture
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Clean modules, clear parameters, and easy devnet
                          workflows.
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>

                <Card elevation={0}>
                  <CardContent>
                    <Stack direction="row" spacing={2}>
                      <ExploreIcon color="primary" />
                      <Box>
                        <Typography variant="subtitle1">
                          Devnet-first workflow
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Safely test changes in isolated Pyrrha devnets before
                          touching public networks.
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              </Stack>
            </Box>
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
              Developer roadmap & contribution paths
            </Typography>

            <Tabs
              value={tab}
              onChange={(_, v) => setTab(v)}
              textColor="inherit"
              indicatorColor="primary"
            >
              <Tab
                value="phase1"
                label="Phase 1 – Identity"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
              <Tab
                value="phase2"
                label="Phase 2 – Devnet"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
              <Tab
                value="contrib"
                label="Contributing"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
              <Tab
                value="repos"
                label="Repositories"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
            </Tabs>
          </Box>

          <Box sx={{ p: 3 }}>
            {/* ========== PHASE 1 ========== */}
            {tab === "phase1" && (
              <Stack spacing={3}>
                <Typography variant="subtitle1">
                  Phase 1 — Chain constants & identity
                </Typography>

                <Typography variant="body1" color="text.secondary">
                  Tasks shaping the base chain identity:
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                  • Renaming & branding the fork <br />
                  • Choosing magic bytes, protocol version & ports <br />
                  • Implementing the emission schedule <br />
                  • Creating the final genesis block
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
                      Which files control the identity?
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      Network identifiers, magic bytes, ports, versioning and
                      genesis details live inside the chainparams files and
                      related headers.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Stack>
            )}

            {/* ========== PHASE 2 ========== */}
            {tab === "phase2" && (
              <Stack spacing={3}>
                <Typography variant="subtitle1">
                  Phase 2 — Private devnet / pyrrhanet
                </Typography>

                <Typography variant="body1" color="text.secondary">
                  Developer-focused goals:
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                  • Add a dedicated <b>"pyrrhanet"</b> network mode <br />
                  • Localhost-only seeds and fixed difficulty <br />
                  • Spin up 1–3 node clusters locally <br />
                  • Test emission, mining, and chain behavior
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
                      Why devnet first?
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      Devnet enables deterministic, safe testing before exposing
                      the extended public to a testnet environment.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Stack>
            )}

            {/* ========== CONTRIBUTING ========== */}
            {tab === "contrib" && (
              <Stack spacing={3}>
                <Typography variant="subtitle1">Contributing</Typography>

                <Typography variant="body1" color="text.secondary">
                  You can contribute in:
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                  • Consensus, mining & networking <br />
                  • Wallets and key management <br />
                  • Dashboarding, explorers & monitoring <br />
                  • Documentation and localization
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
                      Contribution guidelines
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      A CONTRIBUTING guide, architecture docs, and issue labels
                      will be properly structured once the repo stabilizes.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Stack>
            )}

            {/* ========== REPOSITORIES ========== */}
            {tab === "repos" && (
              <Stack spacing={3}>
                <Typography variant="subtitle1">Repositories</Typography>

                <Card elevation={0}>
                  <CardContent>
                    <Stack direction="row" spacing={2}>
                      <GitHubIcon color="primary" />
                      <Box>
                        <Typography variant="subtitle1">
                          Core node repository
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          <Link
                            href="https://github.com/Pyrrha-Foundation/pyrrha-coin"
                            target="_blank"
                            rel="noopener noreferrer"
                            color="secondary"
                          >
                            Pyrrha-Foundation/pyrrha-coin
                          </Link>
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>

                <Card elevation={0}>
                  <CardContent>
                    <Stack direction="row" spacing={2}>
                      <LanIcon color="secondary" />
                      <Box>
                        <Typography variant="subtitle1">
                          Organization repositories
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Explore dashboards, websites, dev tools and modules in
                          the{" "}
                          <Link
                            href="https://github.com/Pyrrha-Foundation"
                            target="_blank"
                            rel="noopener noreferrer"
                            color="secondary"
                          >
                            Pyrrha Foundation GitHub
                          </Link>
                          .
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              </Stack>
            )}
          </Box>
        </Box>
      </Box>
    </AppLayout>
  );
};

export default Developers;
