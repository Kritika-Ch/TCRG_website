/* ============================================================================
   Translational Control Research Group — Dynamic Content Renderer
   Reads plain data files in data/*.js and populates Home & subpages.
   People & Publications pages follow the CCEM (ccem.dk) editorial structure.
============================================================================ */

(function () {
  function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatSci(str) {
    return escapeHtml(str)
      .replace(/\[i\](.*?)\[\/i\]/g, '<em>$1</em>')
      .replace(/\[sup\](.*?)\[\/sup\]/g, '<sup>$1</sup>')
      .replace(/\[sub\](.*?)\[\/sub\]/g, '<sub>$1</sub>');
  }

  function getInitials(name, explicit) {
    if (explicit) return escapeHtml(explicit);
    var parts = String(name || '').trim().split(/\s+/);
    if (parts.length === 0) return '';
    if (parts.length === 1) return escapeHtml(parts[0].slice(0, 2).toUpperCase());
    return escapeHtml((parts[0][0] + parts[parts.length - 1][0]).toUpperCase());
  }

  // ---------- 1. HOMEPAGE NEWS ----------
  function renderHomeNews() {
    var el = document.getElementById('home-news-list');
    if (!el || !window.LAB_NEWS) return;
    var items = window.LAB_NEWS.slice(0, 3);
    el.innerHTML = items.map(function (item) {
      var linkHtml = '';
      if (item.linkUrl && item.linkText) {
        linkHtml = ' <a href="' + escapeHtml(item.linkUrl) + '" target="_blank" rel="noopener">' + escapeHtml(item.linkText) + '</a>';
      }
      return '<li><strong>' + escapeHtml(item.date) + '</strong><span>' + formatSci(item.text) + linkHtml + '</span></li>';
    }).join('');
  }

  // ---------- 2. NEWS PAGE ----------
  function renderNewsPage() {
    var el = document.getElementById('news-page-list');
    if (!el || !window.LAB_NEWS) return;
    el.innerHTML = window.LAB_NEWS.map(function (item) {
      var linkHtml = '';
      if (item.linkUrl && item.linkText) {
        linkHtml = ' <a href="' + escapeHtml(item.linkUrl) + '" target="_blank" rel="noopener">' + escapeHtml(item.linkText) + '</a>';
      }
      return '<div class="item news">' +
        '<p class="date">' + escapeHtml(item.date) + '</p>' +
        '<p>' + formatSci(item.text) + linkHtml + '</p>' +
        '</div>';
    }).join('');
  }

  // ---------- 3. HOMEPAGE TEAM & ALUMNI ----------
  function renderHomeTeam() {
    var el = document.getElementById('home-team-grid');
    if (!el) return;
    var html = '';

    if (window.LAB_PI) {
      var pi = window.LAB_PI;
      html += '<div class="member-card">' +
        '<a href="people.html#pankaj"><img src="' + escapeHtml(pi.photo) + '" alt="' + escapeHtml(pi.name) + '" class="member-avatar"></a>' +
        '<p class="member-name"><a href="people.html#pankaj">' + escapeHtml(pi.name) + '</a></p>' +
        '<p class="member-role">' + escapeHtml(pi.role) + '</p>' +
        (pi.displayEmail ? '<p class="member-email">' + escapeHtml(pi.displayEmail) + '</p>' : '') +
        '<div class="member-links">' +
        '<a href="pi.html" title="CV &amp; Profile">CV</a>' +
        (pi.niserUrl ? '<a href="' + escapeHtml(pi.niserUrl) + '" target="_blank" rel="noopener" title="NISER Page">NISER</a>' : '') +
        (pi.pubmedUrl ? '<a href="' + escapeHtml(pi.pubmedUrl) + '" target="_blank" rel="noopener" title="PubMed">PubMed</a>' : '') +
        '</div></div>';
    }

    if (window.LAB_PEOPLE) {
      window.LAB_PEOPLE.forEach(function (m, idx) {
        var anchor = 'people.html#member-' + idx;
        var avatar = m.photo
          ? '<img src="' + escapeHtml(m.photo) + '" alt="' + escapeHtml(m.name) + '" class="member-avatar">'
          : '<div class="member-avatar-initials">' + getInitials(m.name, m.initials) + '</div>';
        html += '<div class="member-card">' +
          '<a href="' + anchor + '">' + avatar + '</a>' +
          '<p class="member-name"><a href="' + anchor + '">' + escapeHtml(m.name) + '</a></p>' +
          '<p class="member-role">' + escapeHtml(m.role) + '</p>' +
          (m.displayEmail ? '<p class="member-email">' + escapeHtml(m.displayEmail) + '</p>' : '') +
          '</div>';
      });
    }
    el.innerHTML = html;
  }

  function renderHomeAlumni() {
    var el = document.getElementById('home-alumni-list');
    if (!el || !window.LAB_ALUMNI) return;
    el.innerHTML = window.LAB_ALUMNI.map(function (a) {
      return '<div class="alumni-member">' +
        '<span class="alumni-name">' + escapeHtml(a.name) + '</span>' +
        '<span class="alumni-role">' + escapeHtml(a.role) + (a.period ? ' (' + escapeHtml(a.period) + ')' : '') + '</span>' +
        '<span class="alumni-now">' + escapeHtml(a.currentPosition) + '</span>' +
        '</div>';
    }).join('');
  }

  // ---------- 4. CCEM-STYLE PEOPLE PAGE ----------
  function renderPeoplePage() {
    var leadEl = document.getElementById('ccem-people-lead');
    if (leadEl && window.LAB_PI) {
      leadEl.innerHTML = '<p>The research group is led by:</p>' +
        '<p><a href="#pankaj">' + escapeHtml(window.LAB_PI.name) + '</a>, Associate Professor, School of Biological Sciences, NISER Bhubaneswar.</p>';
    }

    var dirEl = document.getElementById('ccem-members-directory');
    if (dirEl && window.LAB_PEOPLE) {
      dirEl.innerHTML = window.LAB_PEOPLE.map(function (m, idx) {
        return '<li><a href="#member-' + idx + '">' + escapeHtml(m.name) + '</a>, ' + escapeHtml(m.role) + ', NISER Bhubaneswar</li>';
      }).join('');
    }

    var alumDirEl = document.getElementById('ccem-alumni-directory');
    if (alumDirEl && window.LAB_ALUMNI) {
      alumDirEl.innerHTML = window.LAB_ALUMNI.map(function (a) {
        return '<li><a href="alumni.html">' + escapeHtml(a.name) + '</a>, ' + escapeHtml(a.role) +
          (a.period ? ' (' + escapeHtml(a.period) + ')' : '') + ' &mdash; ' + escapeHtml(a.currentPosition) + '</li>';
      }).join('');
    }

    var piEl = document.getElementById('people-pi-block');
    if (piEl && window.LAB_PI) {
      var pi = window.LAB_PI;
      var bios = (pi.bioParagraphs || []).map(function (p) {
        return '<p>' + formatSci(p) + '</p>';
      }).join('');
      var profileLinks = ['<a href="pi.html">Academic Qualifications &amp; Experience</a>'];
      if (pi.niserUrl) {
        profileLinks.push('<a href="' + escapeHtml(pi.niserUrl) + '" target="_blank" rel="noopener">NISER Profile</a>');
      }
      if (pi.orcidUrl && pi.orcidId) {
        profileLinks.push('<a href="' + escapeHtml(pi.orcidUrl) + '" target="_blank" rel="noopener">ORCID (' + escapeHtml(pi.orcidId) + ')</a>');
      }
      if (pi.scholarUrl) {
        profileLinks.push('<a href="' + escapeHtml(pi.scholarUrl) + '" target="_blank" rel="noopener">Google Scholar</a>');
      }
      if (pi.irinsId) {
        profileLinks.push('<a href="https://niser.irins.org/profile/' + escapeHtml(pi.irinsId) + '" target="_blank" rel="noopener">IRINS (' + escapeHtml(pi.irinsId) + ')</a>');
      } else if (pi.irinsUrl) {
        profileLinks.push('<a href="' + escapeHtml(pi.irinsUrl) + '" target="_blank" rel="noopener">IRINS</a>');
      }
      if (pi.pubmedUrl) {
        profileLinks.push('<a href="' + escapeHtml(pi.pubmedUrl) + '" target="_blank" rel="noopener">PubMed</a>');
      }
      piEl.innerHTML =
        '<div class="ccem-profile-photo"><img src="' + escapeHtml(pi.photo) + '" alt="' + escapeHtml(pi.name) + '"></div>' +
        '<div class="ccem-profile-body">' +
        '<h5 id="pankaj">' + escapeHtml(pi.shortName || pi.name) + '</h5>' +
        '<p class="role-line"><a href="pi.html">' + escapeHtml(pi.title || pi.role) + ', School of Biological Sciences, NISER</a></p>' +
        bios +
        '<p>' + profileLinks.join(' &middot; ') + '</p>' +
        '</div>';
    }

    var listEl = document.getElementById('people-members-list');
    if (listEl && window.LAB_PEOPLE) {
      listEl.innerHTML = window.LAB_PEOPLE.map(function (m, idx) {
        var photo = m.photo
          ? '<img src="' + escapeHtml(m.photo) + '" alt="' + escapeHtml(m.name) + '">'
          : '<div class="ccem-profile-placeholder">' + getInitials(m.name, m.initials) + '</div>';
        var emailHtml = m.email
          ? '<p>Email: <a href="mailto:' + escapeHtml(m.email) + '">' + escapeHtml(m.email) + '</a></p>'
          : '';
        var pubsHtml = '';
        if (m.selectedPapers && m.selectedPapers.length > 0) {
          pubsHtml = '<p>Selected publications:</p><ul>' +
            m.selectedPapers.map(function (p) { return '<li>' + formatSci(p) + '</li>'; }).join('') +
            '</ul>';
        }
        return '<div class="ccem-profile-row">' +
          '<div class="ccem-profile-photo">' + photo + '</div>' +
          '<div class="ccem-profile-body">' +
          '<h5 id="member-' + idx + '">' + escapeHtml(m.name) + '</h5>' +
          '<p class="role-line">' + escapeHtml(m.role) + ', School of Biological Sciences, NISER</p>' +
          '<p>' + formatSci(m.bio) + '</p>' +
          emailHtml +
          pubsHtml +
          '</div></div>';
      }).join('');
    }
  }

  // ---------- 5. ALUMNI PAGE ----------
  function renderAlumniPage() {
    var el = document.getElementById('alumni-page-list');
    if (!el || !window.LAB_ALUMNI) return;
    el.innerHTML = window.LAB_ALUMNI.map(function (a) {
      var photo = a.photo
        ? '<img src="' + escapeHtml(a.photo) + '" alt="' + escapeHtml(a.name) + '">'
        : '<div class="ccem-profile-placeholder">' + getInitials(a.name) + '</div>';
      var quote = a.quote
        ? '<div class="quote-excerpt">' + formatSci(a.quote) + '</div>'
        : '';
      var email = a.email
        ? '<p>Email: <a href="mailto:' + escapeHtml(a.email) + '">' + escapeHtml(a.email) + '</a></p>'
        : '';
      return '<div class="ccem-profile-row">' +
        '<div class="ccem-profile-photo">' + photo + '</div>' +
        '<div class="ccem-profile-body">' +
        '<h5>' + escapeHtml(a.name) + '</h5>' +
        '<p class="role-line">' + escapeHtml(a.role) + (a.detailPeriod ? ' (' + escapeHtml(a.detailPeriod) + ')' : '') + ' &mdash; ' + escapeHtml(a.currentPosition) + '</p>' +
        '<p>' + formatSci(a.bio) + '</p>' +
        quote +
        email +
        '</div></div>';
    }).join('');
  }

  // ---------- 6. HOMEPAGE & CCEM-STYLE PUBLICATIONS PAGE ----------
  function renderHomePublications() {
    var el = document.getElementById('home-publications-list');
    if (!el || !window.LAB_PUBLICATIONS) return;
    var items = window.LAB_PUBLICATIONS.filter(function (p) { return p.showOnHome !== false; }).slice(0, 5);
    el.innerHTML = items.map(function (p) {
      var meta = '<strong>' + escapeHtml(p.journal) + '</strong>' +
        (p.details ? ', ' + escapeHtml(p.details) : '') + ', ' + escapeHtml(p.year);
      if (p.doi) {
        meta += ' &mdash; DOI: <a href="https://doi.org/' + escapeHtml(p.doi) + '" target="_blank" rel="noopener">' + escapeHtml(p.doi) + '</a>';
      }
      var titleHtml = p.url
        ? '<a href="' + escapeHtml(p.url) + '" target="_blank" rel="noopener">' + formatSci(p.title) + '</a>'
        : formatSci(p.title);

      if (p.figure) {
        return '<li class="publication-item fade-in visible">' +
          '<div class="publication-date">' + escapeHtml(p.year) + '</div>' +
          '<div class="publication-content">' +
          '<div class="publication-text">' +
          '<div class="publication-title">' + titleHtml + '</div>' +
          '<div class="publication-authors">' + escapeHtml(p.authors) + '</div>' +
          (p.summary ? '<p class="publication-summary">' + formatSci(p.summary) + '</p>' : '') +
          '<p class="publication-meta">' + meta + '</p>' +
          '</div>' +
          '<div class="publication-figure">' +
          '<img src="' + escapeHtml(p.figure) + '" alt="' + escapeHtml(p.journal) + ' figure">' +
          (p.figureCaption ? '<div class="publication-figure-caption">' + formatSci(p.figureCaption) + '</div>' : '') +
          '</div></div></li>';
      }
      return '<li class="publication-item fade-in visible">' +
        '<div class="publication-date">' + escapeHtml(p.year) + '</div>' +
        '<div class="publication-title">' + titleHtml + '</div>' +
        '<div class="publication-authors">' + escapeHtml(p.authors) + '</div>' +
        '<p class="publication-meta">' + meta + '</p>' +
        '</li>';
    }).join('');
  }

  function renderPublicationsPage() {
    var el = document.getElementById('publications-page-list');
    if (!el || !window.LAB_PUBLICATIONS) return;

    // Group publications chronologically by year (like ccem.dk/publications/)
    var groups = {};
    var years = [];
    window.LAB_PUBLICATIONS.forEach(function (p) {
      var y = String(p.year || 'Other');
      if (!groups[y]) {
        groups[y] = [];
        years.push(y);
      }
      groups[y].push(p);
    });

    el.innerHTML = years.map(function (y) {
      var lis = groups[y].map(function (p) {
        var titleHtml = p.url
          ? '<a href="' + escapeHtml(p.url) + '" target="_blank" rel="noopener">' + formatSci(p.title) + '</a>'
          : formatSci(p.title);
        var journalPart = '<em>' + escapeHtml(p.journal) + '</em>' +
          (p.details ? ', ' + escapeHtml(p.details) : '') + '.';
        var doiPart = p.doi
          ? ' <a href="https://doi.org/' + escapeHtml(p.doi) + '" target="_blank" rel="noopener">doi:' + escapeHtml(p.doi) + '</a>'
          : '';
        return '<li>' + escapeHtml(p.authors) + ': ' + titleHtml + ', in: ' + journalPart + doiPart + '</li>';
      }).join('');
      return '<div class="ccem-pub-year-group"><h3>' + escapeHtml(y) + '</h3><ul class="ccem-pub-list">' + lis + '</ul></div>';
    }).join('');
  }

  // ---------- 7. OPPORTUNITIES / POSITIONS ----------
  function renderPositions() {
    var homeEl = document.getElementById('home-opportunities-body');
    var pageEl = document.getElementById('positions-page-body');
    var pos = window.LAB_POSITIONS;
    if (!pos) return;

    if (homeEl) {
      homeEl.innerHTML =
        '<h3>Open Positions</h3>' +
        '<p>' + formatSci(pos.intro) + ' ' + formatSci(pos.postdoc.description) +
        (pos.postdoc.noticeUrl ? ' (<a href="' + escapeHtml(pos.postdoc.noticeUrl) + '" target="_blank" rel="noopener">' + escapeHtml(pos.postdoc.noticeLabel) + '</a>)' : '') +
        '</p>' +
        '<h3>' + escapeHtml(pos.phd.heading) + '</h3>' +
        '<p>' + formatSci(pos.phd.description) + '</p>' +
        '<ul>' + pos.phd.bullets.map(function (b) { return '<li>' + formatSci(b) + '</li>'; }).join('') + '</ul>' +
        '<h3>' + escapeHtml(pos.masters.heading) + '</h3>' +
        '<p>' + formatSci(pos.masters.description) + '</p>';
    }

    if (pageEl) {
      pageEl.innerHTML =
        '<p>' + formatSci(pos.intro) + '</p>' +
        '<p><strong>' + escapeHtml(pos.postdoc.heading) + '</strong><br>' +
        formatSci(pos.postdoc.description) +
        (pos.postdoc.noticeUrl ? ' <a href="' + escapeHtml(pos.postdoc.noticeUrl) + '" target="_blank" rel="noopener">' + escapeHtml(pos.postdoc.noticeLabel) + '</a>.' : '') +
        '</p>' +
        '<p><strong>' + escapeHtml(pos.phd.heading) + '</strong><br>' + formatSci(pos.phd.description) + '</p>' +
        '<ul>' + pos.phd.bullets.map(function (b) { return '<li>' + formatSci(b) + '</li>'; }).join('') + '</ul>' +
        '<p><strong>' + escapeHtml(pos.masters.heading) + '</strong><br>' + formatSci(pos.masters.description) + '</p>';
    }
  }

  // ---------- 8. COURSES PAGE ----------
  function renderCoursesPage() {
    var listEl = document.getElementById('courses-list');
    if (listEl && window.LAB_COURSES) {
      listEl.innerHTML = window.LAB_COURSES.map(function (c) {
        return '<div class="course-item"><p><strong>' + escapeHtml(c.code) + ' ' + escapeHtml(c.title) + '</strong><br>' +
          formatSci(c.description) + '</p></div>';
      }).join('');
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderHomeNews();
    renderNewsPage();
    renderHomeTeam();
    renderHomeAlumni();
    renderPeoplePage();
    renderAlumniPage();
    renderHomePublications();
    renderPublicationsPage();
    renderPositions();
    renderCoursesPage();
  });
})();
