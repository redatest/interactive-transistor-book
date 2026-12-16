import React from 'react';
import { HomeViewProps, RisoHomeView } from './home/RisoHomeView';

export const TrackSelectorView: React.FC<HomeViewProps> = (props) => {
  return <RisoHomeView {...props} />;
};
