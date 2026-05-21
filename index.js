// Conference data array - eliminates all HTML repetition
const conferences = [
  {
    rank: 1,
    name: "ICICCC 2026",
    url: "https://www.iciccc.in/index.html",
    urlText: "iciccc.in ↗",
    venue: "India",
    publisher: "Springer",
    deadline: "25 May 2026",
    priority: "⭐⭐⭐⭐",
    rating: 4,
    score: "8.5 / 10",
    badges: [
      { text: "SPRINGER", class: "springer" },
      { text: "SAFE TARGET", class: "safe" }
    ],
    notes: "Good systems/security fit, respectable visibility."
  },
  {
    rank: 2,
    name: "ICCA 2026",
    url: "https://www.icca.net/",
    urlText: "icca.net ↗",
    venue: "Likely Asia",
    publisher: "IEEE-style indexing",
    deadline: "25 May 2026",
    priority: "⭐⭐⭐",
    rating: 3,
    score: "7.2 / 10",
    badges: [
      { text: "IEEE STYLE", class: "ieee" }
    ],
    notes: "Applied computing focus suits benchmarking paper."
  },
  {
    rank: 3,
    name: "ICMACC 2026",
    url: "https://icmacc.org/",
    urlText: "icmacc.org ↗",
    venue: "India",
    publisher: "Unclear / Scopus-style",
    deadline: "25 May 2026",
    priority: "⭐⭐",
    rating: 3,
    score: "6.5 / 10",
    badges: [
      { text: "UNCLEAR INDEXING", class: "warning" }
    ],
    notes: "Easier acceptance, moderate visibility."
  },
  {
    rank: 4,
    name: "ICSIST 2026",
    url: "https://icsist.com/",
    urlText: "icsist.com ↗",
    venue: "International",
    publisher: "Indexed proceedings",
    deadline: "25 May 2026",
    priority: "⭐⭐",
    rating: 2,
    score: "6.2 / 10",
    badges: [
      { text: "INDEXED", class: "safe" }
    ],
    notes: "Acceptable fallback for systems papers."
  },
  {
    rank: 5,
    name: "AcademicX CISE-D 2026",
    url: "https://www.academicx.org/CISE-D/2026/",
    urlText: "academicx.org ↗",
    venue: "Tokyo, Japan",
    publisher: "AcademicX",
    deadline: "25 May 2026",
    priority: "⭐",
    rating: 1,
    score: "4.5 / 10",
    badges: [
      { text: "LOW PRIORITY", class: "warning" }
    ],
    notes: "Weak reputation, only emergency backup."
  },
  {
    rank: 6,
    name: "SISY 2026",
    url: "https://conf.uni-obuda.hu/sisy2026/index.html",
    urlText: "uni-obuda.hu ↗",
    venue: "Budapest, Hungary",
    publisher: "IEEE",
    deadline: "28 May 2026",
    priority: "⭐⭐⭐⭐",
    rating: 4,
    score: "8 / 10",
    badges: [
      { text: "IEEE", class: "ieee" }
    ],
    notes: "Strong engineering/systems orientation."
  },
  {
    rank: 7,
    name: "ICEMSS 2026",
    url: "https://icemss.in/",
    urlText: "icemss.in ↗",
    venue: "India",
    publisher: "Unclear",
    deadline: "29 May 2026",
    rating: 2,
    score: "4.8 / 10",
    badges: [],
    notes: "Limited reputation."
  },
  {
    rank: 8,
    name: "ITNLP 2026",
    url: "http://www.itnlp.net/index.html",
    urlText: "itnlp.net ↗",
    venue: "China",
    publisher: "NLP-focused",
    deadline: "30 May 2026",
    rating: 1,
    score: "3.5 / 10",
    badges: [],
    notes: "Topic mismatch."
  },
  {
    rank: 9,
    name: "IEEE INDISCON 2026",
    url: "https://www.ieeeindiscon.org/",
    urlText: "ieeeindiscon.org ↗",
    venue: "India",
    publisher: "IEEE Xplore",
    deadline: "31 May 2026",
    rating: 5,
    score: "9 / 10",
    badges: [
      { text: "IEEE XPLORE", class: "ieee" },
      { text: "TOP PICK", class: "safe" }
    ],
    notes: "One of the best realistic targets."
  },
  {
    rank: 10,
    name: "ICoICET 2026",
    url: "https://mitaoe.ac.in/ICoICET-2026/",
    urlText: "mitaoe.ac.in ↗",
    venue: "Pune, India",
    publisher: "IEEE likely",
    deadline: "31 May 2026",
    rating: 3,
    score: "7 / 10",
    badges: [],
    notes: "Safe IEEE-oriented option."
  },
  {
    rank: 11,
    name: "ICACECS 2026",
    url: "https://icacecs.org/",
    urlText: "icacecs.org ↗",
    venue: "International",
    publisher: "Unclear",
    deadline: "31 May 2026",
    rating: 2,
    score: "5.5 / 10",
    badges: [],
    notes: "Moderate fallback."
  },
  {
    rank: 12,
    name: "CASCON 2026",
    url: "https://conf.researchr.org/home/cascon-2026",
    urlText: "researchr.org ↗",
    venue: "Canada",
    publisher: "ACM / researchr",
    deadline: "June 2026",
    rating: 5,
    score: "9.5 / 10",
    badges: [
      { text: "ACM", class: "ieee" },
      { text: "BEST FIT", class: "safe" }
    ],
    notes: "Best high-quality fit overall."
  },
  {
    rank: 13,
    name: "IEEE TPS 2026",
    url: "https://tps.ieee-cs.org/2026/",
    urlText: "ieee-cs.org ↗",
    venue: "USA",
    publisher: "IEEE Computer Society",
    deadline: "June 2026",
    rating: 5,
    score: "9 / 10",
    badges: [],
    notes: "Strong security relevance."
  },
  {
    rank: 14,
    name: "COMPAS 2026",
    url: "https://www.compasconf.org/",
    urlText: "compasconf.org ↗",
    venue: "Europe",
    publisher: "Springer / IEEE-style",
    deadline: "June 2026",
    rating: 4,
    score: "8.5 / 10",
    badges: [],
    notes: "Excellent systems architecture fit."
  },
  {
    rank: 15,
    name: "PuneCon 2026",
    url: "https://punecon.ieeepunesection.org/",
    urlText: "ieeepunesection.org ↗",
    venue: "Pune, India",
    publisher: "IEEE Pune Section",
    deadline: "June 2026",
    rating: 4,
    score: "8 / 10",
    badges: [],
    notes: "Good visibility + practical engineering focus."
  },
  {
    rank: 16,
    name: "ICCS 2026",
    url: "https://www.iccs.net/index.html",
    urlText: "iccs.net ↗",
    venue: "International",
    publisher: "Springer LNCS",
    deadline: "June 2026",
    rating: 4,
    score: "8 / 10",
    badges: [],
    notes: "Good theoretical + systems crossover."
  },
  {
    rank: 17,
    name: "ICCDA 2026",
    url: "https://iccda.utas.edu.om/",
    urlText: "utas.edu.om ↗",
    venue: "Oman",
    publisher: "Regional international",
    deadline: "June 2026",
    rating: 3,
    score: "7 / 10",
    badges: [],
    notes: "Decent applied computing venue."
  },
  {
    rank: 18,
    name: "CCISC 2026",
    url: "https://www.ccisc2026.net/",
    urlText: "ccisc2026.net ↗",
    venue: "International",
    publisher: "Scopus-style",
    deadline: "June 2026",
    rating: 3,
    score: "6.8 / 10",
    badges: [],
    notes: "Reasonable fallback."
  },
  {
    rank: 19,
    name: "ICACSDF 2026",
    url: "https://www.icacsdf.org/cfp.html",
    urlText: "icacsdf.org ↗",
    venue: "International",
    publisher: "IEEE-linked",
    deadline: "June 2026",
    rating: 3,
    score: "6.8 / 10",
    badges: [],
    notes: "Security/data focus somewhat aligned."
  },
  {
    rank: 20,
    name: "IEC2T 2026",
    url: "https://iec2t.akgec.ac.in/",
    urlText: "akgec.ac.in ↗",
    venue: "India",
    publisher: "IEEE",
    deadline: "June 2026",
    rating: 3,
    score: "6.8 / 10",
    badges: [],
    notes: "Engineering-oriented."
  },
  {
    rank: 21,
    name: "ICITACEE 2026",
    url: "https://icitacee.undip.ac.id/",
    urlText: "undip.ac.id ↗",
    venue: "Indonesia",
    publisher: "IEEE",
    deadline: "June 2026",
    rating: 3,
    score: "6.8 / 10",
    badges: [],
    notes: "Acceptable regional IEEE venue."
  },
  {
    rank: 22,
    name: "ITCC 2026",
    url: "https://www.itcc.net/index.html",
    urlText: "itcc.net ↗",
    venue: "International",
    publisher: "Indexed",
    deadline: "June 2026",
    rating: 3,
    score: "6 / 10",
    badges: [],
    notes: "Generic computing conference."
  },
  {
    rank: 23,
    name: "CCCIS 2026",
    url: "https://www.cccis.org/index.html",
    urlText: "cccis.org ↗",
    venue: "International",
    publisher: "Indexed",
    deadline: "June 2026",
    rating: 2,
    score: "5.8 / 10",
    badges: [],
    notes: "Lower-tier fallback."
  },
  {
    rank: 24,
    name: "IEEE COLCOM 2026",
    url: "https://2026.ieee-colcom.org/",
    urlText: "ieee-colcom.org ↗",
    venue: "Colombia",
    publisher: "IEEE",
    deadline: "June 2026",
    rating: 3,
    score: "6.5 / 10",
    badges: [],
    notes: "Networking focus slightly adjacent."
  },
  {
    rank: 25,
    name: "EECSI 2026",
    url: "https://eecsi.org/",
    urlText: "eecsi.org ↗",
    venue: "Indonesia",
    publisher: "IEEE-associated",
    deadline: "June 2026",
    rating: 3,
    score: "6.2 / 10",
    badges: [],
    notes: "Broad engineering venue."
  },
  {
    rank: 26,
    name: "E-Conf Sofia 2026",
    url: "https://e-university.tu-sofia.bg/e-conf/?r=878",
    urlText: "tu-sofia.bg ↗",
    venue: "Bulgaria",
    publisher: "University-hosted",
    deadline: "June 2026",
    rating: 2,
    score: "5 / 10",
    badges: [],
    notes: "Limited international impact."
  },
  {
    rank: 27,
    name: "IEEE Engineering Informatics",
    url: "https://attend.ieee.org/engineering-informatics/",
    urlText: "ieee.org ↗",
    venue: "USA",
    publisher: "IEEE",
    deadline: "July 2026",
    rating: 5,
    score: "9.2 / 10",
    badges: [
      { text: "IEEE", class: "ieee" },
      { text: "TOP PICK", class: "safe" }
    ],
    notes: "Excellent architectural engineering fit."
  },
  {
    rank: 28,
    name: "ICITST 2026",
    url: "https://icitst.org/",
    urlText: "icitst.org ↗",
    venue: "Europe/UK",
    publisher: "Indexed proceedings",
    deadline: "July 2026",
    rating: 4,
    score: "8.7 / 10",
    badges: [],
    notes: "Strong cyber + systems relevance."
  },
  {
    rank: 29,
    name: "ICIIEE 2026",
    url: "https://www.iciiee.org/index.html",
    urlText: "iciiee.org ↗",
    venue: "Indonesia",
    publisher: "IEEE",
    deadline: "July 2026",
    rating: 3,
    score: "7 / 10",
    badges: [],
    notes: "Reasonable engineering venue."
  },
  {
    rank: 30,
    name: "DSSE Conference",
    url: "http://www.dsse-conf.net/index.html",
    urlText: "dsse-conf.net ↗",
    venue: "China",
    publisher: "Unclear",
    deadline: "July 2026",
    rating: 2,
    score: "5.8 / 10",
    badges: [],
    notes: "Limited visibility."
  },
  {
    rank: 31,
    name: "AICIT 2026",
    url: "http://www.2026aicit.com/",
    urlText: "2026aicit.com ↗",
    venue: "International",
    publisher: "Unclear",
    deadline: "July 2026",
    rating: 2,
    score: "5 / 10",
    badges: [],
    notes: "Weak prestige."
  },
  {
    rank: 32,
    name: "FAIR Conference 2026",
    url: "https://fair.conf.vn/en/index.php",
    urlText: "fair.conf.vn ↗",
    venue: "Vietnam",
    publisher: "Regional research conference",
    deadline: "August 2026",
    rating: 3,
    score: "7 / 10",
    badges: [],
    notes: "Emerging AI/systems venue."
  },
  {
    rank: 33,
    name: "IC3 2026",
    url: "https://conferences.glbajajgroup.ac.in/index.php/IC3_2026",
    urlText: "glbajajgroup.ac.in ↗",
    venue: "India",
    publisher: "Springer usually",
    deadline: "August 2026",
    rating: 3,
    score: "6.5 / 10",
    badges: [],
    notes: "Generic but acceptable."
  },
  {
    rank: 34,
    name: "C2I6-2026",
    url: "https://sites.google.com/cmrit.ac.in/c2i6-2026",
    urlText: "google sites ↗",
    venue: "India",
    publisher: "Institute-hosted",
    deadline: "August 2026",
    rating: 2,
    score: "5.8 / 10",
    badges: [],
    notes: "Lower impact."
  },
  {
    rank: 35,
    name: "ADMIT 2026",
    url: "https://www.admit2026.net/",
    urlText: "admit2026.net ↗",
    venue: "International",
    publisher: "Unclear",
    deadline: "August 2026",
    rating: 2,
    score: "4.5 / 10",
    badges: [],
    notes: "Weak visibility."
  },
  {
    rank: 36,
    name: "ICITST 2026",
    url: "https://icitst.org/",
    urlText: "icitst.org ↗",
    venue: "Europe/UK",
    publisher: "Indexed proceedings",
    deadline: "September 2026",
    rating: 4,
    score: "8.7 / 10",
    badges: [],
    notes: "Good cyber systems fit."
  },
  {
    rank: 37,
    name: "AIXSE 2026",
    url: "https://www.aixse.org/",
    urlText: "aixse.org ↗",
    venue: "International",
    publisher: "New conference",
    deadline: "September 2026",
    rating: 2,
    score: "5.5 / 10",
    badges: [],
    notes: "Reputation still uncertain."
  }
];

// Helper function to render rating dots
function renderRatingDots(rating) {
  if (rating === 0) return '';
  let html = '<div class="rating">';
  for (let i = 1; i <= 5; i++) {
    html += `<div class="rating-dot${i <= rating ? ` level-${rating}` : ''}"></div>`;
  }
  html += '</div>';
  return html;
}

// Helper function to render badges
function renderBadges(badges) {
  if (badges.length === 0) return '';
  let html = '<div class="badges">';
  badges.forEach(badge => {
    html += `<div class="badge ${badge.class}">${badge.text}</div>`;
  });
  html += '</div>';
  return html;
}

// Main rendering function
function renderConferenceTable() {
  const tbody = document.getElementById('conferenceTableBody');

  tbody.innerHTML = conferences.map(conf => `
    <tr>
      <td class="rank">${conf.rank}</td>
      <td>
        <div class="conf-name">${conf.name}</div>
        <a class="conf-link" href="${conf.url}" target="_blank">${conf.urlText}</a>
      </td>
      <td>${conf.venue}</td>
      <td>${conf.publisher}</td>
      <td><div class="deadline">${conf.deadline}</div></td>
      <td>
        ${renderRatingDots(conf.rating)}
        <div class="score">${conf.score}</div>
      </td>
      <td class="notes">${conf.notes}</td>
    </tr>
  `).join('');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', renderConferenceTable);
