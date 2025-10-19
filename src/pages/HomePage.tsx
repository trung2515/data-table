import { Box } from '@mui/material';
import * as React from 'react';
import { useSetRecoilState } from 'recoil';
import { fetchAndNormalize } from '../api/fetchData';
import DataTable from '../components/DataTable';
import { allRowsState } from '../state/atoms';

export default function HomePage() {
  const setAllTableData = useSetRecoilState(allRowsState);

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
       <DataTable />
    </Box>
  );
}
