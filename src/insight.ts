import { axes, levels, score } from './questions.ts'
import { zodiac, elements } from './library.ts'
import { lenses, type Probe, type Readings } from './lenses.ts'

type Scene = {
  probes: [Probe, Probe]
  title: string
  // Each entry pairs a reading with a concrete phrase the reader can try.
  readings: Readings
  scripts: Readings
}

const work: Scene[] = [
  {
    probes: [
      ['Q24', 'S'],
      ['Q13', 'J'],
    ],
    title: '接到一个含糊的任务',
    readings: [
      '你想先拿到细节，也愿意早排计划。面对一句“下周拿个方案”，你很可能先追问格式、时间和范围。最容易漏问的反倒是，收件人看完要做哪个决定。',
      '你想要具体信息，却愿意晚些再排计划。你可能在等一个真实样本，同伴却以为你还没开始。先交一张标了疑问的示例，比承诺尽快给出完整排期更有用。',
      '你习惯先看全貌，并提早做计划。你可能已想好整条路线，执行者却还不知道第一步交到什么程度才算完成。让对方反过来举个合格的例子，能尽早发现两人理解上的距离。',
      '你先看整体，也愿意晚些定计划。在方向还没定时，这给你留下了转弯的空间。等着接手的人最需要的，可能只是一个确定能看到初稿的时间。',
    ],
    scripts: [
      '“我先弄清这份方案要帮谁做什么决定，再和你核对交付细节。”',
      '“先给我看一份真实样本。今天我会把确定的部分和还缺的信息分开列出来。”',
      '“我说完大方向了。按你的理解，第一版里一定要出现哪三样东西？”',
      '“方向可以继续改，周三下午我一定拿两种做法给你选。”',
    ],
  },
  {
    probes: [
      ['A21', 'S'],
      ['A99', 'J'],
    ],
    title: '项目中途来了新需求',
    readings: [
      '你优先看现状，也习惯照计划走。你可能最先算出改动的成本。要避免别人把核算理解成拒绝，可以同时给出一个愿意重开讨论的条件。',
      '你看重眼前的情况，也会随时调整。眼前最具体的抱怨容易先被解决。改动之前，值得问问这次例外在全部使用者里占几成。',
      '你乐于想象新方向，同时重视原计划。你可能一面补充新点子，一面拒绝本轮调整。把探索和本次交付写成两个不同的问题，同伴才知道哪些意见现在就有用。',
      '你对可能性有兴趣，也愿意随时调整。你眼中的小实验，可能要求三位同伴重做手头工作。明确说出准备用它换掉哪项旧要求，能让讨论落到真实成本上。',
    ],
    scripts: [
      '“先按原计划走。如果本周又有三位用户碰到这个问题，我们就提前改。”',
      '“我先核对影响范围，再决定做一次补救还是改整个流程。”',
      '“这个方向值得单独试。我想保住这周的交付，周五拿半小时讨论下一版。”',
      '“要加这个功能，我提议本轮先去掉哪一项？我们把代价列出来再选。”',
    ],
  },
  {
    probes: [
      ['C02', 'S'],
      ['C20', 'J'],
    ],
    title: '团队需要在两种新工具中选一个',
    readings: [
      '你愿意跟着示例上手，面对好选项也倾向尽快选定。第一个顺畅的演示很有吸引力。正式拍板前，最好让最难迁移的一份旧资料也跑一遍。',
      '你会先动手试，也愿意多观望。实测能替你筛掉许多问题，但不停增加测试样本，可能仍无法在两个都好用的工具间做决定。试之前先约定一条淘汰标准。',
      '你想先理解设计思路，也希望尽快做决定。一旦某个方案的逻辑自洽，你可能很快认定它适合团队。把它交给最少接触这类工具的人试十分钟，看看解释成本。',
      '你重视底层思路，也愿意推迟二选一。你可能很善于解释两套系统将来各自适合什么，却难回答下周该用哪一套。可以先决定试用范围，把长期承诺留到试用后。',
    ],
    scripts: [
      '“演示跑通了。再试一次最容易出错的旧文件，没问题就定。”',
      '“两款都用同一个任务测，超过十分钟还得找人帮忙就先放下。”',
      '“我看好这个结构，但想听新同事边操作边讲哪里看不懂。”',
      '“先让一个小组用一周。周五只比较迁移花了多久、出了几次错。”',
    ],
  },
]
const relating: Scene[] = [
  {
    probes: [
      ['Q19', 'I'],
      ['Q26', 'F'],
    ],
    title: '朋友抱怨自己受了委屈',
    readings: [
      '你偏向倾听，判断时也愿意体谅具体处境。沉默能留空间，却可能让对方不知道你听懂了哪一段。复述一句最关键的委屈，再等对方纠正。',
      '你习惯先听，心里可能在衡量对错是否公平。等你说出第一句判断，朋友容易把它当成最终裁决。把你还没听懂的地方先问出来，谈话会多一条路。',
      '你愿意说出自己的看法，也偏向体谅当事人。你可能很快替朋友讲出他的难处。如果对方突然不再补充细节，试试把解释权交还给他。',
      '你偏向主动表达，也重视公平。替朋友指出规则漏洞也许很自然，但他可能还在消化被区别对待的失落。先确认此刻要讨论的究竟是哪一件事。',
    ],
    scripts: [
      '“听上去最难受的是没人先问过你。我理解对了吗？”',
      '“我还不确定他们当时知道多少。你最希望我先听懂哪一段？”',
      '“我刚才替你说了很多。你自己会怎么形容那个瞬间？”',
      '“我能想到一个申诉的办法。你现在想听，还是想先把事情讲完？”',
    ],
  },
  {
    probes: [
      ['A291', 'F'],
      ['A8', 'F'],
    ],
    title: '亲近的人失约，理由又很充分',
    readings: [
      '你说话偏委婉，也倾向体谅动机。你可能替对方讲清了所有难处，却没告诉他，自己为了这次见面放弃了什么。难处和影响都说出来，下一次才有具体的改法。',
      '你表达得比较委婉，评价时却很重视结果。嘴上说“没事”，心里可能已经降低了对下一次约定的期待。把希望对方补上的动作说出来，能给关系留一次修复机会。',
      '你说话直接，评判时却会看动机。你心里可能完全相信对方有苦衷，只是习惯先讲哪里出了问题。把你已经给予的信任说出来，能省下一轮不必要的辩解。',
      '你表达直接，也看重事情最终造成的影响。对方若反复解释原因，你可能会觉得他在回避问题。先把你认可的理由说清楚，再谈下次怎么通知彼此。',
    ],
    scripts: [
      '“我明白你临时走不开。我也为今天推了别的安排，我们重新约个能确定的时间吧。”',
      '“我刚才说没事，其实我等得有点难受。下次能提前发条消息吗？”',
      '“我相信你没有故意放我鸽子。我想直接说说我等的那段时间。”',
      '“理由我听懂了。我们来约定一下，以后超过几点没到就先各自安排。”',
    ],
  },
  {
    probes: [
      ['C27', 'F'],
      ['C43', 'F'],
    ],
    title: '朋友争执后追问你到底站哪边',
    readings: [
      '你想先让双方感到被理解，说真话时也会考虑对方能否接受。你可能帮两边都说出了难处，却让朋友听不见你自己的判断。试着单独留一句讲你的立场。',
      '你愿意先理解双方，给反馈时又习惯摆出证据。从安抚切到举证的那一刻，朋友可能以为你突然改了立场。提前告诉他你接下来想核对事实，会更好接住这次转折。',
      '你先梳理论点，但在开口前会斟酌朋友能否接受。你心里可能已经判断得很清楚，真正说出来却只剩一句安慰。可以把分歧缩小到一个具体行为。',
      '你倾向梳理论点，并把证据拿出来谈。这适合澄清争议，但朋友的“你站哪边”也可能是在确认你们的关系。先交代你愿意支持他什么，再谈你保留意见的地方。',
    ],
    scripts: [
      '“我理解你们各自的难处。我自己的看法是，那句话确实说重了。”',
      '“我明白你怎么会生气。接下来我想和你核对一下，当时你们各自答应了什么。”',
      '“我担心的是你替他做了那个决定。你愿意听听我看到的后果吗？”',
      '“我愿意陪你去把话说清楚。至于他是不是故意的，我还缺一条信息。”',
    ],
  },
]

// Each element changes what to watch for in the two conversations.
// Branches follow the actual answers in that scene, including reversed items.
const elementNotes = [
  [
    '火象故事强调起步的冲劲。既然你愿意早定方向，可以先决定做哪次小试验，把正式承诺留到看到结果后。',
    '把火象的行动欲放进一件可撤销的小事里。今天就能试一次，明天仍有权改主意。',
    '把火象的直率用来讲自己的感受。先把你想维护的东西说出来，再替对方找理由。',
    '火象的直接遇上你想讲清事实的习惯，容易加快对话节奏。每提一个判断，留出一轮让对方回应。',
  ],
  [
    '土象的稳妥感可以来自一条可复查的标准。计划定下后，写清楚出现什么情况你会愿意重做。',
    '若你也在意土象故事里的稳定，可以固定检查时间，让具体做法保持弹性。',
    '土象重视兑现。谈完感受后，把关心落到一件双方都知道何时会发生的小事上。',
    '土象习惯用行动表示可靠。谈好补救办法以后，再问对方是否还有没说完的感受。',
  ],
  [
    '借风象热衷交流的意象，在拍板之前请一位持反对意见的人把方案复述一遍，看看你们究竟在哪一步分岔。',
    '风象故事里不断冒出的新问题可能让讨论延长。散会前只留一个需要下次回答的问题。',
    '风象给出的提醒是换位表达。请对方用自己的话复述你的需要，看看体谅有没有遮住你的立场。',
    '按风象的思路试一次角色互换。先替对方说出最有力的理由，让他确认以后再谈分歧。',
  ],
  [
    '借水象关注气氛的视角，定案之前单独问问最安静的同伴，他还有哪一步没有把握。',
    '水象故事容易让人留意他人的迟疑。给同伴多留一次改口的机会，也说清什么时候结束等待。',
    '用水象的敏感留意情绪，同时把你猜到的感受说成一个问题，给对方说“不对”的机会。',
    '水象提供了另一个切入点。讲完事实，问问同一件事落在对方身上，最难受的是哪一刻。',
  ],
]

// Read the two decision dimensions together. The element picks a hypothetical
// situation, never a preference, and ties do not inherit a default letter.
const decisions: Record<string, string[]> = {
  ST: [
    '你习惯从事实里找标准。假设有人提议今天就把新流程推给所有人，你可能先想测它能快几分钟。试一次最麻烦的例外，往往比多跑十次顺利的流程更能决定要不要推广。',
    '过去几次都没出错，是你继续沿用旧办法的好理由。但如果每次都靠同一个熟手收尾呢？让新人只照说明做一遍，看看可靠的是流程，还是那个人。',
    '两个人都说方案“更快”，你可能想用一次计时结束争论。先请他们各自圈出开始和结束的那一步。一个人算到发货，另一个算到签收，再精确的数字也解不开这场分歧。',
    '你可能习惯用事实把争执还原清楚。设想朋友在意的是你改约前没问他，而你一直在解释自己只迟了十分钟。时间线完全正确，仍然可能答错了他想问的问题。',
  ],
  SF: [
    '看见同伴手忙脚乱，你可能直接替他做完最急的一步。第二次遇到同样的事，观察他是更敢自己动手，还是开始习惯等你接手。两种结果都可能始于一次体贴的帮忙。',
    '你可能把照顾人落实成固定的习惯，比如每次聚会都负责订好位置。下次先停一轮，让大家说说现在需要什么。曾经令人安心的安排，也可能让双方都不好意思提改变。',
    '你会记得每个人上次碰到的具体困难。试着在替大家转述之前问一句，“你希望我把哪部分带到会上？”知道细节和获得代言的同意之间，往往还差这一步。',
    '你可能从一个人没吃完的饭、忽然变短的回复里察觉变化。试着把“今天话少了”和“他在生我的气”分开写。前一句可以核对，后一句要等他自己补充。',
  ],
  NT: [
    '你可能在脑中很快推演出一条更好的路线。若团队也急着开工，最值得先做的往往是专挑一个能推翻这条路线的例子。什么结果会让你明天就叫停？',
    '你可能想用一套更简洁的规则替掉积累多年的惯例。试着请老同事讲一次“按规矩办反而出错”的经历。旧办法里看似多余的那一步，也许承担着你还没纳入模型的风险。',
    '你可能享受和别人把一个观点辩到足够严密。散会后分别写下“我改变了哪个判断”和“我们决定做什么”。若前一行很长，后一行还是空白，讨论可能还缺一次明确的取舍。',
    '你可能很快从一次冷场里推导出关系出了什么问题。先想两个同样说得通的解释，再问一句能把它们区分开的话。“你想先自己想想，还是担心说出来我会介意？”',
  ],
  NF: [
    '你可能容易被“这件事能让谁过得更好”打动。有人邀请你一起做公益项目时，先想清楚愿不愿意连续四周做最重复的那项工作。认同目标和适合这个角色可以有不同答案。',
    '你可能愿意为一段有意义的合作长期投入。把最初珍惜的东西写下来，再看它最近一次出现是什么时候。若只剩履约的惯性，值得和伙伴商量能否换种方式延续初衷。',
    '你可能很会把不同意见连成一个大家都认同的愿景。试着追问预算砍半时各自最想保住哪一项。那些听起来相同的价值，往往在必须放弃一些东西时才露出区别。',
    '你可能会顺着朋友的一次失落，想到他一直以来想过的生活。先问问他今天最想被理解的那一件事。你们也许对长远方向很有共鸣，他眼下需要的却只是有人陪他熬过今晚。',
  ],
}

export interface Evidence {
  id: string
  number: number
  strength: number
  letter: string
  axis: number
  text: string
  first: boolean
}
export interface Chapter {
  heading: string
  title: string
  body: string
  evidence: Evidence[]
  note?: string
  script?: string
}
export const caveat = '判断来自这份自测答卷。星座和元素只用来提出反思问题，不参与计分，也不能预测行为。'
const describe = (axis: number, letter: string) => axes[axis].labels[axes[axis].pair.indexOf(letter)]
function contrast(e: Evidence, stats: ReturnType<typeof score>['stats']) {
  const s = stats[e.axis],
    a = axes[e.axis]
  const position = Math.max(s.percent, 100 - s.percent)
  if (s.tie)
    return '在“' + a.name + '”上，你的总分刚好持平。第 ' + e.number + ' 题里的方向只适合解释这个场景。'
  if (e.letter !== s.letter)
    return (
      '你的“' +
      a.name +
      '”整体偏' +
      describe(e.axis, s.letter) +
      '（' +
      position +
      '%），第 ' +
      e.number +
      ' 题却更靠近' +
      describe(e.axis, e.letter) +
      '一端。这一题提醒你留意偏好何时会改变。'
    )
  return (
    '第 ' +
    e.number +
    ' 题和“' +
    a.name +
    '”的整体方向一致（' +
    describe(e.axis, e.letter) +
    ' ' +
    position +
    '%）。' +
    (position < 60 ? '两端分差较小，换个场景再看尤其有用。' : '')
  )
}

export function analyse(level: number, answers: number[], signIndex: number) {
  const sign = zodiac[signIndex]
  if (!sign) throw new RangeError('无效的星座')
  const { stats, mask } = score(level, answers)
  const lens = lenses[sign.en]
  const flat = answers.every((v) => v === answers[0])
  const neutral = answers.filter((v) => v === 3).length
  const outer = mask[0] + mask[3]
  const reflection =
    !flat && neutral <= answers.length / 2 && Object.hasOwn(lens.reflection, outer)
      ? {
          context: describe(0, mask[0]) + ' · ' + describe(3, mask[3]),
          question: lens.reflection[outer as keyof typeof lens.reflection],
        }
      : undefined
  const pairCode = mask.slice(1, 3)
  const decision =
    decisions[pairCode] && !flat && neutral <= answers.length / 2
      ? {
          title: pairCode + ' × ' + elements[sign.element][0],
          context: stats
            .slice(1, 3)
            .map((s, i) => axes[i + 1].labels[s.index] + ' ' + Math.max(s.percent, 100 - s.percent) + '%')
            .join(' · '),
          text: decisions[pairCode][sign.element],
          close: stats.slice(1, 3).some((s) => Math.abs(s.percent - 50) < 10)
            ? '这里的分数接近中点，也可以想想自己何时会反过来做。'
            : '',
        }
      : undefined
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
    return { id, number: i + 1, strength: Math.abs(answer - 3), letter, axis, text, first: false }
  })
  function evidence(probes: Probe[]) {
    return probes.map(([id, first]) => {
      const e = rows.find((r) => r.id === id)!
      return { ...e, first: e.letter === first }
    })
  }
  const key = evidence(lens.probes)
  const ordered = [...key]
    .filter((e) => e.strength)
    .sort(
      (a, b) =>
        Number(b.letter !== stats[b.axis].letter) - Number(a.letter !== stats[a.axis].letter) ||
        b.strength - a.strength,
    )
  const branch = (pair: Evidence[]) => (pair[0].first ? 0 : 2) + (pair[1].first ? 0 : 1)
  const caution =
    neutral === rows.length
      ? '这份答卷每一题都选了中间项，无法区分四组偏好。下面只保留问题与观察方法，星座不会替你补出答案。'
      : flat
        ? '这份答卷从头到尾选了同一个位置。题目左右方向会变化，以下推测需要用真实经历核对。'
        : neutral > rows.length / 2
          ? '超过一半的回答选在中间，以下解读只涉及有明确选择的场景。'
          : ''
  const focus: Chapter = {
    heading: sign.name + '的提问',
    title: lens.question,
    body:
      ordered.length === 2
        ? lens.readings[branch(key)]
        : ordered.length === 1
          ? '第 ' +
            key.find((e) => !e.strength)!.number +
            ' 题你选了两者相当。只凭另一题，没法把这两个偏好连成固定模式。回想两次选择不同的经历，哪一次有别人在等你的回应？'
          : '这两题都选在中间。试着分别回想独自处理和与人协商时的做法，看看答案会不会分开。这里暂时不推断你更像哪一端。',
    evidence: key,
    note: ordered.length ? contrast(ordered[0], stats) : undefined,
  }
  const used = new Set(key.map((e) => e.id))
  function chapter(scenes: Scene[], relationship: boolean): Chapter {
    // Prefer concrete recent scenarios. Fall back to a different scene if either item is neutral.
    const options = scenes
      .slice(0, level + 1)
      .map((scene) => {
        const pair = evidence(scene.probes)
        return {
          scene,
          pair,
          rank:
            pair.filter((e) => e.strength > 0).length * 20 -
            pair.filter((e) => used.has(e.id)).length * 4 +
            pair.reduce((n, e) => n + e.strength, 0),
        }
      })
      .reverse()
      .sort((a, b) => b.rank - a.rank)
    const { scene, pair } = options[0]
    pair.forEach((e) => used.add(e.id))
    const decisive = pair.every((e) => e.strength)
    const choice = branch(pair)
    return {
      heading: relationship ? '关系与表达' : '工作与决策',
      title: scene.title,
      evidence: pair,
      body: decisive
        ? scene.readings[choice]
        : relationship
          ? '你在这组题里保留了中间选项。下次听到一句“你觉得呢”，留意自己先回应了感受、给了建议，还是先问清对方要什么。熟悉程度会不会改变这个顺序？'
          : '这两题还不足以推断你通常怎样推进工作。找一件有明确期限、一件可以自由安排的任务，对比自己各自在什么时候开始、什么时候做了第一个决定。',
      script: decisive ? scene.scripts[choice] : undefined,
      note: decisive
        ? elementNotes[sign.element][(relationship ? 2 : 0) + (pair[1].first ? 0 : 1)]
        : undefined,
    }
  }
  const job = chapter(work, false),
    relation = chapter(relating, true)
  const exceptions = rows.filter(
    (e) => !used.has(e.id) && e.strength && e.letter !== stats[e.axis].letter && !stats[e.axis].tie,
  )
  const standout = exceptions.sort((a, b) => {
    const rank = (e: Evidence) =>
      e.strength * 30 + Math.abs(stats[e.axis].percent - 50) + (e.id.startsWith('C') ? 6 : 0)
    return rank(b) - rank(a)
  })[0]
  function counterExample(e: Evidence) {
    const group = rows.filter((item) => item.axis === e.axis)
    const count = group.filter((item) => item.letter === e.letter).length
    const similar = group.filter((item) => item.letter === stats[e.axis].letter).length
    const abstain = group.length - similar - count
    return (
      '在“' +
      axes[e.axis].name +
      '”的 ' +
      group.length +
      ' 道题里，你有 ' +
      similar +
      ' 次偏向' +
      describe(e.axis, stats[e.axis].letter) +
      '，' +
      count +
      ' 次偏向' +
      describe(e.axis, e.letter) +
      (abstain ? '，还有 ' + abstain + ' 次选在中间' : '') +
      '。第 ' +
      e.number +
      ' 题就是一次反向选择。'
    )
  }
  const limits: Chapter | undefined = standout
    ? {
        heading: '再看一眼',
        title: '四个字母没有说完的部分',
        body: counterExample(standout),
        note: [
          '分别回想一次你主动加入讨论、一次你需要安静的经历。真正改变你意愿的是人数、话题，还是你对现场的熟悉程度？',
          '回想学新东西和给别人讲解的两个场景。你自己入门需要的材料，和你习惯拿来教人的材料一样吗？',
          '试着互换当事人的身份。给亲近的人建议和替团队定规则时，你愿意为同一种困难破例吗？',
          '把最近一次改期分成两种代价来看。自己重排时间和让别人等你，哪一项更容易促使你提前决定？',
        ][standout.axis],
        evidence: [standout],
      }
    : undefined
  const chapters = [focus, job, relation]
  if (limits) chapters.push(limits)
  return {
    sign,
    element: elements[sign.element][0],
    mask,
    stats,
    decision,
    reflection,
    caution,
    premise: lens.premise,
    chapters,
    experiment: lens.experiment,
    check: lens.check,
  }
}

export type Insight = ReturnType<typeof analyse>
export function insightText(report: Insight) {
  const { sign, element, mask, stats, decision, reflection, caution, premise, chapters, experiment, check } =
    report
  return [
    '星序 ORBIT · 综合人格报告',
    mask + ' × ' + sign.name + ' · ' + element,
    stats
      .map(
        (s, i) =>
          axes[i].name +
          '　' +
          axes[i].labels[0] +
          ' ' +
          (100 - s.percent) +
          '% / ' +
          axes[i].labels[1] +
          ' ' +
          s.percent +
          '%',
      )
      .join('\n'),
    caveat,
    caution,
    ...chapters.flatMap((c, i) => [
      c.heading + '  ·  ' + c.title,
      !i && premise,
      c.body,
      c.note,
      c.script && '可以这样说\n' + c.script,
      c.evidence.map((e) => '第 ' + e.number + ' 题　' + e.text).join('\n'),
      !i &&
        decision &&
        [decision.title, decision.context, decision.text, decision.close].filter(Boolean).join('\n'),
    ]),
    '这周做一次小实验',
    experiment,
    check,
    reflection && '再想一步 · ' + reflection.context + '\n' + reflection.question,
  ]
    .filter(Boolean)
    .join('\n\n')
}
