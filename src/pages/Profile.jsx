import { useState } from 'react';
import { api, inputData } from '../api/client';
import { readPhoto } from '../api/photo';
export default function Profile({ me, run }) {
  const [file, setFile] = useState(null);
  function submit(e) {
    e.preventDefault();
    const data = inputData(e.currentTarget);
    run(async () => {
      if (file) data.photo = await readPhoto(file);
      await api('put', '/users/' + me.id, data);
    }, 'Personal Information saved successfully');
  }
  return (
    <>
      <h1>Personal information</h1>
      <form className="panel narrow" onSubmit={submit}>
        {me.photo && (
          <img className="avatar" alt="Current profile" src={me.photo} />
        )}
        <label>
          Profile photo (optional)
          <input
            type="file"
            accept="image/png,image/jpeg"
            onChange={(e) => setFile(e.target.files[0])}
          />
        </label>
        {[
          'name',
          'surname',
          'dateOfBirth',
          'nationality',
          'gender',
          'email',
        ].map((key) => (
          <label key={key}>
            {key === 'dateOfBirth'
              ? 'Date of birth'
              : key[0].toUpperCase() + key.slice(1)}
            <input
              name={key}
              type={
                key === 'dateOfBirth'
                  ? 'date'
                  : key === 'email'
                    ? 'email'
                    : 'text'
              }
              max={
                key === 'dateOfBirth'
                  ? new Date().toISOString().slice(0, 10)
                  : undefined
              }
              defaultValue={me[key]}
              required
            />
          </label>
        ))}
        <label>
          Profile privacy
          <select name="profileType" defaultValue={me.profileType}>
            <option value="public">Public</option>
            <option value="private">Private</option>
          </select>
        </label>
        <button className="primary">Save profile</button>
      </form>
    </>
  );
}
