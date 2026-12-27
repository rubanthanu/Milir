export async function checkFile(file) {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
    throw new Error('Choose a JPG, PNG or WebP file up to 5 MB.')
  }
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = url
    await img.decode()
  } catch {
    throw new Error('Could not open this image. Try a different photo.')
  } finally {
    URL.revokeObjectURL(url)
  }
}
