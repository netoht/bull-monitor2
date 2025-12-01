import React from 'react';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import makeStyles from '@mui/styles/makeStyles';
import { useQueueCounts } from './hooks';
import DataSearch from './DataSearch';
import DataSearchTip from './DataSearch/DataSearchTip';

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
  dataSearchTip: {
    marginBottom: theme.spacing(1),
  },
}));

export default function JobsFilters() {
  const cls = useStyles();
  const counts = useQueueCounts();

  return (
    <Paper className={cls.root}>
      <div className={cls.statuses}>
        {counts.map(({ value, label, isActive, onClick }, idx) => (
          <Chip
            classes={{
              avatar: cls.count,
            }}
            avatar={<div>{value}</div>}
            key={idx}
            onClick={onClick}
            color={isActive ? 'primary' : 'default'}
            label={label}
          />
        ))}
      </div>
      <DataSearchTip className={cls.dataSearchTip} />
      <DataSearch />
    </Paper>
  );
}
