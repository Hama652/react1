import React from 'react';
import players from './players';
import Player from './Player';

const PlayersList = () => {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', padding: '1rem' }}>
      {players.map((p, i) => (
        <Player key={`${p.name}-${i}`} {...p} />
      ))}
    </div>
  );
};

export default PlayersList;
