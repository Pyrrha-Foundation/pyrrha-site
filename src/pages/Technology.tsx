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

import MemoryIcon from "@mui/icons-material/Memory";
import DeveloperModeIcon from "@mui/icons-material/DeveloperMode";
import TerminalIcon from "@mui/icons-material/Terminal";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import AppLayout from "../layout/AppLayout";

const Technology: React.FC = () => {
  const [tab, setTab] = useState<"core" | "consensus" | "devnet">("core");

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
            <WhatshotIcon color="primary" fontSize="small" />
            <Chip
              label="Technical foundation"
              size="small"
              sx={{
                borderRadius: 999,
                bgcolor: "rgba(0,0,0,0.35)",
                border: "1px solid rgba(255,255,255,0.2)",
                fontSize: "0.7rem",
              }}
            />
          </Stack>

          {/* --- HERO LAYOUT: NO GRID, only STACK --- */}
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={4}
            alignItems="flex-start"
          >
            {/* LEFT TEXT */}
            <Box sx={{ flex: 2 }}>
              <Stack spacing={2.5}>
                <Typography variant="h3" sx={{ fontWeight: 600 }}>
                  The technology powering{" "}
                  <Box component="span" sx={{ color: "primary.main" }}>
                    Pyrrha
                  </Box>
                </Typography>

                <Typography variant="body1" color="text.secondary">
                  Pyrrha is a UTXO-based blockchain derived from a mature PoW
                  codebase but evolves in identity, consensus, emission, and
                  devnet workflows. Its focus: a memory-hard, ASIC-resistant
                  algorithm that keeps home mining relevant.
                </Typography>
              </Stack>
            </Box>

            {/* RIGHT FEATURE CARDS */}
            <Box sx={{ flex: 1, minWidth: 260 }}>
              <Stack spacing={2}>
                <Card elevation={0}>
                  <CardContent>
                    <Stack direction="row" spacing={2}>
                      <MemoryIcon color="primary" />
                      <Box>
                        <Typography variant="subtitle1">
                          ASIC-resistant PoW
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: 0.5 }}
                        >
                          Memory-hard hashing keeps the efficiency gap between
                          GPUs/CPUs and ASICs small.
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>

                <Card elevation={0}>
                  <CardContent>
                    <Stack direction="row" spacing={2}>
                      <DeveloperModeIcon color="secondary" />
                      <Box>
                        <Typography variant="subtitle1">
                          UTXO transaction model
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: 0.5 }}
                        >
                          Simple, robust, predictable — ideal for long-term PoW
                          blockchain operation.
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>

                <Card elevation={0}>
                  <CardContent>
                    <Stack direction="row" spacing={2}>
                      <TerminalIcon color="primary" />
                      <Box>
                        <Typography variant="subtitle1">
                          Devnet-first architecture
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: 0.5 }}
                        >
                          Pyrrha includes dedicated “pyrrhanet” tooling for
                          controlled testing environments.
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
              How Pyrrha works under the hood
            </Typography>

            <Tabs
              value={tab}
              onChange={(_, v) => setTab(v)}
              textColor="inherit"
              indicatorColor="primary"
              sx={{ mt: 1 }}
            >
              <Tab
                value="core"
                label="Core blockchain"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
              <Tab
                value="consensus"
                label="Consensus & PoW"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
              <Tab
                value="devnet"
                label="Devnet & Containers"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
            </Tabs>
          </Box>

          <Box sx={{ p: 3 }}>
            {/* CORE */}
            {tab === "core" && (
              <Stack spacing={3}>
                <Typography variant="subtitle1">Base Code & Divergence</Typography>

                <Typography variant="body1" color="text.secondary">
                  Pyrrha begins from a stable PoW implementation but diverges
                  significantly:
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ ml: 2 }}
                >
                  • Custom chain name & ticker <br />
                  • Unique network magic bytes and ports <br />
                  • Fully new genesis block & timestamp <br />
                  • Revised emission & tail reward logic <br />
                  • Defaults tuned for solo miners & devnets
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
                      Why fork instead of building from scratch?
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      Mature PoW chains have been validated through years of
                      production use. Pyrrha builds on that reliability while
                      innovating in emission, fairness, and devnet tooling.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Stack>
            )}

            {/* CONSENSUS */}
            {tab === "consensus" && (
              <Stack spacing={3}>
                <Typography variant="subtitle1">
                  Consensus & ASIC-resistant PoW
                </Typography>

                <Typography variant="body1" color="text.secondary">
                  A memory-hard algorithm inspired by Autolykos2 ensures:
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                  • CPUs & GPUs remain relevant <br />
                  • Home miners stay competitive <br />
                  • Predictable 2-minute block target <br />
                  • Lower centralization pressure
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
                      Difficulty adjustment
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      Retargeting ensures stability even when hashrate fluctuates.
                      Parameters can be tuned during devnet testing.
                    </Typography>
                  </AccordionDetails>
                </Accordion>

                <Accordion
                  disableGutters
                  sx={{
                    bgcolor: "transparent",
                    borderRadius: 2,
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography variant="subtitle2">UTXO scripts</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      Pyrrha inherits a proven UTXO scripting model, giving a
                      balance of flexibility and security for future extensions.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Stack>
            )}

            {/* DEVNET */}
            {tab === "devnet" && (
              <Stack spacing={3}>
                <Typography variant="subtitle1">pyrrhanet Devnet</Typography>

                <Typography variant="body1" color="text.secondary">
                  Pyrrha ships with a dedicated local devnet designed for rapid
                  testing and multi-node experiments:
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                  • Hard-coded genesis & network magic <br />
                  • Static difficulty <br />
                  • Localhost-only seeds <br />
                  • Per-node data dirs & ports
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
                      Docker & Kubernetes support
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      Pyrrha nodes run seamlessly in Docker or Kubernetes,
                      allowing 2–3 node clusters on a laptop, server, or home
                      lab for mining, debugging, and RPC testing.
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

export default Technology;
