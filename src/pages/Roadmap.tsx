import React from "react";
import {
  Typography,
  Box,
  Stack,
  Card,
  CardContent,
  Chip,
} from "@mui/material";

import TimelineIcon from "@mui/icons-material/Timeline";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import BuildCircleIcon from "@mui/icons-material/BuildCircle";
import ScienceIcon from "@mui/icons-material/Science";
import PublicIcon from "@mui/icons-material/Public";

import AppLayout from "../layout/AppLayout";
import HubIcon from "@mui/icons-material/Hub";

const Roadmap: React.FC = () => {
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
          <Stack direction="row" spacing={1.2} alignItems="center" mb={2}>
            <TimelineIcon color="primary" fontSize="small" />
            <Chip
              label="Development Roadmap"
              size="small"
              sx={{
                borderRadius: 999,
                bgcolor: "rgba(0,0,0,0.35)",
                border: "1px solid rgba(255,255,255,0.2)",
                fontSize: "0.7rem",
              }}
            />
          </Stack>

          <Stack spacing={2.5} sx={{ maxWidth: "800px" }}>
            <Typography variant="h3" sx={{ fontWeight: 600 }}>
              Pyrrha <Box component="span" sx={{ color: "primary.main" }}>Roadmap</Box>
            </Typography>

            <Typography variant="body1" color="text.secondary">
              The Pyrrha roadmap is intentionally simple and focused on
              correctness, identity, testing, and a fair launch. Each phase
              represents a concrete technical milestone.
            </Typography>
          </Stack>
        </Box>

        {/* =======================================================
           ROADMAP CARDS (Stack pattern)
        ======================================================== */}
        <Stack spacing={3}>
          {/* ===== PHASE 1 ===== */}
          <Card elevation={0} sx={{ borderRadius: 2 }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                <BuildCircleIcon color="primary" />
                <Typography variant="h5">Phase 1 – Chain Constants & Identity</Typography>
              </Stack>

              <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                • Rebrand codebase to Pyrrha (names, builds, README). <br />
                • Set network magic bytes, protocol version, default ports. <br />
                • Implement Pyrrha emission contract in code. <br />
                • Build new genesis block (timestamp, coinbase message, initial distribution). <br />
              </Typography>
            </CardContent>
          </Card>

          {/* ===== PHASE 2 ===== */}
          <Card elevation={0} sx={{ borderRadius: 2 }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                <ScienceIcon color="secondary" />
                <Typography variant="h5">Phase 2 – Private Devnet / Regtest</Typography>
              </Stack>

              <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                • Add &quot;pyrrhanet&quot; dev mode. <br />
                • Configure fixed difficulty + local-only seeds. <br />
                • Launch 1–3 node local clusters. <br />
                • Validate mining, block production, and balances. <br />
                • Run transactional tests (address creation → send → confirm). <br />
              </Typography>
            </CardContent>
          </Card>

          {/* ===== PHASE 3 ===== */}
          <Card elevation={0} sx={{ borderRadius: 2 }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                <PublicIcon color="primary" />
                <Typography variant="h5">Phase 3 – Public Testnet</Typography>
              </Stack>

              <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                • Deploy public testnet nodes with configs. <br />
                • Provide binaries or container images. <br />
                • Introduce faucets, explorers, telemetry. <br />
                • Invite community to stress-test mining + transaction flow. <br />
              </Typography>
            </CardContent>
          </Card>

          {/* ===== PHASE 4 ===== */}
          <Card elevation={0} sx={{ borderRadius: 2 }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                <RocketLaunchIcon color="secondary" />
                <Typography variant="h5">Phase 4 – Mainnet Launch</Typography>
              </Stack>

              <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                • Finalize genesis parameters. <br />
                • Publish signed mainnet binaries + containers. <br />
                • Announce fair mining launch window for solo miners. <br />
                • Monitor performance; adjust non-consensus configs as needed. <br />
              </Typography>
            </CardContent>
          </Card>

          {/* ===== PHASE 5 ===== */}
          <Card elevation={0} sx={{ borderRadius: 2 }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                <HubIcon color="primary" />
                <Typography variant="h5">Phase 5 – Ecosystem & Tooling</Typography>
              </Stack>

              <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                • Build explorers, dashboards & monitoring. <br />
                • Release user-friendly wallets + mining tools. <br />
                • Publish developer APIs + SDKs. <br />
                • (Optional) Explore light smart-contract support only if aligned
                  with Pyrrha&apos;s PoW-first philosophy. <br />
              </Typography>
            </CardContent>
          </Card>
        </Stack>
      </Box>
    </AppLayout>
  );
};

export default Roadmap;
