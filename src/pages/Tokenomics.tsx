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
  Paper,
  Table,
  TableBody,
  TableCell,
  TableRow,
  TableHead,
} from "@mui/material";

import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import TimelineIcon from "@mui/icons-material/Timeline";
import SecurityIcon from "@mui/icons-material/Security";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import AppLayout from "../layout/AppLayout";

const Tokenomics: React.FC = () => {
  const [tab, setTab] = useState<"overview" | "emission" | "distribution">(
    "overview"
  );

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
            <MonetizationOnIcon color="primary" fontSize="small" />
            <Chip
              label="Economic design draft"
              size="small"
              sx={{
                borderRadius: 999,
                bgcolor: "rgba(0,0,0,0.35)",
                border: "1px solid rgba(255,255,255,0.2)",
                fontSize: "0.7rem",
              }}
            />
          </Stack>

          {/* Hero layout: Stack instead of Grid */}
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={4}
            alignItems="flex-start"
          >
            {/* LEFT TEXT */}
            <Box sx={{ flex: 2 }}>
              <Stack spacing={2.5}>
                <Typography variant="h3" sx={{ fontWeight: 600 }}>
                  Pyrrha{" "}
                  <Box component="span" sx={{ color: "primary.main" }}>
                    tokenomics
                  </Box>
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Pyrrha&apos;s current economic draft targets a maximum supply
                  around <b>2.1 billion PYRR</b> with <b>2-minute blocks</b>. It
                  uses a step-down emission schedule and a small tail emission
                  so miners remain incentivised long-term without relying
                  entirely on transaction fees.
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Everything here is a <b>first-iteration model</b> that will be
                  refined as the implementation matures and feedback from miners
                  and developers is collected.
                </Typography>
              </Stack>
            </Box>

            {/* RIGHT FEATURE CARDS */}
            <Box sx={{ flex: 1, minWidth: 260 }}>
              <Stack spacing={2}>
                <Card elevation={0}>
                  <CardContent>
                    <Stack direction="row" spacing={2}>
                      <TimelineIcon color="primary" />
                      <Box>
                        <Typography variant="subtitle1">
                          Step-down schedule
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: 0.5 }}
                        >
                          Rewards start higher and linearly step down every few
                          months until reaching a stable tail.
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>

                <Card elevation={0}>
                  <CardContent>
                    <Stack direction="row" spacing={2}>
                      <SecurityIcon color="secondary" />
                      <Box>
                        <Typography variant="subtitle1">
                          Tail emission for security
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: 0.5 }}
                        >
                          A constant 10 PYRR reward per block keeps incentives
                          aligned long after early emission fades.
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>

                <Card elevation={0}>
                  <CardContent>
                    <Stack direction="row" spacing={2}>
                      <HelpOutlineIcon color="primary" />
                      <Box>
                        <Typography variant="subtitle1">
                          Transparent & auditable
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: 0.5 }}
                        >
                          The schedule is intended to be fully verifiable from
                          the source code and chain history.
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
              Economic parameters & schedule
            </Typography>
            <Tabs
              value={tab}
              onChange={(_, v) => setTab(v)}
              textColor="inherit"
              indicatorColor="primary"
              sx={{ mt: 1 }}
            >
              <Tab
                value="overview"
                label="Overview"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
              <Tab
                value="emission"
                label="Emission curve"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
              <Tab
                value="distribution"
                label="Premine & philosophy"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
            </Tabs>
          </Box>

          <Box sx={{ p: 3 }}>
            {/* ========== TAB: OVERVIEW ========== */}
            {tab === "overview" && (
              <Stack spacing={3}>
                <Box>
                  <Typography variant="subtitle1" gutterBottom>
                    High-level parameters
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ ml: 2 }}
                  >
                    • <b>Ticker:</b> PYRR <br />
                    • <b>Target max supply:</b> ≈ 2.1 billion PYRR <br />
                    • <b>Target block time:</b> 2 minutes <br />
                    • <b>Initial draft block reward:</b> 200 PYRR per block{" "}
                    <br />
                  </Typography>
                </Box>

                <Divider />

                <Box>
                  <Typography variant="subtitle1" gutterBottom>
                    Design goals
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ ml: 2 }}
                  >
                    • Provide strong early incentives to secure the chain.{" "}
                    <br />
                    • Avoid sudden, drastic halvings that shock miners. <br />
                    • Maintain long-term security with a small tail emission.{" "}
                    <br />
                    • Keep all parameters easy to read and modify in code.
                  </Typography>
                </Box>
              </Stack>
            )}

            {/* ========== TAB: EMISSION CURVE ========== */}
            {tab === "emission" && (
              <Stack spacing={3}>
                <Box>
                  <Typography variant="subtitle1" gutterBottom>
                    Draft emission model
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    The current draft emission schedule (to be fine-tuned and
                    encoded directly in the node code) is:
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1, ml: 2 }}
                  >
                    • Start at <b>200 PYRR</b> per block. <br />
                    • Every 3 months (expressed in block height), reduce the
                    reward by a fixed amount (e.g. <b>3 PYRR</b>). <br />
                    • Continue until the reward reaches <b>10 PYRR</b> per
                    block. <br />
                    • Afterwards, keep a tail emission of <b>10 PYRR</b> per
                    block indefinitely.
                  </Typography>
                </Box>

                <Paper
                  variant="outlined"
                  sx={{ mt: 1, backgroundColor: "background.paper" }}
                >
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Phase</TableCell>
                        <TableCell>Approx duration</TableCell>
                        <TableCell>Reward (PYRR/block)</TableCell>
                        <TableCell>Notes</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      <TableRow>
                        <TableCell>Launch</TableCell>
                        <TableCell>0–3 months</TableCell>
                        <TableCell>200 → 197</TableCell>
                        <TableCell>
                          High initial incentives for early miners.
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Ramp-down</TableCell>
                        <TableCell>Several years</TableCell>
                        <TableCell>197 → 10</TableCell>
                        <TableCell>
                          Linear decrement every 3 months, predictable
                          schedule.
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Tail emission</TableCell>
                        <TableCell>Indefinite</TableCell>
                        <TableCell>10</TableCell>
                        <TableCell>
                          Keeps mining relevant and chain secure long-term.
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </Paper>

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
                    <Typography variant="subtitle2">
                      Why not use Bitcoin-style halvings?
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      Step-wise reductions every 3 months create a smoother
                      experience for miners than large, infrequent halvings.
                      This can make planning hardware and electricity costs more
                      predictable while still tightening issuance over time.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Stack>
            )}

            {/* ========== TAB: PREMINE & PHILOSOPHY ========== */}
            {tab === "distribution" && (
              <Stack spacing={3}>
                <Box>
                  <Typography variant="subtitle1" gutterBottom>
                    Premine & dev fund
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    The philosophy of Pyrrha is to avoid large, hidden premines
                    and opaque developer rewards. The intent is:
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1, ml: 2 }}
                  >
                    • No large premine that centralizes supply. <br />
                    • Any optional dev fund must be small, transparent, and
                    explicitly encoded in the genesis/emission logic. <br />
                    • All emission parameters remain auditable from the source
                    code and blockchain history.
                  </Typography>
                </Box>

                <Divider />

                <Box>
                  <Typography variant="subtitle1" gutterBottom>
                    Why tail emission?
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Once the main emission has flattened, a small but permanent
                    tail reward:
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1, ml: 2 }}
                  >
                    • Ensures miners are rewarded even when the majority of
                    supply has been issued. <br />
                    • Reduces reliance on high transaction fees alone for
                    network security. <br />
                    • Keeps solo mining economically meaningful in the long
                    term.
                  </Typography>
                </Box>

                <Accordion
                  disableGutters
                  sx={{
                    mt: 1,
                    bgcolor: "transparent",
                    borderRadius: 2,
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography variant="subtitle2">
                      Experimental & subject to change
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      These tokenomics are intentionally marked as a draft.
                      Before mainnet, parameters can be adjusted based on
                      real-world devnet testing, miner feedback, and security
                      analysis — always in a transparent, documented way.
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

export default Tokenomics;
