import React, { memo, useEffect, useState } from 'react';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import BackspaceIcon from '@mui/icons-material/Backspace';
import { useAtom } from 'jotai';
import {
  clearDataSearchAtom,
  dataSearchAtom,
  jobIdAtom,
  jobsOrderAtom,
} from '@/atoms/workspaces';
import { OrderEnum } from '@/typings/gql';
import { MenuItem } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import dayjs from 'dayjs';
import { useUpdateAtom } from 'jotai/utils';

const useStyles = makeStyles((theme) => ({
  root: {
    marginBottom: theme.spacing(1),
    padding: theme.spacing(1),
  },
  statuses: {
    display: 'flex',
    justifyContent: 'flex-start',
    maxWidth: '100%',
    overflowX: 'auto',
    flexWrap: 'nowrap',
    marginBottom: theme.spacing(1),
    '-webkit-overflow-scrolling': 'touch',
    '& > *': {
      margin: theme.spacing(0.5),
    },
  },
  count: {
    width: 'auto !important',
    backgroundColor: 'transparent !important',
    display: 'flex',
    alignItems: 'center',
  },
  textFields: {
    display: 'flex',
    flexWrap: 'wrap',
    marginBottom: theme.spacing(1),
    '& > *': {
      marginRight: theme.spacing(1),
      marginTop: theme.spacing(1),
    },
  },
  sortField: {
    minWidth: '90px',
  },
  dataSearchField: {
    flex: 1,
    width: 'auto !important',
  },
  dataSearchTip: {
    marginBottom: theme.spacing(1),
  },
  dateTimeInput: {
    flex: 1,
    minWidth: 0,
    '& input[type="datetime-local"]::-webkit-calendar-picker-indicator': {
      cursor: 'pointer',
      filter: theme.palette.mode === 'dark' ? 'invert(1)' : 'none',
    },
  },
}));

const DataSearch = () => {
  const cls = useStyles();
  const [, changeAtomSearch] = useAtom(dataSearchAtom);
  const clearSearch = useUpdateAtom(clearDataSearchAtom);
  const [searchValue, setSearchValue] = useState('');
  const [jobId, setJobId] = useState('');
  const [, changeJobId] = useAtom(jobIdAtom);
  const [order, changeOrder] = useAtom(jobsOrderAtom);
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');

  const clearJobId = () => {
    setJobId('');
    changeJobId('');
  };

  const onClearAll = () => {
    clearSearch();
    setSearchValue('');
    clearJobId();
    setStartDate('');
    setEndDate('');
  };

  useEffect(() => {
    onClearAll();
  }, []);

  return (
    <div className={cls.textFields}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          width: '100%',
        }}
      >
        <TextField
          value={jobId}
          onChange={(e) => {
            setJobId(e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              changeJobId((e.target as HTMLInputElement).value);
            }
          }}
          label="Job ID"
          variant="outlined"
          id="jobs-filters_id"
          size="small"
        />

        <TextField
          variant="outlined"
          size="small"
          className={cls.sortField}
          value={order}
          onChange={(e) => {
            changeOrder(e.target.value as OrderEnum);
          }}
          select
          label="Order"
          id="jobs-filters_order"
        >
          <MenuItem value={OrderEnum.Desc}>DESC</MenuItem>
          <MenuItem value={OrderEnum.Asc}>ASC</MenuItem>
        </TextField>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          width: '100%',
        }}
      >
        <TextField
          type="datetime-local"
          label="Start Date"
          value={startDate}
          onChange={(e) => {
            const date = dayjs(e.target.value);
            if (!date.isValid()) {
              setStartDate('');
              return;
            }
            setStartDate(date.format('YYYY-MM-DDTHH:mm'));
          }}
          fullWidth
          margin="dense"
          data-testid="start-date-input"
          InputLabelProps={{ shrink: true }}
          className={cls.dateTimeInput}
        />
        <TextField
          type="datetime-local"
          label="End Date"
          value={endDate}
          onChange={(e) => {
            const date = dayjs(e.target.value);
            if (!date.isValid()) {
              setEndDate('');
              return;
            }
            setEndDate(date.format('YYYY-MM-DDTHH:mm'));
          }}
          fullWidth
          margin="dense"
          data-testid="end-date-input"
          InputLabelProps={{ shrink: true }}
          className={cls.dateTimeInput}
        />
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          width: '100%',
          marginTop: 8,
        }}
      >
        <TextField
          className={cls.dataSearchField}
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          label="Search"
          variant="outlined"
          id="jobs-filters_data-search-key"
          autoComplete="off"
          size="small"
          fullWidth
          InputProps={{
            endAdornment: null,
            sx: { minWidth: 0 },
          }}
        />
        <Tooltip title="Clear all">
          <span>
            <IconButton
              onClick={onClearAll}
              size="small"
              aria-label="clear-all"
            >
              <BackspaceIcon fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>
        <Tooltip title="Search">
          <span>
            <IconButton
              onClick={() => {
                changeJobId(jobId);
                const query = [];

                const sDate = dayjs(startDate);
                const eDate = dayjs(endDate);
                if (sDate.isValid()) {
                  const startDateIso = sDate.toISOString();
                  query.push(
                    `(opts.timestamp >= $toMillis('${startDateIso}'))`
                  );
                }
                if (eDate.isValid()) {
                  const endDateIso = eDate.toISOString();
                  query.push(`(opts.timestamp <= $toMillis('${endDateIso}'))`);
                }

                query.push(searchValue);
                const queryStr = query
                  .filter((q) => q.trim().length > 0)
                  .join(' and ');

                console.log({ queryStr });
                changeAtomSearch(queryStr);
              }}
              size="small"
              aria-label="search"
              data-testid="search-btn"
              style={{ marginLeft: 2 }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </IconButton>
          </span>
        </Tooltip>
      </div>
    </div>
  );
};
export default memo(DataSearch);
