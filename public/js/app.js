let repurposedData = null;

document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('repurposeForm');
  const content = document.getElementById('content');
  const charCount = document.getElementById('charCount');
  const submitBtn = document.getElementById('submitBtn');

  // Character counter
  if (content && charCount) {
    content.addEventListener('input', function() {
      charCount.textContent = this.value.length;
    });
  }

  // Form submission
  if (form) {
    form.addEventListener('submit', async function(e) {
      e.preventDefault();

      submitBtn.disabled = true;
      submitBtn.querySelector('.btn-text').style.display = 'none';
      submitBtn.querySelector('.btn-loading').style.display = 'inline';

      try {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        const response = await fetch('/api/content/repurpose', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });

        const result = await response.json();

        if (result.success) {
          repurposedData = result.repurposed;
          displayResults(repurposedData);
        } else {
          showToast('Error: ' + result.error, 'error');
        }
      } catch (error) {
        console.error('Error:', error);
        showToast('Failed to repurpose content', 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.querySelector('.btn-text').style.display = 'inline';
        submitBtn.querySelector('.btn-loading').style.display = 'none';
      }
    });
  }

  // Tab switching
  document.querySelectorAll('.platform-tabs .tab').forEach(tab => {
    tab.addEventListener('click', function() {
      const platform = this.dataset.platform;

      // Update active tab
      document.querySelectorAll('.platform-tabs .tab').forEach(t => t.classList.remove('active'));
      this.classList.add('active');

      // Show correct content
      document.querySelectorAll('.platform-content').forEach(c => c.style.display = 'none');
      document.getElementById(platform + '-content').style.display = 'block';
    });
  });
});

function displayResults(data) {
  // Hide input, show results
  document.querySelector('.input-section').style.display = 'none';
  document.getElementById('results').style.display = 'block';

  // Twitter thread
  const threadContainer = document.getElementById('twitter-thread');
  if (data.twitterThread && Array.isArray(data.twitterThread)) {
    threadContainer.innerHTML = data.twitterThread.map((tweet, i) => `
      <div class="tweet">
        <span class="tweet-num">${i + 1}.</span>
        <span class="tweet-text">${escapeHtml(tweet)}</span>
        <button onclick="copyTweet(${i})">Copy</button>
      </div>
    `).join('');
  }

  // LinkedIn
  document.getElementById('linkedin-post').textContent = data.linkedinPost || 'No content generated';

  // Instagram
  document.getElementById('instagram-caption').textContent = data.instagramCaption || 'No content generated';

  // YouTube
  document.getElementById('youtube-description').textContent = data.youtubeDescription || 'No content generated';
}

function copyTweet(index) {
  if (repurposedData && repurposedData.twitterThread) {
    navigator.clipboard.writeText(repurposedData.twitterThread[index]);
    showToast('Tweet copied!');
  }
}

function copyAll(platform) {
  if (platform === 'twitter' && repurposedData && repurposedData.twitterThread) {
    const text = repurposedData.twitterThread.map((t, i) => `${i + 1}. ${t}`).join('\n\n');
    navigator.clipboard.writeText(text);
    showToast('Thread copied!');
  }
}

function copyContent(platform) {
  let text = '';
  switch (platform) {
    case 'linkedin':
      text = repurposedData?.linkedinPost || '';
      break;
    case 'instagram':
      text = repurposedData?.instagramCaption || '';
      break;
    case 'youtube':
      text = repurposedData?.youtubeDescription || '';
      break;
  }

  if (text) {
    navigator.clipboard.writeText(text);
    showToast('Copied!');
  }
}

function resetForm() {
  document.querySelector('.input-section').style.display = 'block';
  document.getElementById('results').style.display = 'none';
  document.getElementById('repurposeForm').reset();
  document.getElementById('charCount').textContent = '0';
  repurposedData = null;
}

function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = 'toast show ' + type;
  setTimeout(() => toast.className = 'toast', 3000);
}
