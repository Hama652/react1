import React from 'react';
import Card from 'react-bootstrap/Card';

const Player = (props) => {
  const { name, team, nationality, jerseyNumber, age, image } = props;

  const cardStyle = { width: '18rem', margin: '1rem', boxShadow: '0 2px 6px rgba(0,0,0,0.15)' };

  return (
    <Card style={cardStyle}>
      <Card.Img variant="top" src={image} style={{ height: 200, objectFit: 'cover' }} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <strong>Team:</strong> {team}
          <br />
          <strong>Nationality:</strong> {nationality}
          <br />
          <strong>Jersey:</strong> {jerseyNumber}
          <br />
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

Player.defaultProps = {
  name: 'Unknown',
  team: 'N/A',
  nationality: 'N/A',
  jerseyNumber: 0,
  age: 0,
  image: 'https://via.placeholder.com/300x200'
};

export default Player;
