const btn = document.getElementById('btn');
const output = document.getElementById('output');

btn.addEventListener('click', async () => {
  try {
    btn.disabled = true;
    btn.textContent = 'កំពុងអាន...';
    
    const data = await window.electronAPI.readFile();
    
    output.textContent = data;
    output.classList.add('visible');
    console.log('File content:', data);
  } catch (error) {
    console.error('Error reading file:', error);
    output.textContent = `Error: ${error.message}`;
    output.classList.add('visible');
  } finally {
    btn.disabled = false;
    btn.textContent = 'អានទិន្នន័យពី File';
  }
});
