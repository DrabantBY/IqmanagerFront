import React from 'react';
import TableCell from '@mui/material/TableCell';
import { City } from '../../model/types';

interface RegionRowProps {
  city: City;
}

const RegionRow: React.FC<RegionRowProps> = ({ city }) => {

  return (
    <>
      <TableCell>{(city.cityName ?? '')}</TableCell>
      <TableCell>{(city.regionName ?? '')}</TableCell>
      <TableCell>{(city.countryName ?? '')}</TableCell>
    </>
  );
};

export default RegionRow;
