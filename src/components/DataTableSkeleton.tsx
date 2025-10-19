import {
    Box,
    Paper,
    Skeleton,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
} from "@mui/material";
import { useMemo } from "react";


export default function DataTableWithSkeleton() {

  const skeletonCount = 20
  const skeletonIndexes = useMemo(
    () => Array.from({ length: skeletonCount }, (_, i) => i),
    [skeletonCount]
  );


  return (
    <Box sx={{ width: "100%" }}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 1 }}
      >
        <Typography variant="h6">Data Table</Typography>
        <Typography variant="body2" color="text.secondary">
          Showing 0 / 0
        </Typography>
      </Stack>

      <TableContainer
        component={Paper}
        variant="outlined"
        sx={{ height: "75%", overflow: "auto", borderRadius: 2 }}
      >
        <Table
          stickyHeader
          size="small"
          aria-label="data table"
          sx={{
            tableLayout: "fixed",
            "& thead th": {
              fontWeight: 600,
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

          <TableBody
            sx={{
              minHeight:'75%',
              transition: "opacity 220ms ease",
            }}
          >
            <>
              {skeletonIndexes.map((i) => (
                <TableRow key={`sk-${i}`}>
                  <TableCell>
                    <Skeleton variant="text" width={20} />
                  </TableCell>
                  <TableCell>
                    <Skeleton variant="text" width={120} />
                  </TableCell>
                  <TableCell>
                    <Skeleton variant="text" width="100%" />
                  </TableCell>
                  <TableCell>
                    <Skeleton variant="text" width={140} />
                  </TableCell>
                  <TableCell>
                    <Skeleton variant="text" width={80} />
                  </TableCell>
                  <TableCell>
                    <Skeleton variant="text" width={40} />
                  </TableCell>
                  <TableCell>
                    <Skeleton variant="text" width={80} />
                  </TableCell>
                  <TableCell>
                    <Skeleton variant="text" width={120} />
                  </TableCell>
                </TableRow>
              ))}
            </>
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
