import { MapLocation } from './MapLocation';

import LogoIcon from 'public/assets/svg/logo_old.svg';

import styles from './styles.module.scss';

export const OurMapLocation = () => {
  return (
    <MapLocation
      className={styles.ourMapLocation}
      defaultCenter={{
        lat: 55.71417118613715,
        lng: 37.66921307205599,
      }}
      markerPosition={{
        lat: 55.71417118613715,
        lng: 37.66921307205599,
      }}
      defaultZoom={17}
    >
      <LogoIcon width={56} height={48} />
    </MapLocation>
  );
};
