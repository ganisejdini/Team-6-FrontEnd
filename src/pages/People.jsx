import { api } from '../api/client';
export default function People({ users, me, run }) {
  return (
    <>
      <h1>People</h1>
      <div className="split">
        <section className="panel">
          <h2>Directory</h2>
          {users
            .filter((u) => u.id !== me.id)
            .map((u) => (
              <div className="row" key={u.id}>
                <div>
                  <strong>
                    {u.name} {u.surname}
                  </strong>
                  <small>
                    {u.mutual ? 'Mutual follower' : u.profileType + ' profile'}
                  </small>
                </div>
                <button
                  disabled={u.pending}
                  onClick={() =>
                    run(
                      () =>
                        u.follows
                          ? api(
                              'delete',
                              '/users/' + u.id + '/followers/' + me.id,
                            )
                          : api('post', '/users/' + u.id + '/followers', {
                              followerID: me.id,
                            }),
                      'Follow status updated',
                    )
                  }
                >
                  {u.follows ? 'Unfollow' : u.pending ? 'Requested' : 'Follow'}
                </button>
              </div>
            ))}
        </section>
        <section className="panel">
          <h2>Follow requests</h2>
          {!me.requests.length && <p>No pending requests.</p>}
          {me.requests.map((id) => (
            <div key={id}>
              <strong>{users.find((u) => u.id === id)?.name}</strong>
              <div className="actions">
                {['accept', 'reject'].map((action) => (
                  <button
                    key={action}
                    onClick={() =>
                      run(
                        () =>
                          api(
                            'put',
                            '/users/' + me.id + '/followers/requests/' + id,
                            { action },
                          ),
                        'Request processed',
                      )
                    }
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <h2>Notifications</h2>
          {me.notifications.length ? (
            me.notifications.map((n) => <p key={n.id}>{n.message}</p>)
          ) : (
            <p>No notifications yet.</p>
          )}
        </section>
      </div>
    </>
  );
}
