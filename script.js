const input = document.getElementById('qr-input');
const image = document.getElementById('qr-image');
const placeholder = document.getElementById('placeholder');
const statusText = document.getElementById('status');
const download = document.getElementById('download-btn');

document.getElementById('generate-btn').addEventListener('click', async () => {
  const text = input.value.trim();
  if (!text) {
    statusText.textContent = 'Please enter text or a URL first.';
    input.focus();
    return;
  }

  statusText.textContent = 'Generating QR code...';
  try {
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Could not generate QR code.');

    image.src = data.image;
    image.hidden = false;
    placeholder.hidden = true;
    download.href = data.image;
    download.classList.remove('disabled');
    download.setAttribute('aria-disabled', 'false');
    statusText.textContent = 'QR code generated successfully.';
  } catch (error) {
    statusText.textContent = error.message + ' Make sure the Flask server is running.';
  }
});

document.getElementById('clear-btn').addEventListener('click', () => {
  input.value = '';
  image.removeAttribute('src');
  image.hidden = true;
  placeholder.hidden = false;
  download.href = '#';
  download.classList.add('disabled');
  download.setAttribute('aria-disabled', 'true');
  statusText.textContent = 'Enter your content to get started.';
});
