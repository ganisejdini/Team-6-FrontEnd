import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Coffee,
  Footprints,
  Eye,
  MapPin,
  Plus,
  Search,
  Star,
} from 'lucide-react';
import PinMap from '../components/PinMap';
import { media } from '../api/client';
export const categories = ['Coffee', 'Activities', 'Sights'];
export default function Home({ items }) {
  const [query, setQuery] = useState(''),
    [category, setCategory] = useState(''),
    [sort, setSort] = useState('recent');
  const navigate = useNavigate();
  const visible = items
    .filter(
      (item) =>
        (!category || item.category === category) &&
        [item.title, item.location, item.description]
          .join(' ')
          .toLowerCase()
          .includes(query.toLowerCase()),
    )
    .sort((a, b) =>
      sort === 'rating' ? b.rating - a.rating : b.date.localeCompare(a.date),
    );
  const icons = [Coffee, Footprints, Eye];
  return (
    <>
      <div className="heading">
        <h1>Your PinStory</h1>
        <Link className="primary" to="/new">
          <Plus size={18} /> Add experience
        </Link>
      </div>
      <div className="filters">
        <label className="search">
          <Search size={18} />
          <input
            aria-label="Search experiences"
            placeholder="Search experiences or places"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        {categories.map((c, i) => {
          const Icon = icons[i];
          return (
            <button
              aria-pressed={category === c}
              className={'chip c' + i}
              key={c}
              onClick={() => setCategory(c === category ? '' : c)}
            >
              <Icon size={17} />
              {c}
            </button>
          );
        })}
      </div>
      <PinMap items={visible} onOpen={(id) => navigate('/experience/' + id)} />
      <div className="heading small">
        <h2>
          Experiences <span>{visible.length}</span>
        </h2>
        <select
          aria-label="Sort experiences"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="recent">Most recent</option>
          <option value="rating">Highest rated</option>
        </select>
      </div>
      <div className="cards">
        {visible.map((item) => (
          <Link className="card" key={item.id} to={'/experience/' + item.id}>
            {item.pictures[0] ? (
              <img
                className="cover"
                src={media(item.pictures[0].url)}
                alt={item.location}
              />
            ) : (
              <div className="place-icon">
                <MapPin size={32} />
              </div>
            )}
            <div>
              <small>
                {item.category} · {item.date}
              </small>
              <h3>{item.title}</h3>
              <p>{item.location}</p>
            </div>
            <span className="score">
              <Star size={14} />
              {item.rating ? item.rating.toFixed(1) : '—'}
            </span>
          </Link>
        ))}
      </div>
      {!visible.length && <p>No experiences match your search.</p>}
    </>
  );
}
