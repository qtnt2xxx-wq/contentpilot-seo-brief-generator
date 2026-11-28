document.getElementById('brief-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const niche = document.getElementById('niche').value;
  const keyword = document.getElementById('keyword').value;
  const audience = document.getElementById('audience').value || 'General audience';
  const goal = document.getElementById('goal').value;
  const tone = document.getElementById('tone').value;
  const wordcount = document.getElementById('wordcount').value;
  const output = document.getElementById('output');
  output.innerHTML = '<p>Generating brief for <strong>' + niche + '</strong> targeting <strong>' + keyword + '</strong>...</p>';
  setTimeout(function() {
    output.innerHTML = [
      '<div class="brief">',
      '<h3>Content Brief</h3>',
      '<p><strong>Niche:</strong> ' + niche + '</p>',
      '<p><strong>Primary Keyword:</strong> ' + keyword + '</p>',
      '<p><strong>Audience:</strong> ' + audience + '</p>',
      '<p><strong>Goal:</strong> ' + goal + '</p>',
      '<p><strong>Tone:</strong> ' + tone + '</p>',
      '<p><strong>Target Length:</strong> ' + wordcount + ' words</p>',
      '<p><em>AI generation would go here in production. This is a working demo.</em></p>',
      '</div>'
    ].join('');
  }, 1200);
});
