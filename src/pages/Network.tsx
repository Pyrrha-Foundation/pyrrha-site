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
} from "@mui/material";

import LanIcon from "@mui/icons-material/Lan";
import HubIcon from "@mui/icons-material/Hub";
import MemoryIcon from "@mui/icons-material/Memory";
import StorageIcon from "@mui/icons-material/Storage";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import AppLayout from "../layout/AppLayout";

const Network: React.FC = () => {
  const [tab, setTab] = useState<"modes" | "parameters" | "genesis" | "devnet">(
    "modes"
  );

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
            <LanIcon color="primary" fontSize="small" />
            <Chip
              label="Pyrrha network architecture"
              size="small"
              sx={{
                borderRadius: 999,
                bgcolor: "rgba(0,0,0,0.35)",
                border: "1px solid rgba(255,255,255,0.2)",
                fontSize: "0.7rem",
              }}
            />
          </Stack>

          {/* HERO CONTENT — STACK-BASED, NO GRID */}
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={4}
            alignItems="flex-start"
          >
            {/* LEFT TEXT */}
            <Box sx={{ flex: 2 }}>
              <Stack spacing={2.5}>
                <Typography variant="h3" sx={{ fontWeight: 600 }}>
                  Network identity &{" "}
                  <Box component="span" sx={{ color: "primary.main" }}>
                    chain separation
                  </Box>
                </Typography>

                <Typography variant="body1" color="text.secondary">
                  Pyrrha defines a fully independent network: unique magic
                  bytes, ports, seeds, and a brand-new genesis block. It does
                  not connect to or share history with its parent chain.
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  These parameters are foundational for ensuring Pyrrha operates
                  as a standalone Proof-of-Work network.
                </Typography>
              </Stack>
            </Box>

            {/* RIGHT FEATURE CARDS */}
            <Box sx={{ flex: 1, minWidth: 260 }}>
              <Stack spacing={2}>
                <Card elevation={0}>
                  <CardContent>
                    <Stack direction="row" spacing={2}>
                      <HubIcon color="primary" />
                      <Box>
                        <Typography variant="subtitle1">
                          Dedicated network IDs
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Custom magic bytes & protocol versions ensuring no
                          overlap with legacy networks.
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>

                <Card elevation={0}>
                  <CardContent>
                    <Stack direction="row" spacing={2}>
                      <StorageIcon color="secondary" />
                      <Box>
                        <Typography variant="subtitle1">
                          Fresh genesis block
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          New timestamp, coinbase message, and supply start —
                          completely independent.
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>

                <Card elevation={0}>
                  <CardContent>
                    <Stack direction="row" spacing={2}>
                      <MemoryIcon color="primary" />
                      <Box>
                        <Typography variant="subtitle1">
                          Devnet isolation
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          The “pyrrhanet” mode allows safe testing without
                          affecting real chain data.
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
            TABS WRAPPER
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
              Network layers & identity
            </Typography>

            <Tabs
              value={tab}
              onChange={(_, v) => setTab(v)}
              textColor="inherit"
              indicatorColor="primary"
              sx={{ mt: 1 }}
            >
              <Tab
                label="Modes"
                value="modes"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
              <Tab
                label="Core parameters"
                value="parameters"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
              <Tab
                label="Genesis block"
                value="genesis"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
              <Tab
                label="Devnet / Regtest"
                value="devnet"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
            </Tabs>
          </Box>

          {/* ============================ TAB CONTENT ============================ */}
          <Box sx={{ p: 3 }}>
            {/* ===================== MODES TAB ===================== */}
            {tab === "modes" && (
              <Stack spacing={3}>
                <Typography variant="subtitle1" gutterBottom>
                  Network modes
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                  • <b>Mainnet (Pyrrha):</b> final decentralized chain
                  <br />
                  • <b>Public testnet:</b> wallet & tooling testing
                  <br />
                  • <b>Devnet (“pyrrhanet”):</b> local experimental chain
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
                      Why separate networks?
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      Separation ensures predictable testing, avoids accidental
                      cross-chain collisions, and lets developers iterate
                      without risking real economic activity.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Stack>
            )}

            {/* ===================== PARAMETERS TAB ===================== */}
            {tab === "parameters" && (
              <Stack spacing={3}>
                <Typography variant="subtitle1" gutterBottom>
                  Core network parameters (draft)
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                  • Custom magic bytes  
                  <br />
                  • Unique protocol version  
                  <br />
                  • Dedicated P2P & RPC ports  
                  <br />
                  • Separate datadirs for each chain  
                  <br />
                  • Community seed nodes post-launch  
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
                      Will Pyrrha support light clients?
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      SPV/light clients are planned for later phases once RPC
                      stabilizes and the ecosystem matures.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Stack>
            )}

            {/* ===================== GENESIS TAB ===================== */}
            {tab === "genesis" && (
              <Stack spacing={3}>
                <Typography variant="subtitle1" gutterBottom>
                  Genesis block (initial design)
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                  • New timestamp for launch era  
                  <br />
                  • Custom coinbase message  
                  <br />
                  • Optional small dev-fund (transparent & coded)  
                  <br />
                  • Entire chain starts from scratch  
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
                      Why a new genesis?
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      A unique genesis ensures Pyrrha is its own blockchain with
                      no inherited balances, UTXOs, or vulnerabilities from its
                      parent.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Stack>
            )}

            {/* ===================== DEVNET TAB ===================== */}
            {tab === "devnet" && (
              <Stack spacing={3}>
                <Typography variant="subtitle1" gutterBottom>
                  Local devnet (“pyrrhanet”)
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                  • Hard-coded genesis  
                  <br />
                  • Fixed difficulty for deterministic testing  
                  <br />
                  • Localhost-only seeds  
                  <br />
                  • Unique ports & directories  
                  <br />
                  • Perfect for tuning emission & mining logic  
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
                      What do you test on devnet?
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      • Block validation  
                      <br />
                      • Emission correctness  
                      <br />
                      • Transaction flow  
                      <br />
                      • Multi-node consensus  
                      <br />
                      • Mining performance  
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

export default Network;
