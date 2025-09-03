import type { ComponentType } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';

export const apiKeyProvider = <P extends { mapId?: string }>(
  Component: ComponentType<P>,
) => {
  return (props: P) => (
    <APIProvider
      apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY ?? ''}
      language="ru"
      region="RU"
    >
      <Component {...props} mapId={process.env.NEXT_PUBLIC_GOOGLE_MAP_ID} />
    </APIProvider>
  );
};
