export default function UserAvatar({ name = 'U', size = '40px', photo = null }) {
  const initial = name ? name.charAt(0).toUpperCase() : 'U';

  const style = {
    width: size,
    height: size,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: `calc(${size} * 0.45)`,
    background: photo ? `url(${photo}) center/cover no-repeat` : 'linear-gradient(135deg, #3949ab, #1a237e)',
    color: '#fff',
    border: '2px solid #ffffff',
    boxShadow: '0 2px 4px rgba(0,0,0,0.15)',
    flexShrink: 0
  };

  return <div style={style}>{!photo && initial}</div>;
}
