import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PinMap from '../components/PinMap';
import { categories } from './Home';
import { api, inputData } from '../api/client';
export default function Create({ run }) {
  const navigate = useNavigate(),
    [position, setPosition] = useState([40.631, 22.946]);
  function save(e) {
    e.preventDefault();
    const fields = inputData(e.currentTarget);
    run(async () => {
      await api('post', '/experiences', {
        ...fields,
        lat: position[0],
        lng: position[1],
      });
      navigate('/');
    }, 'Experience created!');
  }
  return (
    <>
      <Link to="/">← Your PinStory</Link>
      <h1>Create new experience</h1>
      <div className="split">
        <section>
          <h2>Pin the location</h2>
          <p>Tap the map or drag the pin to your spot.</p>
          <PinMap position={position} onPick={setPosition} />
        </section>
        <form className="panel" onSubmit={save}>
          <label>
            Location
            <input
              required
              name="location"
              placeholder="Place or street name"
              maxLength="200"
            />
          </label>
          <label>
            Date
            <input type="date" name="date" required />
          </label>
          <label>
            Title (optional)
            <input name="title" maxLength="200" />
          </label>
          <label>
            Category
            <select name="category">
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            Visibility
            <select name="visibility">
              <option value="public">Public</option>
              <option value="private">Private</option>
            </select>
          </label>
          <div className="actions">
            <button className="primary">Save experience</button>
            <Link to="/">Cancel</Link>
          </div>
        </form>
      </div>
    </>
  );
}
