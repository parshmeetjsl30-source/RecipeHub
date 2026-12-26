import React from 'react';
import {Alert,Button,CircularProgress,Box,Typography} from '@mui/material';
export default function Results({state,retry,children}){if(state.loading)return <Box role="status" sx={{py:6,textAlign:'center'}}><CircularProgress/><Typography>Loading recipes…</Typography></Box>;if(state.error)return <Alert severity="error" action={<Button color="inherit" onClick={retry}>Retry</Button>}>{state.error}</Alert>;if(!state.meals.length)return <Alert severity="info">No results found. Try another search.</Alert>;return children;}
