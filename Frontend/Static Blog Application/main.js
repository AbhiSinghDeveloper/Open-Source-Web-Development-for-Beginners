document.getElementById('google-advanced-search').addEventListener('submit', function(e) {
  e.preventDefault();
  const all = document.getElementById('all').value.trim();
  const exact = document.getElementById('exact').value.trim();
  const any = document.getElementById('any').value.trim();
  const none = document.getElementById('none').value.trim();
  const site = document.getElementById('site').value.trim();
  const filetype = document.getElementById('filetype').value;
  let query = '';
  if (all) query += all + ' ';
  if (exact) query += `"${exact}" `;
  if (any) query += any.split(/\s+/).join(' OR ') + ' ';
  if (none) query += '-' + none.split(/\s+/).join(' -') + ' ';
  if (site) query += 'site:' + site + ' ';
  if (filetype) query += 'filetype:' + filetype + ' ';
  query = query.trim();
  let url = "https://www.google.com/search?q=" + encodeURIComponent(query);
  window.open(url, '_blank');
});
