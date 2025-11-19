import React, { useState } from "react";
import {
  Box,
  Typography,
  Stack,
  Card,
  CardContent,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Tabs,
  Tab,
  Divider,
  Button,
} from "@mui/material";

import WhatshotIcon from "@mui/icons-material/Whatshot";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import SecurityIcon from "@mui/icons-material/Security";
import MemoryIcon from "@mui/icons-material/Memory";
import TimelineIcon from "@mui/icons-material/Timeline";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import AppLayout from "../layout/AppLayout";
import { Link as RouterLink } from "react-router-dom";

const About: React.FC = () => {
  const [tab, setTab] = useState<"myth" | "philosophy" | "boundaries">("myth");

  return (
    <AppLayout>
      <Box sx={{ px: { xs: 2, md: 4 }, pb: 6 }}>
        {/* ====================== HERO / INTRO ====================== */}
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
            <WhatshotIcon fontSize="small" color="primary" />
            <Chip
              label="Project story & philosophy"
              size="small"
              sx={{
                borderRadius: 999,
                fontSize: "0.7rem",
                bgcolor: "rgba(0,0,0,0.35)",
                border: "1px solid rgba(255,255,255,0.18)",
              }}
            />
          </Stack>

          {/* Hero content: responsive row/column, no Grid */}
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={4}
            alignItems="flex-start"
          >
            {/* Left column: text + buttons */}
            <Box sx={{ flex: 2 }}>
              <Stack spacing={2.5}>
                <Typography variant="h3" sx={{ fontWeight: 600 }}>
                  About{" "}
                  <Box component="span" sx={{ color: "primary.main" }}>
                    Pyrrha
                  </Box>
                </Typography>

                <Typography variant="body1" color="text.secondary">
                  Pyrrha is a new Proof-of-Work blockchain focused on giving
                  mining back to people. Instead of chasing ever-larger farms
                  and ASIC hardware, Pyrrha is tuned for solo miners and home
                  setups, with a memory-hard, ASIC-resistant algorithm and a
                  clear emission curve.
                </Typography>

                <Stack direction="row" spacing={2} flexWrap="wrap">
                  <Button
                    variant="contained"
                    size="large"
                    component={RouterLink}
                    to="/tokenomics"
                  >
                    View tokenomics draft
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    component={RouterLink}
                    to="/technology"
                  >
                    Read the technical base
                  </Button>
                </Stack>
              </Stack>
            </Box>

            {/* Right column: feature cards – vertical stack */}
            <Box sx={{ flex: 1, minWidth: 260 }}>
              <Stack spacing={2}>
                <Card elevation={0}>
                  <CardContent>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <MemoryIcon color="primary" />
                      <Box>
                        <Typography variant="subtitle1">
                          ASIC-resistant design
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: 0.5 }}
                        >
                          A memory-hard algorithm keeps CPUs and GPUs relevant,
                          so home miners can still matter.
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>

                <Card elevation={0}>
                  <CardContent>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <SecurityIcon color="secondary" />
                      <Box>
                        <Typography variant="subtitle1">
                          Transparent economics
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: 0.5 }}
                        >
                          Emission, supply targets, and tail rewards are meant
                          to be readable directly from the codebase.
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>

                <Card elevation={0}>
                  <CardContent>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <PeopleAltIcon color="primary" />
                      <Box>
                        <Typography variant="subtitle1">
                          Human-first PoW
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: 0.5 }}
                        >
                          The project is built around solo miners, small devnet
                          labs, and open-source contributors — not industrial
                          warehouses.
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              </Stack>
            </Box>
          </Stack>
        </Box>

        {/* ====================== TABS: STORY / PHILOSOPHY / BOUNDARIES ====================== */}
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
              Narrative & philosophy
            </Typography>
            <Typography variant="body2" color="text.secondary">
              The name, story, and design choices behind Pyrrha.
            </Typography>

            <Tabs
              value={tab}
              onChange={(_, v) => setTab(v)}
              textColor="inherit"
              indicatorColor="primary"
              sx={{ mt: 1 }}
            >
              <Tab
                value="myth"
                label="Mythology & name"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
              <Tab
                value="philosophy"
                label="Mission & principles"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
              <Tab
                value="boundaries"
                label="What Pyrrha is not"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
            </Tabs>
          </Box>

          <Box sx={{ p: 3 }}>
            {tab === "myth" && (
              <Stack spacing={2}>
                <Typography variant="subtitle1" gutterBottom>
                  Mythology & Name
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  In Greek mythology, Pyrrha is the wife of Deucalion. After a
                  cataclysmic flood sent by the gods, they survive and
                  repopulate the world by throwing stones behind them; the
                  stones transform into people.
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Pyrrha&apos;s narrative fits the project:
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 1, ml: 2 }}
                >
                  • After the flood of industrial mining farms and ASIC
                  centralization, <br />
                  • Pyrrha represents repopulating Proof-of-Work with normal
                  people using accessible hardware.
                </Typography>
              </Stack>
            )}

            {tab === "philosophy" && (
              <Stack spacing={3}>
                <Box>
                  <Typography variant="subtitle1" gutterBottom>
                    Mission
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    The mission of Pyrrha is to build a fair, accessible PoW
                    chain where:
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1, ml: 2 }}
                  >
                    • Solo miners are first-class citizens, not an afterthought.
                    <br />
                    • Mining is feasible with consumer CPUs and GPUs. <br />
                    • Tokenomics are transparent and understandable. <br />
                    • Running a node, mining, or contributing code is
                    straightforward.
                  </Typography>
                </Box>

                <Divider />

                {/* Principles cards – Stack instead of Grid */}
                <Stack
                  direction={{ xs: "column", md: "row" }}
                  spacing={2}
                  flexWrap="wrap"
                >
                  {[
                    {
                      title: "Fairness over hype",
                      text: "No hidden premine or opaque rewards. Emission and any allocations should be visible and auditable from the repository.",
                    },
                    {
                      title: "Accessibility",
                      text: "Focus on home hardware and small labs, not datacenters. Running a node or miner should be doable on normal machines.",
                    },
                    {
                      title: "Simplicity first",
                      text: "Avoid unnecessary complexity in consensus, parameters, and tooling so people can actually understand what they run.",
                    },
                    {
                      title: "Open development",
                      text: "Changes are tracked in public repos with clear intent and discussion instead of closed decision-making.",
                    },
                  ].map((item, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        flexBasis: { xs: "100%", md: "48%" },
                        minWidth: { xs: "100%", md: "48%" },
                      }}
                    >
                      <Card elevation={0}>
                        <CardContent>
                          <Typography variant="subtitle2" gutterBottom>
                            {item.title}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {item.text}
                          </Typography>
                        </CardContent>
                      </Card>
                    </Box>
                  ))}
                </Stack>
              </Stack>
            )}

            {tab === "boundaries" && (
              <Stack spacing={2}>
                <Typography variant="subtitle1" gutterBottom>
                  What Pyrrha is not
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Pyrrha is not just a cosmetic clone of an existing chain. It
                  has its own network identity, genesis block, tokenomics, and
                  narrative. It is also not a financial promise or investment
                  product; it&apos;s an experimental project exploring fairer
                  PoW economics and accessible mining.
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
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    sx={{ px: 2 }}
                  >
                    <Typography variant="subtitle2">
                      No guaranteed returns
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: 2, pt: 0, pb: 2 }}>
                    <Typography variant="body2" color="text.secondary">
                      The project is explicitly experimental. There is no
                      commitment that mining or holding any future asset will
                      provide a return; the focus is on learning, fairness, and
                      infrastructure.
                    </Typography>
                  </AccordionDetails>
                </Accordion>

                <Accordion
                  disableGutters
                  sx={{
                    mt: 1,
                    bgcolor: "transparent",
                    borderRadius: 2,
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    sx={{ px: 2 }}
                  >
                    <Typography variant="subtitle2">
                      Not a finished product
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: 2, pt: 0, pb: 2 }}>
                    <Typography variant="body2" color="text.secondary">
                      Early phases focus on the chain core: constants,
                      tokenomics, devnet tooling, and miner experience.
                      Breakage and redesigns are part of the process.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Stack>
            )}
          </Box>
        </Box>

        {/* ====================== TIMELINE REMINDER ====================== */}
        <Box>
          <Card elevation={0}>
            <CardContent>
              <Stack
                direction="row"
                spacing={1.5}
                alignItems="center"
                sx={{ mb: 1.5 }}
              >
                <TimelineIcon fontSize="small" color="primary" />
                <Typography variant="h6">Where the project is today</Typography>
              </Stack>
              <Typography variant="body2" color="text.secondary">
                Pyrrha is currently in the early &quot;identity &amp;
                constants&quot; phase — network IDs, ports, emission draft and
                the genesis block. The next tangible milestone is a small
                private devnet (&quot;pyrrhanet&quot;) where home miners and
                developers can start testing the supply curve and node behavior
                before any public testnet is announced.
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </AppLayout>
  );
};

export default About;
