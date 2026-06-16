(function () {
  var persona = 'visitor';

  var personas = {
    visitor: {
      label: 'visitor',
      opener: 'Here is the historically grounded answer.',
      style: function (text) { return text; }
    },
    student: {
      label: 'student',
      opener: 'Short answer for a student:',
      style: function (text) {
        return text + ' The main idea is that Caldwell mattered because he connected faith, schooling, and public life on the North Carolina frontier.';
      }
    },
    teacher: {
      label: 'teacher',
      opener: 'For classroom use:',
      style: function (text) {
        return text + ' A useful classroom prompt is to ask students why education, religion, and politics were so closely connected in a frontier community.';
      }
    },
    researcher: {
      label: 'researcher',
      opener: 'Source-aware answer:',
      style: function (text) {
        return text + ' I would treat this as a synthesis from the project authority file unless a page or archive item provides a named primary source.';
      }
    },
    descendant: {
      label: 'family or local visitor',
      opener: 'With local and family context:',
      style: function (text) {
        return text + ' The strongest local thread is place: Buffalo, Alamance, Guilford County, and the households and congregations that carried this history forward.';
      }
    }
  };

  var topics = [
    {
      id: 'identity',
      title: 'David Caldwell',
      keywords: ['who', 'identity', 'overview', 'david caldwell', 'minister', 'educator', 'physician', 'patriot'],
      answer: 'David Caldwell (1725-1824) was a Presbyterian minister, educator, community leader, and self-taught physician in the North Carolina Piedmont. The project presents him as a major figure in frontier religion and education whose influence reached beyond his own congregations.',
      sources: [
        { label: 'Biography', href: 'biography.html' },
        { label: 'Master authority file', href: 'sources.html' }
      ]
    },
    {
      id: 'academy',
      title: 'Caldwell\'s Log College',
      keywords: ['academy', 'college', 'log college', 'school', 'students', 'education', 'teach', 'taught', 'curriculum'],
      answer: 'Caldwell taught from his home and church setting in what became known as Caldwell\'s Log College. It was informal by later standards, but important in a region where formal schools were rare. Students studied subjects such as theology, classical learning, logic, and moral philosophy, then carried that training into ministry, law, education, and public office.',
      sources: [
        { label: 'Academy', href: 'academy.html' },
        { label: 'People', href: 'people.html' }
      ]
    },
    {
      id: 'ministry',
      title: 'Ministry',
      keywords: ['church', 'ministry', 'preach', 'sermon', 'sermons', 'buffalo', 'alamance', 'presbyterian', 'religion', 'faith', 'pastor'],
      answer: 'Caldwell served Presbyterian congregations at Buffalo and Alamance and used his ministry to address moral, civic, and theological questions. In the project material, his religious role is inseparable from his educational and community leadership.',
      sources: [
        { label: 'Ministry', href: 'ministry.html' },
        { label: 'Sources', href: 'sources.html' }
      ]
    },
    {
      id: 'revolution',
      title: 'Regulator Movement and Revolution',
      keywords: ['revolution', 'revolutionary', 'war', 'regulator', 'alamance battle', 'battle of alamance', 'patriot', '1771', '1775', '1783', 'politics'],
      answer: 'Caldwell lived through the Regulator conflict, the Battle of Alamance era, and the American Revolution. The site describes him as a civic and religious leader in a community strained by the move from colonial rule toward republican self-government.',
      sources: [
        { label: 'Revolution', href: 'revolution.html' },
        { label: 'Timeline', href: 'timeline.html' }
      ]
    },
    {
      id: 'rachel',
      title: 'Rachel Caldwell',
      keywords: ['rachel', 'wife', 'family', 'women', 'raid', 'raids', 'household'],
      answer: 'Rachel Caldwell, David Caldwell\'s wife, is traditionally remembered for courage and support during wartime raids and for the household labor involved in boarding students. The current authority file flags her importance, but a careful answer should distinguish tradition from directly documented evidence.',
      sources: [
        { label: 'People', href: 'people.html' },
        { label: 'Archive', href: 'archive.html' }
      ]
    },
    {
      id: 'legacy',
      title: 'Legacy',
      keywords: ['legacy', 'impact', 'influence', 'governor', 'governors', 'leaders', 'unc', 'university', 'north carolina'],
      answer: 'Caldwell\'s legacy rests on the long reach of his academy and ministry. His students became ministers, lawyers, legislators, educators, and public leaders, and the project connects his teaching to the founding generation of the University of North Carolina and early North Carolina civic life.',
      sources: [
        { label: 'Biography', href: 'biography.html' },
        { label: 'Academy', href: 'academy.html' }
      ]
    },
    {
      id: 'sources',
      title: 'Sources and Evidence',
      keywords: ['source', 'sources', 'evidence', 'citation', 'citations', 'archive', 'primary', 'secondary', 'proof', 'accurate'],
      answer: 'The site treats the master authority file as the root source, while pointing to sermons attributed to Caldwell, correspondence, financial and church records, contemporary descriptions, local histories, academic work, and later commemorative accounts. A production AI should retrieve and cite those records before answering detailed questions.',
      sources: [
        { label: 'Sources', href: 'sources.html' },
        { label: 'Archive', href: 'archive.html' }
      ]
    }
  ];

  function normalize(value) {
    return value.toLowerCase().replace(/[^a-z0-9\s'-]/g, ' ');
  }

  function scoreTopic(question, topic) {
    var normalized = normalize(question);
    return topic.keywords.reduce(function (score, keyword) {
      return normalized.indexOf(keyword) !== -1 ? score + keyword.length : score;
    }, 0);
  }

  function bestTopic(question) {
    var scored = topics.map(function (topic) {
      return { topic: topic, score: scoreTopic(question, topic) };
    }).sort(function (a, b) {
      return b.score - a.score;
    });
    return scored[0].score > 0 ? scored[0].topic : null;
  }

  function renderSources(sources) {
    return '<div class="answer-sources"><span>Grounded in:</span>' + sources.map(function (source) {
      return '<a href="' + source.href + '">' + source.label + '</a>';
    }).join('') + '</div>';
  }

  function renderAnswer(question) {
    var selected = personas[persona];
    var topic = bestTopic(question);
    var answer = document.getElementById('answer');

    if (!question.trim()) {
      answer.innerHTML = '<div class="answer-kicker">Waiting for a question</div><h2>Ask anything about Caldwell.</h2><p>For example: What did he teach? How did the Revolution affect him? What do we know about Rachel Caldwell?</p>';
      return;
    }

    if (!topic) {
      answer.innerHTML = '<div class="answer-kicker">Evidence check</div><h2>I do not have enough evidence for that yet.</h2><p>The current site knowledge base supports answers about Caldwell&apos;s identity, academy, ministry, Revolutionary-era context, Rachel Caldwell, legacy, and sources. For a production AI, this is where the system should search the archive before attempting an answer.</p>' + renderSources([{ label: 'Archive', href: 'archive.html' }, { label: 'Sources', href: 'sources.html' }]);
      return;
    }

    var body = selected.style(topic.answer);
    answer.innerHTML = '<div class="answer-kicker">Answer for a ' + selected.label + '</div><h2>' + topic.title + '</h2><p><strong>' + selected.opener + '</strong> ' + body + '</p>' + renderSources(topic.sources);
  }

  function init() {
    var form = document.getElementById('ask-form');
    var question = document.getElementById('question');
    var chips = document.querySelectorAll('.persona-chip');
    var suggestions = document.querySelectorAll('.suggestions button');

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (item) { item.classList.remove('active'); });
        chip.classList.add('active');
        persona = chip.getAttribute('data-persona');
        if (question.value.trim()) renderAnswer(question.value);
      });
    });

    suggestions.forEach(function (button) {
      button.addEventListener('click', function () {
        question.value = button.getAttribute('data-question');
        renderAnswer(question.value);
        question.focus();
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      renderAnswer(question.value);
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
