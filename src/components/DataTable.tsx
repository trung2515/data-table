import { EStatus } from "../utils/generate";
import {
  Box,
  Chip,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Tooltip,
} from "@mui/material";
import * as React from "react";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { allRowsState, pageSizeState, visibleCountState } from "../state/atoms";
import { hasMoreSelector, visibleRowsSelector } from "../state/selectors";

export default function DataTable() {
  const rows = useRecoilValue(visibleRowsSelector);
  const allRows = useRecoilValue(allRowsState);
  const hasMore = useRecoilValue(hasMoreSelector);
  const pageSize = useRecoilValue(pageSizeState);

  const setVisibleCount = useSetRecoilState(visibleCountState);

  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const sentinelRef = React.useRef<HTMLTableRowElement | null>(null);
  const observerRef = React.useRef<IntersectionObserver | null>(null);
  const loadingRef = React.useRef(false);

  React.useEffect(() => {
    const container = containerRef.current;
    const sentinel = sentinelRef.current;
    if (!container || !sentinel) return;

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        if (loadingRef.current) return;
        if (!hasMore) return;

        loadingRef.current = true;
        observerRef.current?.unobserve(sentinel);
        setVisibleCount((c) => Math.min(c + pageSize, allRows.length));
      },
      {
        root: container,
        rootMargin: "0px 0px 300px 0px",
        threshold: 0,
      }
    );

    observerRef.current.observe(sentinel);
    return () => observerRef.current?.disconnect();
  }, [allRows.length, hasMore, pageSize, setVisibleCount]);

  React.useEffect(() => {
    if (!loadingRef.current) return;
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    loadingRef.current = false;
    observerRef.current?.observe(sentinel);
  }, [rows.length]);

  return (
    <Box sx={{ width: "100%" }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
        <Typography variant="h6">Data Table</Typography>
        <Typography variant="body2" color="text.secondary">
          Showing {rows.length.toLocaleString()} / {allRows.length.toLocaleString()}
        </Typography>
      </Stack>

      <TableContainer
        component={Paper}
        elevation={0}
        variant="outlined"
        sx={{ height: '75vh', overflow: "auto", borderRadius: 2 }}
        ref={containerRef}
      >
        <Table
          stickyHeader
          size="small"
          aria-label="data table"
          sx={{
            "& thead th": {
              bgcolor: "background.paper",
              fontWeight: 600,
              borderBottom: (t) => `1px solid ${t.palette.divider}`,
            },
            "& tbody tr:hover": {
              bgcolor: "action.hover",
            },
            "& tbody td": {
              py: 1.0,
            },
            "& tbody tr:nth-of-type(odd)": {
              backgroundColor: "rgba(0,0,0,0.02)",
            },
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell width={80}>No</TableCell>
              <TableCell width={180}>ID</TableCell>
              <TableCell width={'100%'}>Bio</TableCell>
              <TableCell width={220}>Name</TableCell>
              <TableCell width={150}>Language</TableCell>
              <TableCell width={120}>Version</TableCell>
              <TableCell width={160}>State</TableCell>
              <TableCell width={200}>Created</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id} hover>
                <TableCell>{row.idx + 1}</TableCell>

                <TableCell
        
                >
                  <Typography variant="body2" noWrap title={row.id}>
                    {row.id}
                  </Typography>
                </TableCell>

                <TableCell>
                  <Tooltip title={row.bio} placement="top" arrow>
                    <Typography variant="body2" noWrap sx={{ maxWidth: 560 }}>
                      {row.bio}
                    </Typography>
                  </Tooltip>
                </TableCell>

                <TableCell>
                  <Typography variant="body2" noWrap title={row.name}>
                    {row.name}
                  </Typography>
                </TableCell>

                <TableCell>
                  <Typography variant="body2">{row.language}</Typography>
                </TableCell>

                <TableCell>
                  <Typography variant="body2">{row.version}</Typography>
                </TableCell>

                <TableCell>
                  <Chip
                    label={row.state}
                    size="small"
                    color={
                      row.state === EStatus.Success
                        ? "success"
                        : row.state === EStatus.Pending
                        ? "warning"
                        : row.state === EStatus.Error
                        ? "error"
                        : "info"
                    }
                    variant="outlined"
                  />
                </TableCell>

                <TableCell>
                  <Typography variant="body2">{new Date(row.createdDate).toLocaleString()}</Typography>
                </TableCell>
              </TableRow>
            ))}

            <TableRow ref={sentinelRef}>
              <TableCell colSpan={8} align="center" sx={{ py: 2 }}>
                {hasMore ? (
                  <Typography variant="body2" color="text.secondary">
                    Loading more…
                  </Typography>
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    End of list 
                  </Typography>
                )}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
