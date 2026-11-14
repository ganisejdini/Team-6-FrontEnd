/**
 * Coloured message box for success or error messages.
 * @param {{type?: 'error'|'success'|'info', children: React.ReactNode}} props
 */
export default function Message({ type = 'info', children }) {
  if (!children) return null;
  return <p className={`message message-${type}`} role={type === 'error' ? 'alert' : 'status'}>{children}</p>;
}
