import { axes, levels, score } from './questions.ts'

type Situation = {
  ids: [string, string]
  title: string
  // Left/left, left/right, right/left, right/right in axis order after keying.
  readings: [string, string, string, string]
}

// The two items in each pair ask about different contexts on one dimension.
const situations: Situation[][] = [
  [
    {
      ids: ['Q11', 'Q15'],
      title: '一起做事和一起放松，你喜欢同样的人数吗？',
      readings: [
        '你觉得独自工作更顺手，聚会又容易耗掉精力。若一天里既要见人又要专心做事，试着把独立任务放到聚会前。留意困扰你的是交流本身，还是结束后重新进入专注需要很长时间。',
        '你独自做事更顺手，却会从聚会里获得精神。需要关上门完成任务，和下班后主动约朋友，完全可以同时出现。给需要专注的事留一段完整时间，结束后再去见人，看看两种需要能否都满足。',
        '你在团队里更能发挥，聚会后却容易累。有共同任务时，谁做什么、什么时候结束都比较清楚。下次分别参加一次有主题的活动和一场随意闲聊，看看让你累的是人数，还是一直要自己找话题。',
        '你觉得团队能带出好状态，聚会也让你振奋。遇到一个人迟迟开不了头的任务，可以先约十分钟共同梳理，再各自完成一段。看交流帮你解决了什么，哪些仍需要自己沉下去做。',
      ],
    },
    {
      ids: ['A7', 'A18'],
      title: '拿主意时，闲聊帮得上忙吗？',
      readings: [
        '你想独自拿主意，也不太享受闲聊。若伙伴觉得你把他挡在门外，可以在想清楚之前先告诉他，你打算哪一天带着哪两个选择回来听意见。',
        '你喜欢闲聊，重要的主意却想自己拿。聊天时说到的各种可能，旁人容易当成你的最终选择。临结束时告诉对方你还想回去琢磨哪一点。',
        '你不太喜欢闲聊，遇到具体选择却愿意找人商量。试试直接带着两个选项约一次短谈。你需要的交流或许更依赖一个明确的问题。',
        '你愿意通过闲聊和商量形成主意。回头写下谈话前后的两个答案，看看改变判断的是哪条新信息，还是恰好最后一个人说得最有说服力。',
      ],
    },
    {
      ids: ['C13', 'C41'],
      title: '休息时怎样恢复，讨论时怎样想清楚？',
      readings: [
        '你想独自走走，也习惯想清楚再开口。连续讨论时，试着让大家先各写一个选项，给自己一个自然的准备间隙，也让思路还没成形的人有机会发言。',
        '你休息时想独处，讨论新提案时却愿意边说边想。会议上的活跃容易让同事误以为散会后也适合再聊十分钟。把休息时间留给自己，记下回来后哪些想法更清楚了。',
        '短暂休息时你愿意找人说话，面对临时提案却想先想好。闲聊可能让你恢复精神，即席表态却会打断推敲。可以答应参与讨论，同时约好稍后再给最终判断。',
        '休息时你愿意与人交流，临时讨论也习惯边说边想。你说到第三种方案时也许才找到重点。提前说一句“我想边讲边理一理”，免得同伴过早执行第一种。',
      ],
    },
  ],
  [
    {
      ids: ['Q20', 'Q32'],
      title: '听故事时追问什么，讲故事时留下什么？',
      readings: [
        '你习惯先问人物和经过，转述时也看重发生过的事。若别人听完还追问“所以呢”，在最关键的那一幕之后补一句，它改变了你原来的哪个判断。',
        '你喜欢问原因，自己转述时却会先讲经过。你可能已经在心里想过许多解释，只把最能确定的事实讲出来。把一个尚未确定的猜想标明再说出来，方便听者补充线索。',
        '你习惯从人物和时间问起，转述时却更想讲意义。别人只听到你的结论时，可能不知道你核对过多少事实。带回一条最关键的原话，看看对方是否也得出同样的解释。',
        '你问事情为什么发生，讲的时候也偏向它意味着什么。试着给每个解释配上一条亲眼见过的事实，再想一想同样的事实能否支持另一种解释。',
      ],
    },
    {
      ids: ['A160', 'A253'],
      title: '第一次尝试和失败以后，选的还是同一条路吗？',
      readings: [
        '你习惯用熟悉的方法，失败后也愿意从头再做。重来前标出第一次出错的准确位置，换一个条件再试，免得把整套过程照搬一遍却不知道差别在哪。',
        '你通常沿用熟悉的办法，一旦失败就想换思路。可以先确认是方法行不通，还是这一次材料或时间不够。原因不同，下一次值得更换的部分也不同。',
        '你愿意试新方法，失败后又倾向从头再来。别人也许只看见你爱尝鲜，没看见你愿意把一个办法练熟。先约定试多少次，再据什么决定去留。',
        '你愿意尝试新办法，受挫后也倾向另找思路。给下一次尝试留一项不变的条件，才容易知道改善来自新方法，还是任务本身变简单了。',
      ],
    },
    {
      ids: ['C10', 'C50'],
      title: '你自己怎样学，又习惯怎样教？',
      readings: [
        '你听课会记例题，教人时也先演示。把第二个例子换一种外观，暂时不提示该用哪一步。看对方能否自己认出共同点，也能检验你讲清了多少。',
        '你自己靠例题留下记忆，教别人却想先讲原理。你脑中也许已经有几个例子在支撑原理，听的人还没有。先借给他一个你当时最好懂的例子。',
        '你自己会梳理概念之间的联系，教人却从演示入手。示范完请对方说出为什么先做这一步，看看他能否从具体动作里还原出你心里的那张图。',
        '你自己会画概念之间的关系，教人也从原理开始。若听者迟迟没动手，递给他一个只用其中一条原理的小任务，从他的第一步看还有哪里没连上。',
      ],
    },
  ],
  [
    {
      ids: ['Q22', 'Q26'],
      title: '替自己做选择和评判一件事，用的是同一把尺吗？',
      readings: [
        '你做选择时看重内心感受，判断对错时也会考虑具体处境。替两位朋友调解时，可以把两个人的名字互换一次，看看哪一条处境仍会让你想通融。',
        '你为自己做选择时愿意听从内心，判断对错却更重视公正。喜欢一个人和认同他的做法，可能会有不同答案。把两层都讲明白，对方更容易理解你为什么会拒绝某项请求。',
        '你做决定偏理性分析，判断对错时又会考虑当事人的处境。你也许会认真比较几套补救方案，最后为了照顾一个人的特殊困难改动其中一条。说清改变判断的条件，能让旁人也看懂这次例外。',
        '你会用分析做决定，判断对错时更在意公正。面对一次破例请求，除了核对规则，也可以问问大家获得遵守规则所需条件的机会是否相同。',
      ],
    },
    {
      ids: ['A109', 'A141'],
      title: '决策前听谁的意见，完成后怎样评价？',
      readings: [
        '你想先了解众人的看法，也看重做事的过程。讨论结束时请大家各说出一个可以观察的成果，免得合作很顺利，最后却没人知道事情算不算做完。',
        '你愿意广泛听意见，最后仍然看重结果。提前讲清哪些部分能共同决定、哪条目标已经确定，可以减少有人认真提了意见却觉得白费力气的落差。',
        '你喜欢独立判断，又重视推进过程。伙伴可能只看见你自己拍板，没看见你考虑了怎样做才对大家合适。把其中一项过程上的顾虑主动说出来。',
        '你愿意独立判断，也看重最后的结果。给自己加一次事后核对，请真正执行的人说说，为了得到这次结果付出了哪些原先没算进去的代价。',
      ],
    },
    {
      ids: ['C19', 'C51'],
      title: '有人出错和制度要改时，第一眼看哪里？',
      readings: [
        '队友出错时你先顾及他的情绪，讨论制度时也会留意谁的需要被遗漏。等对方缓过来，再请他带你走一遍出错前的操作，找到下次谁都能用上的改动。',
        '你会先安顿失误者的情绪，检查制度时却先找逻辑矛盾。把这两个时间点分开很有帮助。今天陪人把眼前的事情补上，明天再一起看哪两条要求其实无法同时满足。',
        '你先查出错的环节，讨论制度时又关心谁被遗漏。你可能正想从流程上避免同伴下次受困，但对方此刻只听到一串追问。先说明你想替下一次操作消除哪个障碍。',
        '你会先定位失误环节，也会检查规则是否前后一致。流程改好以后，请刚接手的人做一遍，看看一套纸面上说得通的安排，实际还会让谁卡住。',
      ],
    },
  ],
  [
    {
      ids: ['Q1', 'Q25'],
      title: '把事情列下来，就一定要照着做吗？',
      readings: [
        '你喜欢列清单，也习惯提前准备。清单之外突然多一件事时，先圈出今天即使没做完也没有实际后果的一项。给新事腾位置比默默把一天拉长更容易坚持。',
        '你爱列清单，也喜欢临场发挥。清单可能是在帮你卸下记忆负担，顺序仍要看现场。与人分工时标出唯一不能临时换的节点，其余留给自己调整。',
        '你习惯把事情记在脑子里，事前却愿意充分准备。自己心里有数的进度，伙伴可能一点也看不见。把下一次需要别人配合的时点单独写出来就够了。',
        '你爱把任务记在心里，也愿意临场发挥。一个人做事时这样很轻便。遇到有人等你交接，给双方留一条外部提醒，看看能否保留弹性又少掉催问。',
      ],
    },
    {
      ids: ['A36', 'A71'],
      title: '固定节奏和备用方案，哪一个更让你安心？',
      readings: [
        '你喜欢固定日常，也会准备备选办法。列出最近三次真正用到备用方案的情形。一直没用上而维护起来很费时的部分，也许可以留到风险出现时再准备。',
        '你喜欢稳定的日常，却通常觉得用不上备用方案。可以只挑一个一旦被打断就会影响别人的环节，提前约好那时该找谁，不必把全部日程重排一遍。',
        '你容易厌倦固定安排，却会给自己留后路。准备备选项也许恰好让你敢于换路线。和同伴约定哪些变化由你自己消化，哪些必须提前通知他们。',
        '你不喜欢固定的节奏，也很少需要预备第二套做法。碰到有明确截止时间的合作，先说好最迟在哪一天确认还来得及，给临场选择留条边界。',
      ],
    },
    {
      ids: ['C16', 'C08'],
      title: '自己的假期和大家的聚餐，什么时候定下来？',
      readings: [
        '你会给假期排好每天的安排，也喜欢尽早订餐。试着只固定需要预约的部分，留一个下午不排内容，观察空白让你更自在还是反而经常查看时间。',
        '你希望假期每天有安排，聚餐却想看大家当天的胃口。提前安排自己的时间和给同伴留选择，可以同时做到。先约齐人和时间，地点留两个备选。',
        '你想给假期留白，聚餐时反倒愿意尽早订好。需要提前确定的可能是大家共同承担的部分。回想只有你一个人出门时，还会不会这么早定好吃什么？',
        '你希望假期留几天空白，聚餐也愿意当天再选。若有人需要提早安排交通，可以先定一个会合地点和最晚决定时间，把去哪家店留到当天。',
      ],
    },
  ],
]

export function readAnswers(level: number, answers: number[]) {
  const { stats, mask } = score(level, answers)
  const flat = answers.every((v) => v === answers[0])
  const neutral = answers.filter((v) => v === 3).length
  const rows = levels[level].items.map(([id, right, leftText, rightText], i) => {
    const answer = answers[i]
    const axis = axes.findIndex((a) => a.pair.includes(right)),
      pair = axes[axis].pair
    const letter = answer === 3 ? 'X' : answer > 3 ? right : pair[1 - pair.indexOf(right)]
    const text =
      answer === 3
        ? '“' + leftText + '”和“' + rightText + '”两者相当'
        : (Math.abs(answer - 3) === 1 ? '较偏向' : '完全偏向') +
          '“' +
          (answer < 3 ? leftText : rightText) +
          '”'
    return { id, number: i + 1, strength: Math.abs(answer - 3), letter, axis, text }
  })
  const caution =
    neutral === rows.length
      ? '这份答卷每一题都选了中间项，无法区分四组偏好。报告只保留可供观察的问题，无法给出确定的类型。'
      : flat
        ? '这份答卷从头到尾选了同一个位置。题目左右方向会变化，以下推测需要用真实经历核对。'
        : neutral > rows.length / 2
          ? '超过一半的回答选在中间，以下解读只涉及有明确选择的场景。'
          : ''
  const byId = new Map(rows.map((row) => [row.id, row]))
  const preferences = stats.map((stat, i) => {
    const a = axes[i]
    const group = rows.filter((e) => e.axis === i)
    const [left, right] = [...a.pair].map((letter) => group.filter((e) => e.letter === letter).length)
    const middle = group.length - left - right
    const countText =
      a.labels[0] + ' ' + left + ' 次 · 中间 ' + middle + ' 次 · ' + a.labels[1] + ' ' + right + ' 次'
    const position = stat.tie
      ? '两端持平'
      : a.labels[stat.index] + ' ' + Math.max(stat.percent, 100 - stat.percent) + '%'
    // Favor a meaningful contrast over two answers in the same direction. When
    // examples are equally informative, use the more specific later tier.
    const possible = situations[i].slice(0, level + 1).map((scene, tier) => {
      const pair = scene.ids.map((id) => byId.get(id)!)
      const both = pair.every((e) => e.strength)
      const split = both && pair[0].letter !== pair[1].letter
      const rank =
        pair.filter((e) => e.strength).length * 16 +
        (split ? 8 : 0) +
        pair[0].strength +
        pair[1].strength +
        tier
      return { scene, pair, rank, both }
    })
    const { scene, pair, both } = possible.reverse().sort((x, y) => y.rank - x.rank)[0]
    const main = a.labels[stat.index],
      other = a.labels[1 - stat.index]
    const opposite = pair.filter((e) => e.strength && e.letter !== stat.letter)
    const same = group.filter((e) => e.letter === stat.letter).length
    function explainPattern() {
      if (middle === group.length) return '这一组全部选在中间，还看不出你更习惯哪一端。'
      if (stat.tie) return '两边都有明确选择，计入作答强度后正好抵消。单看 50% 会漏掉这种差别。'
      if (middle > group.length / 2)
        return '超过一半选在中间，分数主要来自 ' + (left + right) + ' 道有倾向的题。可以先从具体经历想起。'
      if (flat) return '选项的左右方向会变化。建议先核对这两题的原话。'
      if (same < group.length - same - middle)
        return '虽然选“' + other + '”的次数更多，但偏向“' + main + '”的程度更强，所以总分略偏' + main + '。'
      if (Math.abs(stat.percent - 50) < 10)
        return (
          '两端分数接近。' +
          [
            '可以把喜欢跟谁共处和怎样恢复精力分开看。',
            '可以对照接触新事物和向别人讲解时，自己需要的材料有什么不同。',
            '留意处理自己的选择和别人的难处时，你各自先考虑什么。',
            '提前定下时间，和提前决定每一步做法，是两件可以分开的事。',
          ][i]
        )
      if (both && opposite.length === 2)
        return '整组回答偏向' + main + '，下面两题却都落在' + other + '一侧。看看这两个场合有什么共同之处。'
      if (both && opposite.length === 1)
        return (
          '整体更偏' +
          main +
          '。第 ' +
          opposite[0].number +
          ' 题却更接近' +
          other +
          '一端，把它和另一题放在一起看更容易看出差别。'
        )
      return a.notes[stat.index]
    }
    const pattern = explainPattern()
    const branch = 2 * Number(pair[0].letter === a.pair[1]) + Number(pair[1].letter === a.pair[1])
    const body =
      flat || !both
        ? [
            '回想一次谈得很投入的聚会。结束时你最想找人接着聊，还是留一段不说话的时间？',
            '回想一次真正学会新东西的时刻，起作用的是做通了一个例子，还是突然理解了背后的原理？',
            '最近一次你愿意破例时，改变判断的是新的事实，还是更了解了当事人的难处？',
            '想想最近一次临时改期，你最先想做的是重新定下时间，还是把空出来的时间留着？',
          ][i]
        : scene.readings[branch]
    return {
      axis: i,
      position,
      pattern,
      left,
      middle,
      right,
      countText,
      body,
      title: both && !flat ? scene.title : '想一想 · ' + a.name,
      evidence: pair,
    }
  })
  return { mask, stats, preferences, rows, caution, flat, neutral }
}

export type Preference = ReturnType<typeof readAnswers>['preferences'][number]
export type Choice = ReturnType<typeof readAnswers>['rows'][number]
export const countsNote = '次数按每道题的选择方向统计。百分比还考虑了偏向程度，表示你在两端之间的位置。'
export function preferencesText(items: Preference[]) {
  return [
    '四维作答详解',
    countsNote,
    ...items.map((p) =>
      [
        axes[p.axis].name + ' · ' + p.position,
        p.countText + '。' + p.pattern,
        p.title,
        p.body,
        ...p.evidence.map((e) => '第 ' + e.number + ' 题　' + e.text),
      ].join('\n'),
    ),
  ].join('\n\n')
}
