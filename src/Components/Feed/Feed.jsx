import React from 'react';
import './Feed.css';
import { Link } from 'react-router-dom';
import thumbnail1 from '../../assets/thumbnail1.png';

// This array just repeats 50 items (same card)
const dummyData = Array.from({ length: 50 }, (_, i) => i);

const Feed = () => {
  return (
    <div className="feed">
      {dummyData.map((item, index) => (
        <Link key={index} to={`/video/20/4521`} className="card">
          <img src={thumbnail1} alt="thumbnail" />
          <h2>Best channel to learn coding that helps you become a web developer</h2>
          <h3>Greatstack</h3>
          <p>15k views &bull; 2 days ago</p>
        </Link>
      ))}
    </div>
  );
};

export default Feed;