import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Stack,
  Card,
  CardContent,
  Grid,
  Chip,
  Tabs,
  Tab,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
} from "@mui/material";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import StorageIcon from "@mui/icons-material/Storage";
import BoltIcon from "@mui/icons-material/Bolt";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import TimelineIcon from "@mui/icons-material/Timeline";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AppLayout from "../layout/AppLayout";
import { Link as RouterLink } from "react-router-dom";

const Home: React.FC = () => {
  const [audienceTab, setAudienceTab] = useState<"miner" | "dev" | "community">(
    "miner"
  );

  return (
    <AppLayout>
      {/* Page wrapper: full width, symmetric padding */}
      <Box
        sx={{
          px: { xs: 2, md: 4 },
        }}
      >
        {/* ====================== HERO STRIP ====================== */}
        <Box
          sx={{
            py: { xs: 6, md: 8 },
            mb: 6,
            display: "flex",
            flexDirection: "column",
            gap: 4,
            borderRadius: 3,
            background:
              "linear-gradient(135deg, rgba(232,106,56,0.22), rgba(17,18,20,0.98))",
            px: { xs: 3, md: 5 },
          }}
        >
          <Stack direction="row" spacing={1.5} alignItems="center">
            <WhatshotIcon fontSize="small" color="primary" />
            <Chip
              label="New independent Proof-of-Work chain"
              size="small"
              sx={{
                borderRadius: 999,
                fontSize: "0.7rem",
                bgcolor: "rgba(0,0,0,0.35)",
                border: "1px solid rgba(255,255,255,0.18)",
              }}
            />
          </Stack>

          <Grid container spacing={4} alignItems="center">
            {/* Left column: main message */}
            <Grid size={{ xs: 12, md: 7 }}>
              <Stack spacing={3}>
                <Typography variant="h2" sx={{ lineHeight: 1.05 }}>
                  Proof-of-Work that{" "}
                  <Box component="span" sx={{ color: "primary.main" }}>
                    belongs to miners again
                  </Box>
                </Typography>

                <Typography variant="body1" color="text.secondary">
                  Pyrrha is a fresh PoW network built around solo miners, not
                  industrial warehouses. If you have a CPU or a GPU at home,
                  you&apos;re meant to be part of the hashrate – not pushed out
                  by ASIC farms.
                </Typography>

                <Stack direction="row" spacing={2} flexWrap="wrap">
                  <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    component={RouterLink}
                    to="/mining"
                  >
                    Start as a miner
                  </Button>
                  <Button
                    variant="outlined"
                    color="secondary"
                    size="large"
                    component={RouterLink}
                    to="/developers"
                  >
                    Start as a developer
                  </Button>
                  <Button
                    size="large"
                    component="a"
                    href="https://github.com/Pyrrha-Foundation/pyrrha-coin"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Browse the node code
                  </Button>
                </Stack>
              </Stack>
            </Grid>

            {/* Right column: 3 entry cards */}
            <Grid size={{ xs: 12, md: 5 }}>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12 }}>
                  <Card
                    elevation={0}
                    sx={{
                      transition: "transform 150ms ease, box-shadow 150ms ease",
                      "&:hover": {
                        transform: "translateY(-3px)",
                        boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                      },
                    }}
                  >
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <StorageIcon color="primary" />
                        <Box>
                          <Typography variant="subtitle1">
                            Run a Pyrrha node
                          </Typography>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mt: 0.5 }}
                          >
                            Use the reference client or container images to join
                            the network and validate blocks yourself.
                          </Typography>
                        </Box>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Card
                    elevation={0}
                    sx={{
                      transition: "transform 150ms ease, box-shadow 150ms ease",
                      "&:hover": {
                        transform: "translateY(-3px)",
                        boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                      },
                    }}
                  >
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <BoltIcon color="secondary" />
                        <Box>
                          <Typography variant="subtitle1">
                            Mine with home hardware
                          </Typography>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mt: 0.5 }}
                          >
                            Memory-hard PoW makes CPUs and GPUs useful again,
                            keeping the playing field closer to fair.
                          </Typography>
                        </Box>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Card
                    elevation={0}
                    sx={{
                      transition: "transform 150ms ease, box-shadow 150ms ease",
                      "&:hover": {
                        transform: "translateY(-3px)",
                        boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                      },
                    }}
                  >
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <PeopleAltIcon color="primary" />
                        <Box>
                          <Typography variant="subtitle1">
                            Help shape the chain
                          </Typography>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mt: 0.5 }}
                          >
                            Pyrrha is still pre-mainnet. Feedback from early
                            miners and developers will directly influence
                            parameters and tooling.
                          </Typography>
                        </Box>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>

        {/* ====================== ROLE TABS (MINER / DEV / COMMUNITY) ====================== */}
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
              Choose how you join Pyrrha
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Different entry paths, same goal — a fairer Proof-of-Work network.
            </Typography>
            <Tabs
              value={audienceTab}
              onChange={(_, v) => setAudienceTab(v)}
              textColor="inherit"
              indicatorColor="primary"
              sx={{ mt: 1 }}
            >
              <Tab
                label="As a miner"
                value="miner"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
              <Tab
                label="As a developer"
                value="dev"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
              <Tab
                label="As a community member"
                value="community"
                sx={{ textTransform: "none", fontSize: 14 }}
              />
            </Tabs>
          </Box>

          <Box sx={{ p: 3 }}>
            {audienceTab === "miner" && (
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography variant="subtitle1" gutterBottom>
                    What you can do
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    • Run the reference node or Docker image at home. <br />
                    • Join the private devnet (&quot;pyrrhanet&quot;) once it&apos;s
                    live. <br />
                    • Test mining performance with CPUs and GPUs and provide
                    feedback. <br />
                    • Help tune difficulty, block templates, and reward curves.
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography variant="subtitle1" gutterBottom>
                    What you get out of it
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    • A network intentionally designed so home rigs matter.{" "}
                    <br />
                    • Transparent emission — it&apos;s all in the code. <br />
                    • A chance to influence parameters before mainnet. <br />
                    • A community of people trying to keep PoW human-first.
                  </Typography>
                </Grid>
              </Grid>
            )}

            {audienceTab === "dev" && (
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography variant="subtitle1" gutterBottom>
                    Build with the node
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    • Fork the Pyrrha node and run local devnets. <br />
                    • Experiment with consensus &amp; emission parameters.{" "}
                    <br />
                    • Contribute to tooling: explorers, dashboards, miners.{" "}
                    <br />
                    • Help shape APIs, docs, and developer workflows.
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography variant="subtitle1" gutterBottom>
                    Infrastructure angle
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    • Docker- and Kubernetes-friendly deployment for small
                    clusters. <br />
                    • Clean separation between mainnet / testnet / pyrrhanet.{" "}
                    <br />
                    • Clear roadmap items for RPC stability and monitoring.{" "}
                    <br />
                    • A chance to architect the ecosystem from day zero.
                  </Typography>
                </Grid>
              </Grid>
            )}

            {audienceTab === "community" && (
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography variant="subtitle1" gutterBottom>
                    Not a miner? Still useful.
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    • Help test wallets and basic UX flows. <br />
                    • Provide feedback on docs and onboarding guides. <br />
                    • Join discussions around fair mining and governance.{" "}
                    <br />
                    • Spread the word to home miners and open-source hackers.
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography variant="subtitle1" gutterBottom>
                    Early community goals
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    • Keep expectations realistic — Pyrrha starts experimental.{" "}
                    <br />
                    • Focus on sustainability over hype. <br />
                    • Encourage open, transparent decision-making. <br />
                    • Build a culture that values small miners first.
                  </Typography>
                </Grid>
              </Grid>
            )}
          </Box>
        </Box>

        {/* ====================== CHAIN AT A GLANCE ====================== */}
        <Box sx={{ mb: 5 }}>
          <Card elevation={0}>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                Chain at a glance
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 2 }}
              >
                A quick technical snapshot of the Pyrrha main parameters.
              </Typography>

              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                  <Box
                    sx={{
                      borderRadius: 2,
                      p: 2,
                      bgcolor: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.05)",
                    }}
                  >
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      gutterBottom
                    >
                      Block target
                    </Typography>
                    <Typography variant="h6">2 minutes</Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                  <Box
                    sx={{
                      borderRadius: 2,
                      p: 2,
                      bgcolor: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.05)",
                    }}
                  >
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      gutterBottom
                    >
                      Emission style
                    </Typography>
                    <Typography variant="h6">Step-down + tail reward</Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                  <Box
                    sx={{
                      borderRadius: 2,
                      p: 2,
                      bgcolor: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.05)",
                    }}
                  >
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      gutterBottom
                    >
                      Target supply
                    </Typography>
                    <Typography variant="h6">≈ 2.1B PYRR</Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                  <Box
                    sx={{
                      borderRadius: 2,
                      p: 2,
                      bgcolor: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.05)",
                    }}
                  >
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      gutterBottom
                    >
                      Focus
                    </Typography>
                    <Typography variant="h6">
                      Solo miners & devnet labs
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Box>

        {/* ====================== WHY PYRRHA? + ACCORDIONS ====================== */}
        <Box sx={{ mb: 5 }}>
          <Grid container spacing={4} alignItems="stretch">
            <Grid size={{ xs: 12, md: 7 }}>
              <Card elevation={0} sx={{ height: "100%" }}>
                <CardContent>
                  <Typography variant="h5" gutterBottom>
                    Why does this chain exist?
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Many modern PoW networks are either heavily ASIC-dominated
                    or hard to experiment with. Pyrrha is an attempt to keep PoW
                    accessible by:
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1.5, ml: 2 }}
                  >
                    • Tuning the algorithm and parameters so home rigs still
                    matter. <br />
                    • Making private devnets easy, so you can run your own small
                    networks. <br />
                    • Keeping tokenomics simple and auditable from the codebase.{" "}
                    <br />
                    • Treating miners, node operators, and developers as the
                    core of the project – not as an afterthought.
                  </Typography>

                  <Divider sx={{ my: 2 }} />

                  <Accordion
                    disableGutters
                    sx={{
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
                        How will Pyrrha stay ASIC-resistant?
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails sx={{ px: 2, pt: 0, pb: 2 }}>
                      <Typography variant="body2" color="text.secondary">
                        The chain starts from a memory-hard, GPU/CPU-friendly
                        algorithm and will regularly re-evaluate parameters
                        based on miner feedback. The goal is not to be
                        &quot;ASIC-proof&quot; forever but to keep the advantage
                        of specialized hardware small enough that home rigs
                        remain relevant.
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
                        What&apos;s the philosophy on premine and dev funds?
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails sx={{ px: 2, pt: 0, pb: 2 }}>
                      <Typography variant="body2" color="text.secondary">
                        The initial iteration aims for a clean, auditable
                        emission with either no premine or a very small,
                        clearly-documented allocation for infrastructure. Any
                        changes to that model should be visible in the code and
                        openly discussed.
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
                        How experimental is the project right now?
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails sx={{ px: 2, pt: 0, pb: 2 }}>
                      <Typography variant="body2" color="text.secondary">
                        At this stage Pyrrha is pre-mainnet and focused on
                        getting the fundamentals right: chain identity,
                        emission, devnet tooling, and miner experience. It
                        should be treated as an experiment, not as a finished or
                        investable product.
                      </Typography>
                    </AccordionDetails>
                  </Accordion>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, md: 5 }}>
              <Card elevation={0} sx={{ height: "100%" }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Mythology tie-in
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    In the old story, Pyrrha and Deucalion walk through a silent
                    world after a great flood, throwing stones that turn back
                    into people.
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1.5 }}
                  >
                    The chain borrows that image: after a flood of mining farms,
                    Pyrrha tries to repopulate Proof-of-Work with individuals,
                    home setups, and small communities running their own
                    hardware.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>

        {/* ====================== ROADMAP SNAPSHOT ====================== */}
        <Box sx={{ mb: 6 }}>
          <Card elevation={0}>
            <CardContent>
              <Stack
                direction="row"
                spacing={1.5}
                alignItems="center"
                sx={{ mb: 2 }}
              >
                <TimelineIcon fontSize="small" color="primary" />
                <Typography variant="h5">Current roadmap snapshot</Typography>
              </Stack>

              <Grid
                container
                spacing={3}
                sx={{
                  position: "relative",
                }}
              >
                {/* decorative connecting line on large screens */}
                <Box
                  sx={{
                    display: { xs: "none", md: "block" },
                    position: "absolute",
                    top: "50%",
                    left: "8%",
                    right: "8%",
                    height: 2,
                    bgcolor: "rgba(255,255,255,0.06)",
                    zIndex: 0,
                  }}
                />

                <Grid size={{ xs: 12, md: 4 }} sx={{ zIndex: 1 }}>
                  <Box sx={{ mb: { xs: 2, md: 0 } }}>
                    <Typography
                      variant="overline"
                      color="secondary.main"
                      sx={{ display: "block" }}
                    >
                      Phase 1
                    </Typography>
                    <Typography variant="subtitle1">
                      Identity & constants
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 1 }}
                    >
                      Rename the fork to Pyrrha, define network IDs, pick ports,
                      implement the emission curve and configure the genesis
                      block.
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }} sx={{ zIndex: 1 }}>
                  <Box sx={{ mb: { xs: 2, md: 0 } }}>
                    <Typography
                      variant="overline"
                      color="secondary.main"
                      sx={{ display: "block" }}
                    >
                      Phase 2
                    </Typography>
                    <Typography variant="subtitle1">Private devnet</Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 1 }}
                    >
                      Introduce a dedicated &quot;pyrrhanet&quot; mode, run 1–3
                      node clusters, test mining rewards and transactions, and
                      refine configs.
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }} sx={{ zIndex: 1 }}>
                  <Box>
                    <Typography
                      variant="overline"
                      color="secondary.main"
                      sx={{ display: "block" }}
                    >
                      Phase 3
                    </Typography>
                    <Typography variant="subtitle1">Public testnet</Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 1 }}
                    >
                      Publish binaries and containers, open faucets, and invite
                      miners and developers to stress-test before a fair mainnet
                      launch.
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </AppLayout>
  );
};

export default Home;
