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

import BoltIcon from "@mui/icons-material/Bolt";
import MemoryIcon from "@mui/icons-material/Memory";
import ComputerIcon from "@mui/icons-material/Computer";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import ConstructionIcon from "@mui/icons-material/Construction";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import AppLayout from "../layout/AppLayout";

const Mining: React.FC = () => {
  const [tab, setTab] = useState<"phase" | "wallets" | "prepare">("phase");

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
            <BoltIcon color="primary" fontSize="small" />
            <Chip
              label="Mining & wallets"
              size="small"
              sx={{
                borderRadius: 999,
                bgcolor: "rgba(0,0,0,0.35)",
                border: "1px solid rgba(255,255,255,0.2)",
                fontSize: "0.7rem",
              }}
            />
          </Stack>

          {/* HERO CONTENT — STACK-BASED */}
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={4}
            alignItems="flex-start"
          >
            {/* LEFT TEXT */}
            <Box sx={{ flex: 2 }}>
              <Stack spacing={2.5}>
                <Typography variant="h3" sx={{ fontWeight: 600 }}>
                  Mining Pyrrha with{" "}
                  <Box component="span" sx={{ color: "primary.main" }}>
                    home hardware
                  </Box>
                </Typography>

                <Typography variant="body1" color="text.secondary">
                  Pyrrha is designed to be mined by solo miners using CPUs and
                  GPUs. Early on, mining happens on private devnets and public
                  testnets; once mainnet is live, dedicated guides and tools
                  will support production setups.
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  The goal is simple: keep Proof-of-Work accessible so that a
                  single home machine can still participate meaningfully.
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
                          CPU & GPU friendly
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          The PoW is memory-hard, helping keep consumer hardware
                          competitive vs ASICs.
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>

                <Card elevation={0}>
                  <CardContent>
                    <Stack direction="row" spacing={2}>
                      <ComputerIcon color="secondary" />
                      <Box>
                        <Typography variant="subtitle1">
                          Solo miner first
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Defaults and docs are written for individuals running
                          1–2 machines, not big farms.
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>

                <Card elevation={0}>
                  <CardContent>
                    <Stack direction="row" spacing={2}>
                      <ConstructionIcon color="primary" />
                      <Box>
                        <Typography variant="subtitle1">
                          Devnet → testnet → mainnet
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Mining will be introduced gradually across phases.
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
              Mining journey
            </Typography>

            <Tabs
              value={tab}
              onChange={(_, v) => setTab(v)}
              textColor="inherit"
              indicatorColor="primary"
              sx={{ mt: 1 }}
            >
              <Tab
                value="phase"
                label="Current phase"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
              <Tab
                value="wallets"
                label="Wallets"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
              <Tab
                value="prepare"
                label="Getting ready"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
            </Tabs>
          </Box>

          {/* TAB CONTENT */}
          <Box sx={{ p: 3 }}>
            {/* ======================= PHASE ======================= */}
            {tab === "phase" && (
              <Stack spacing={3}>
                <Box>
                  <Typography variant="subtitle1" gutterBottom>
                    Where mining is today
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Right now, the project is focusing on:
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                    • Implementing Pyrrha emission <br />
                    • Running a private devnet <br />
                    • Testing block rewards, balances & chain logic
                  </Typography>
                </Box>

                <Divider />

                <Box>
                  <Typography variant="body1" color="text.secondary">
                    Once public testnet launches, this page will include:
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                    • Testnet binaries <br />
                    • Mining configs (CPU/GPU) <br />
                    • Faucet info & sample commands
                  </Typography>
                </Box>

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
                      What does devnet mining look like?
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      Devnet mining generates blocks with zero economic value but
                      is essential for validating difficulty, emission, and
                      miner/node stability.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Stack>
            )}

            {/* ======================= WALLETS ======================= */}
            {tab === "wallets" && (
              <Stack spacing={3}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <AccountBalanceWalletIcon color="primary" />
                  <Typography variant="subtitle1">Wallets & key management</Typography>
                </Stack>

                <Typography variant="body1" color="text.secondary">
                  The reference wallet starts as the node’s built-in CLI wallet.
                  Over time, additional tools will be added:
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                  • Stand-alone CLI wallet <br />
                  • Lightweight API-based wallets <br />
                  • Optional 3rd-party wallet integrations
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
                      Security best practices (draft)
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      Keep wallet keys on trusted machines, avoid private-key
                      reuse, and practice opsec even on testnet/devnet.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Stack>
            )}

            {/* ======================= PREPARE ======================= */}
            {tab === "prepare" && (
              <Stack spacing={3}>
                <Typography variant="subtitle1" gutterBottom>
                  Getting ready to mine
                </Typography>

                <Typography variant="body1" color="text.secondary">
                  To prepare for Pyrrha mining:
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                  • Set aside a CPU/GPU machine for experiments <br />
                  • Learn to run full nodes from source <br />
                  • Install Docker/Kubernetes for cluster testing <br />
                  • Follow updates on the{" "}
                  <Link
                    href="https://github.com/Pyrrha-Foundation"
                    target="_blank"
                    rel="noopener noreferrer"
                    color="secondary"
                  >
                    Pyrrha Foundation GitHub
                  </Link>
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
                      Recommended starter hardware
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      One modern desktop CPU + one mid-range GPU is enough for
                      devnet/testnet. Mainnet competitiveness will depend on the
                      global network hashrate, but Pyrrha’s goal is to stay
                      accessible to home miners.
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

export default Mining;
