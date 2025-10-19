import { Box } from '@mui/material';
import * as React from 'react';
import { useRecoilState } from 'recoil';
import { fetchAndNormalize } from '../api/fetchData';
import DataTable from '../components/DataTable';
import { allRowsState } from '../state/atoms';
import DataTableSkeleton from '../components/DataTableSkeleton';

export default function HomePage() {
  const [allRowsTableData,setAllTableData] = useRecoilState(allRowsState);

  const load = React.useCallback(async () => {
    try {
      const rows = await fetchAndNormalize();
      setAllTableData(rows);
    } catch {
    }
  }, [setAllTableData]);

  React.useEffect(() => {
    load()
  },[])

  return (
    <Box p={3} >
      {allRowsTableData.length === 0 ? <DataTableSkeleton /> : <DataTable></DataTable>}
    </Box>
  );
}
