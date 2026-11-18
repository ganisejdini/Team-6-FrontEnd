/** Read a local JPG or PNG for an optional profile picture. */
export function readPhoto(file) {
  if (!['image/png', 'image/jpeg'].includes(file.type) || file.size > 2097152)
    throw new Error('Please upload a valid JPG or PNG under 2 MB');
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Could not read photo'));
    reader.readAsDataURL(file);
  });
}
