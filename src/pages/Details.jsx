import { readPhoto } from '../api/photo';
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Star, MapPin, Users, Camera } from 'lucide-react';
import { api, media } from '../api/client';

export function Members({ items, users, run }) {
  const { id } = useParams(),
    item = items.find((entry) => entry.id === id),
    [search, setSearch] = useState('');
  if (!item) return <p>Experience unavailable.</p>;
  const choices = users.filter(
    (u) =>
      u.mutual &&
      [u.name, u.surname, u.id]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <>
      <Link to={'/experience/' + id}>← {item.title}</Link>
      <h1>Add mutual followers</h1>
      <section className="panel narrow">
        <label>
          Search followers
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Name or username"
          />
        </label>
        {choices.map((u) => (
          <div className="row" key={u.id}>
            <div>
              <strong>
                {u.name} {u.surname}
              </strong>
              <small>@{u.id}</small>
            </div>
            <button
              disabled={item.members.includes(u.id)}
              onClick={() =>
                run(
                  () =>
                    api('post', '/experiences/' + id + '/users', {
                      userID: u.id,
                    }),
                  'User added to experience successfully',
                )
              }
            >
              {item.members.includes(u.id) ? 'Added' : 'Add'}
            </button>
          </div>
        ))}
        {!choices.length && <p>You can only add users who follow you back.</p>}
        <Link className="primary" to={'/experience/' + id}>
          Done
        </Link>
      </section>
    </>
  );
}
export default function Details({ items, users, me, run, busy }) {
  const { id } = useParams(),
    navigate = useNavigate();
  const [editing, setEditing] = useState(''),
    [deleteId, setDeleteId] = useState(null);
  const item = items.find((entry) => entry.id === id);
  if (!item)
    return (
      <>
        <Link to="/">← Your PinStory</Link>
        <h1>Experience unavailable</h1>
      </>
    );
  const path = '/experiences/' + id,
    owner = me.id === item.owner,
    participant = owner || item.members.includes(me.id);
  const name = (uid) => users.find((u) => u.id === uid)?.name || uid;
  function comment(e) {
    e.preventDefault();
    const form = e.currentTarget,
      text = form.elements.text.value;
    run(async () => {
      await api('post', path + '/comments', { text });
      form.reset();
    }, 'Comment posted');
  }
  function upload(e) {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    const data = new FormData();
    data.append('pictureFile', file);
    run(() => api('post', path + '/pictures', data), 'Picture added');
  }
  return (
    <>
      <Link to="/">← Your PinStory</Link>
      <div className="heading">
        <h1>{item.title}</h1>
        <span className="tag">{item.category}</span>
      </div>
      <p className="meta">
        <MapPin size={16} />
        {item.location} · {item.date} · {item.visibility}
      </p>
      {owner && (
        <div className="actions experience-delete">
          {deleteId === id ? (
            <>
              <p>Delete this experience and its photos and comments?</p>
              <button
                className="danger"
                disabled={busy}
                onClick={() =>
                  run(async () => {
                    await api('delete', path);
                    navigate('/', { replace: true });
                  }, 'Experience deleted')
                }
              >
                Confirm deletion
              </button>
              <button disabled={busy} onClick={() => setDeleteId(null)}>
                Cancel
              </button>
            </>
          ) : (
            <button
              className="danger"
              disabled={busy}
              onClick={() => setDeleteId(id)}
            >
              Delete experience
            </button>
          )}
        </div>
      )}
      <div className="split">
        <div className="stack">
          <section className="panel">
            <h2>Description</h2>
            {owner ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  run(
                    () =>
                      api('put', path, {
                        description: e.target.elements.description.value,
                      }),
                    'Description saved',
                  );
                }}
              >
                <textarea
                  name="description"
                  maxLength="2000"
                  defaultValue={item.description}
                  aria-label="Description"
                />
                <button>Save description</button>
              </form>
            ) : (
              <p>{item.description || 'No description yet.'}</p>
            )}
          </section>
          <section className="panel">
            <h2>
              <Camera /> Pictures
            </h2>
            <div className="gallery">
              {item.pictures.map((pic) => (
                <figure key={pic.id}>
                  <img
                    src={media(pic.url)}
                    alt={'Photo from ' + item.location}
                  />
                  {pic.owner === me.id && (
                    <>
                      <label>
                        Replace photo
                        <input
                          type="file"
                          accept="image/jpeg,image/png"
                          onChange={(e) => {
                            const file = e.target.files[0];
                            e.target.value = '';
                            if (file)
                              run(
                                async () =>
                                  api('put', path, {
                                    pictureID: pic.id,
                                    pictureFile: await readPhoto(file),
                                  }),
                                'Picture updated',
                              );
                          }}
                        />
                      </label>
                      <button
                        onClick={() =>
                          run(
                            () => api('delete', path + '/pictures/' + pic.id),
                            'Picture removed',
                          )
                        }
                      >
                        Remove photo
                      </button>
                    </>
                  )}
                </figure>
              ))}
            </div>
            {!item.pictures.length && <p>No pictures yet.</p>}
            {participant && (
              <label>
                Upload picture
                <input
                  type="file"
                  accept="image/jpeg,image/png"
                  onChange={upload}
                />
              </label>
            )}
          </section>
        </div>
        <div className="stack">
          <section className="panel">
            <h2>
              <Users /> People
            </h2>
            <p>{[item.owner, ...item.members].map(name).join(', ')}</p>
            {owner && (
              <Link to={'/experience/' + id + '/people'}>Add user</Link>
            )}
          </section>
          <section className="panel">
            <h2>Rating</h2>
            <div className="stars">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  aria-label={'Rate ' + n + ' stars'}
                  onClick={() =>
                    run(
                      () => api('put', path + '/rating', { rating: n }),
                      'Rating saved',
                    )
                  }
                >
                  <Star
                    fill={
                      n <= (item.ratings[me.id] || 0) ? 'currentColor' : 'none'
                    }
                  />
                </button>
              ))}
            </div>
            <small>
              {item.rating
                ? item.rating.toFixed(1) + ' / 5 average'
                : 'No ratings yet'}
            </small>
          </section>
          <section className="panel">
            <h2>Comments</h2>
            {item.comments.map((c) => (
              <div className="comment" key={c.id}>
                <strong>{name(c.owner)}</strong>
                {editing === c.id ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const text = e.target.elements.edit.value;
                      run(async () => {
                        await api('put', '/comments/' + c.id, { text });
                        setEditing('');
                      }, 'Comment updated');
                    }}
                  >
                    <input
                      aria-label="Edit comment"
                      name="edit"
                      defaultValue={c.text}
                      required
                    />
                    <button>Save</button>
                  </form>
                ) : (
                  <p>{c.text}</p>
                )}
                {c.owner === me.id && (
                  <div className="actions">
                    <button onClick={() => setEditing(c.id)}>Edit</button>
                    <button
                      onClick={() =>
                        run(
                          () => api('delete', '/comments/' + c.id),
                          'Comment deleted',
                        )
                      }
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            ))}
            <form onSubmit={comment}>
              <label>
                Add comment
                <input name="text" maxLength="1000" required />
              </label>
              <button>Post comment</button>
            </form>
          </section>
        </div>
      </div>
      <details className="panel options">
        <summary>Experience options</summary>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            run(async () => {
              await api('post', '/reports', {
                reason: item.id + ' — ' + form.elements.reason.value,
              });
              form.reset();
            }, 'Report submitted');
          }}
        >
          <label>
            Report inappropriate content
            <input name="reason" required placeholder="Reason" />
          </label>
          <button>Send report</button>
        </form>
      </details>
    </>
  );
}
