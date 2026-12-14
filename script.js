document.getElementById('year').textContent = new Date().getFullYear();

const statusChip = document.getElementById('status-chip');
const statusText = document.getElementById('status-text');

document.querySelectorAll('.block').forEach((block) => {
  const head = block.querySelector('.block-head');
  const body = block.querySelector('.block-body');
  const exec = block.querySelector('.exec');
  const title = block.querySelector('.block-title').textContent;

  head.addEventListener('click', () => {
    const isOpen = block.classList.contains('open');

    document.querySelectorAll('.block.open').forEach((other) => {
      if (other !== block) {
        other.classList.remove('open');
        other.querySelector('.block-head').setAttribute('aria-expanded', 'false');
        other.querySelector('.block-body').style.maxHeight = null;
        other.querySelector('.exec').textContent = 'execute ▶';
      }
    });

    if (isOpen) {
      block.classList.remove('open');
      head.setAttribute('aria-expanded', 'false');
      body.style.maxHeight = null;
      exec.textContent = 'execute ▶';
      statusChip.classList.remove('live');
      statusText.textContent = 'idle';
    } else {
      block.classList.add('open');
      head.setAttribute('aria-expanded', 'true');
      body.style.maxHeight = body.scrollHeight + 'px';
      exec.textContent = 'running ■';
      statusChip.classList.add('live');
      statusText.textContent = title.toLowerCase();
    }
  });
});
