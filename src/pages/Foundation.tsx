import React, { useState } from "react";
import {
  Box,
  Typography,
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
} from "@mui/material";

import GroupsIcon from "@mui/icons-material/Groups";
import SecurityIcon from "@mui/icons-material/Security";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import AppLayout from "../layout/AppLayout";

const Foundation: React.FC = () => {
  const [tab, setTab] = useState<"role" | "governance" | "funding">("role");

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
            <GroupsIcon color="primary" fontSize="small" />
            <Chip
              label="Maintainers & governance"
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
              The <Box component="span" sx={{ color: "primary.main" }}>Pyrrha Foundation</Box>
            </Typography>

            <Typography variant="body1" color="text.secondary">
              The Pyrrha Foundation is the informal name for the group of people
              bootstrapping the chain: maintaining the reference implementation,
              infrastructure, and documentation through the early phases of the
              project.
            </Typography>

            {/* Feature cards in a responsive row/column Stack */}
            <Stack
              direction={{ xs: "column", md: "row" }}
              spacing={2}
              sx={{ mt: 1 }}
            >
              <Card elevation={0} sx={{ flex: 1 }}>
                <CardContent>
                  <Stack direction="row" spacing={2}>
                    <GroupsIcon color="primary" />
                    <Box>
                      <Typography variant="subtitle1">
                        Early coordination
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 0.5 }}
                      >
                        Align core decisions on identity, emission, and network
                        parameters so the chain has a clean, coherent start.
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>

              <Card elevation={0} sx={{ flex: 1 }}>
                <CardContent>
                  <Stack direction="row" spacing={2}>
                    <SecurityIcon color="secondary" />
                    <Box>
                      <Typography variant="subtitle1">
                        Transparency first
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 0.5 }}
                      >
                        Keep decisions, code changes, and tokenomics visible and
                        reviewable in public repositories.
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>

              <Card elevation={0} sx={{ flex: 1 }}>
                <CardContent>
                  <Stack direction="row" spacing={2}>
                    <AccountBalanceWalletIcon color="primary" />
                    <Box>
                      <Typography variant="subtitle1">
                        Non-custodial mindset
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 0.5 }}
                      >
                        The Foundation is not meant to “own” Pyrrha, but to help
                        it reach a point where the community can drive it.
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Stack>
          </Stack>
        </Box>

        {/* =======================================================
           TABS: ROLE / GOVERNANCE / FUNDING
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
              How the Foundation fits into the project
            </Typography>
            <Tabs
              value={tab}
              onChange={(_, v) => setTab(v)}
              textColor="inherit"
              indicatorColor="primary"
              sx={{ mt: 1 }}
            >
              <Tab
                value="role"
                label="Role"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
              <Tab
                value="governance"
                label="Governance"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
              <Tab
                value="funding"
                label="Funding & transparency"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
            </Tabs>
          </Box>

          <Box sx={{ p: 3 }}>
            {/* ===== TAB: ROLE ===== */}
            {tab === "role" && (
              <Stack spacing={3}>
                <Box>
                  <Typography variant="subtitle1" gutterBottom>
                    Role of the Foundation
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ ml: 2 }}
                  >
                    • Maintain the reference node and core codebase. <br />
                    • Coordinate devnet, testnet, and early mainnet
                      infrastructure. <br />
                    • Publish clear, honest documentation around tokenomics and
                      consensus. <br />
                    • Avoid long-term central control over the network once it
                      matures.
                  </Typography>
                </Box>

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
                      Is the Foundation required to run Pyrrha?
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      No. Anyone can run nodes, mine, or build tools. The
                      Foundation mainly exists to reduce early chaos and provide
                      reasonably stable defaults while the project is young.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Stack>
            )}

            {/* ===== TAB: GOVERNANCE ===== */}
            {tab === "governance" && (
              <Stack spacing={3}>
                <Box>
                  <Typography variant="subtitle1" gutterBottom>
                    Governance philosophy
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Pyrrha&apos;s governance aims to be lightweight and
                    pragmatic:
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1, ml: 2 }}
                  >
                    • Early on, decisions are made by a small core group so the
                      project can move. <br />
                    • As the community grows, more proposals and debates should
                      happen in public channels and issue trackers. <br />
                    • Long-term, the Foundation should become one contributor
                      among many, not a central authority.
                  </Typography>
                </Box>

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
                      How are breaking changes handled?
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      Any consensus-breaking change should be proposed and
                      discussed openly, tested on devnet and testnet, and only
                      then considered for mainnet — with clear communication and
                      upgrade paths.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Stack>
            )}

            {/* ===== TAB: FUNDING & TRANSPARENCY ===== */}
            {tab === "funding" && (
              <Stack spacing={3}>
                <Box>
                  <Typography variant="subtitle1" gutterBottom>
                    Funding the Foundation
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Funding for infrastructure and development may include:
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1, ml: 2 }}
                  >
                    • Voluntary community donations. <br />
                    • A small, clearly documented dev fund if the community
                      consents. <br />
                    • Personal time and resources from initial maintainers.
                  </Typography>
                  <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{ mt: 1 }}
                  >
                    Any funding-related parameters embedded in the chain (such
                    as a dev reward) will be explicit and verifiable from the
                    code and chain history.
                  </Typography>
                </Box>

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
                      What guarantees exist around funding?
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      There are no financial guarantees. Any funding mechanism
                      should be small, transparent, and optional to support
                      infrastructure — not to enrich a central entity. If
                      something is coded into the chain, it must be clearly
                      visible and documented.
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

export default Foundation;
