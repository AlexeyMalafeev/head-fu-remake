// Additional playable story scripts.
(function () {
  'use strict';
  const HF = window.HF;

  HF.STORIES.momo = {
    title: 'Momo and the Undelivered Letter',
    retry: 'The post can wait one more round.',
    epilogue: 'Delivered, thirty springs later.',
    intro: {
      bg: 'bridge',
      left: 'momo',
      lines: [
        { who: 'momo', face: 'focus', text: 'Six parcels, eight minutes. New record! Hang on. Who left a letter under my bridge?' },
        { who: 'narrator', text: 'Two stones had kept the envelope out of the current. The address was mud. Three little teeth had bitten into the seal.' },
        { who: 'momo', face: 'think', text: 'I could do my whole afternoon round before this dries. Well, whoever you are, it’s your turn.' },
      ],
    },
    chapters: [
      {
        opp: 'sumi',
        rank: 0,
        pre: [
          { who: 'momo', face: 'worried', text: 'Can you read mud? I usually wash it off, but there goes the ink.' },
          { who: 'sumi', face: 'think', text: 'Leave it flat to dry. I’ll brush it off. You’ll poke a hole in it if you keep checking.' },
          { who: 'momo', face: 'focus', text: 'Oh, I can wait. I can absolutely wait. Sumi? Please spar with me before I poke it again.' },
        ],
        post: [
          { who: 'sumi', face: 'happy', text: 'Dry as a bone. See the leaf inside a circle? Forwarding stamp. And this postmark is thirty springs old.' },
          { who: 'momo', face: 'shock', text: 'Thirty! Better start with the sender. Bao knows every bun that ever nibbled a seal.' },
        ],
      },
      {
        opp: 'bao',
        rank: 1,
        pre: [
          { who: 'bao', face: 'happy', text: 'Rice paste. We all used to sneak a taste. Those could be anybody’s teeth.' },
          { who: 'momo', face: 'think', text: 'Then why is there a square nick between two of the bites?' },
          { who: 'bao', face: 'smug', text: 'I have the old seal samples! Market rules. Beat the stallholder and pick your prize. Most people take a bun.' },
        ],
        post: [
          { who: 'bao', face: 'focus', text: 'Here. Same nick. The postmaster dropped his stamp on my stove. Nori forwarded his mail when he retired.' },
          { who: 'momo', face: 'happy', text: 'Aha! Find the sender and he can tell me who it was for.' },
        ],
      },
      {
        opp: 'nori',
        rank: 2,
        pre: [
          { who: 'momo', face: 'focus', text: 'Bao says you used to forward the postmaster’s mail. Ring any bells?' },
          { who: 'nori', face: 'shock', text: 'My leaf stamp! His forwarding slip is in the bottom hat. Thirty spring hats above it. Stand back.' },
          { who: 'momo', face: 'smug', text: 'Hand me the stack. If I can beat you on a floor full of springs, will you trust me with your filing?' },
          { who: 'nori', face: 'think', text: 'You win, you can lift the stack. I’d sooner lose a bout than another ceiling tile.' },
        ],
        post: [
          { who: 'nori', face: 'happy', text: 'One hat stuck to the ceiling. One slip stuck to the brim. Box seven, Palace Gate.' },
        ],
      },
      {
        opp: 'gonta',
        rank: 3,
        pre: [
          { who: 'gonta', face: 'focus', text: 'BOX SEVEN JAMMED. LAST SHAKE PUT SEED CATALOGUES IN PUDDLE.' },
          { who: 'momo', face: 'focus', text: 'I can catch those. Test me first. If I’m quick enough to beat you, give the box a shake.' },
        ],
        post: [
          { who: 'narrator', text: 'Gonta shook the lid. Momo came up with a mouthful of seed catalogues. All dry.' },
          { who: 'gonta', face: 'proud', text: 'READING NEW ADDRESS INSIDE LID. BAMBOO GROVE. HOUSE WITH EYEBROW ON DOORBELL.' },
        ],
      },
      {
        opp: 'sensei',
        rank: 4,
        pre: [
          { who: 'sensei', face: 'think', text: 'Before you open it, feel under the flap. A cherry petal. I tucked it in on my last postal round.' },
          { who: 'momo', face: 'shock', text: 'It’s there! Who was the letter for?' },
          { who: 'sensei', face: 'blush', text: 'Me. I put it in the post on my last day, then moved before the next collection. Ever won a postmaster’s stamp, courier?' },
          { who: 'momo', face: 'happy', text: 'The old courier’s bout? I thought that went out with rice paste. Put up your eyebrows!' },
        ],
        post: [
          { who: 'sensei', face: 'happy', text: 'Fairly won. Stamp it delivered for me. Shall we open it where you found it?' },
        ],
      },
    ],
    ending: {
      bg: 'bridge',
      left: 'momo',
      right: 'sensei',
      setting: 'cherries',
      lines: [
        { who: 'narrator', text: 'Under the cherry tree Sensei broke the seal. A pressed petal slipped out onto his beard.' },
        { who: 'sensei', face: 'calm', text: '“Dear me. When you retire, stay till the blossoms fall. Just once.” Are you due anywhere, Momo?' },
        { who: 'momo', face: 'happy', text: 'Probably. Scoot over, Postmaster.' },
        { who: 'narrator', text: 'For once, the fastest head in the valley stayed until the last petal fell.' },
      ],
    },
  };

  HF.STORIES.sensei = {
    title: 'Sensei Fuzz Takes Flight',
    retry: 'Even a master gets homework.',
    epilogue: 'Tomorrow’s lesson takes just one branch.',
    intro: {
      bg: 'bamboo',
      left: 'sensei',
      lines: [
        { who: 'sensei', face: 'proud', text: 'Class! Observe how beautifully your teacher hovers.' },
        { who: 'narrator', text: 'Thirty sparrows banked left. Sensei flew straight into a shrub. One leaf stuck fast in his beard.' },
        { who: 'sensei', face: 'think', text: 'Ah. The class appears to have moved on.' },
      ],
    },
    chapters: [
      {
        opp: 'kenji',
        rank: 0,
        pre: [
          { who: 'kenji', face: 'shock', text: 'Ow! Your left eyebrow went up first. I know because the right one is still in my eye.' },
          { who: 'sensei', face: 'worried', text: 'Trade places with me, student. You watch from below and teach me to rise level. I’ll take your usual exam.' },
          { who: 'kenji', face: 'smug', text: 'My exam? Win a bout against the teacher. I like teaching already.' },
        ],
        post: [
          { who: 'kenji', face: 'happy', text: 'You pass. Listen to those flaps, though. Flap-flap instead of FLAP. Poko can give you a steadier beat.' },
        ],
      },
      {
        opp: 'poko',
        rank: 2,
        pre: [
          { who: 'poko', face: 'focus', sfx: 'wallChime', text: 'DONG. Both brows on the strike. Spar with me until you can feel that level rise.' },
          { who: 'sensei', face: 'worried', text: 'At my age things echo even when nobody rings.' },
        ],
        post: [
          { who: 'sensei', face: 'happy', text: 'Both on the beat and I rise straight. Now if I want to bank left... I could let the right one lift a whisker early.' },
          { who: 'poko', face: 'happy', text: 'Try it behind Momo. She hasn’t gone straight across that bridge in her life.' },
        ],
      },
      {
        opp: 'momo',
        rank: 3,
        pre: [
          { who: 'momo', face: 'happy', text: 'Hey, you brought a wind indicator! That leaf in your beard just pointed at me.' },
          { who: 'sensei', face: 'focus', text: 'Give me a moving target, courier. One bridge bout. Afterwards I’ll try that left bank in your slipstream.' },
        ],
        post: [
          { who: 'momo', face: 'shock', text: 'You followed my turn! And the leaf landed on me. Feeling brave? Try banking in the crosswind at Frosty Pass.' },
        ],
      },
      {
        opp: 'yuki',
        rank: 4,
        pre: [
          { who: 'yuki', face: 'focus', text: 'See the red shrine gate? The wind blows sideways across it. One bout to warm up, then follow my snowflake through.' },
          { who: 'sensei', face: 'happy', text: 'A private lesson! I brought my best eyebrows.' },
        ],
        post: [
          { who: 'yuki', face: 'happy', text: 'You banked into the gust and landed on the gate. The gate is still standing. I’d call that control.' },
        ],
      },
    ],
    ending: {
      bg: 'bamboo',
      left: 'sensei',
      lines: [
        { who: 'narrator', text: 'At dawn the smallest sparrow dipped a wing. Sensei dipped a brow and followed her round the bamboo. Then she landed on a twig. He eyed its width.' },
        { who: 'sensei', face: 'happy', text: 'Same time tomorrow, teacher? I’ll bring crumbs. Perhaps you could bring a slightly wider branch.' },
      ],
    },
  };

  HF.STORIES.yuki = {
    title: 'Yuki and the Smallest Pawprint',
    retry: 'The tracks are still fresh.',
    epilogue: 'Two tails vanished into the snow.',
    intro: {
      bg: 'snow',
      left: 'yuki',
      lines: [
        { who: 'narrator', text: 'Inside one big pawprint lay a very small one. Beside the next big print there was only a shivering fox cub.' },
        { who: 'yuki', face: 'calm', text: 'Into my spare blue scarf with you. Hear her calling? You can show me which prints are yours.' },
      ],
    },
    chapters: [
      {
        opp: 'momo',
        rank: 0,
        pre: [
          { who: 'momo', face: 'worried', text: 'Stop! A fox came over this bridge looking for her baby. What are you carrying off in that scarf?' },
          { who: 'yuki', face: 'think', text: 'The little fool who followed your dash yesterday. He’s finally warm. I’m taking him to his mother.' },
          { who: 'momo', face: 'focus', text: 'I lost sight of him once already. You want across my bridge, you’ll have to get past me.' },
        ],
        post: [
          { who: 'momo', face: 'happy', text: 'I give. Look at him snuggling up to you. The small prints stop at the bridge. The big ones go under Nori’s shop awning.' },
        ],
      },
      {
        opp: 'nori',
        rank: 1,
        pre: [
          { who: 'nori', face: 'worried', text: 'A grown fox ducked behind my rack. All my floor traps are still set. I can get you through them.' },
          { who: 'yuki', face: 'focus', text: 'You’d spring the whole row on him. Try me in the clear aisle. If I win, you hold the cub and I clear the traps myself.' },
        ],
        post: [
          { who: 'narrator', text: 'From his nest of blue wool on Nori’s brim, the cub watched Yuki spring the hats one at a time. Pop. Pop. All clear.' },
          { who: 'nori', face: 'think', text: 'There she goes, through the bamboo. That red tassel behind her ear is off my best hat!' },
        ],
      },
      {
        opp: 'sensei',
        rank: 3,
        pre: [
          { who: 'yuki', face: 'worried', text: 'Back in my scarf, little one. The big tracks vanish on these bamboo leaves. Now all I hear is your beard rustling.' },
          { who: 'sensei', face: 'happy', text: 'An excellent beard for beginners. Spar with me. After every rustle, listen in the gap before the next one.' },
        ],
        post: [
          { who: 'yuki', face: 'focus', text: 'There. Two barks uphill, by the iced-up mouth of the pass. I hear you now.' },
        ],
      },
      {
        opp: 'gonta',
        rank: 4,
        stage: 'snow',
        setting: 'iceBlock',
        pre: [
          { who: 'gonta', face: 'worried', text: 'MOTHER BEHIND ICE. GONTA CAN BREAK IT. LITTLE FOX SCARED OF BOOM.' },
          { who: 'yuki', face: 'calm', text: 'He’s tucked in the hollow log, ears under the scarf. Listen. He’s snoring.' },
          { who: 'gonta', face: 'focus', text: 'GONTA NEED PARTNER QUICK ENOUGH TO CATCH FALLING ICE. TRY ON DRY GROUND FIRST.' },
        ],
        post: [
          { who: 'gonta', face: 'proud', text: 'YOU QUICK ENOUGH. GONTA TAKE MIDDLE. WATCH SIDES.' },
          { who: 'narrator', text: 'Gonta cracked the ice down the middle. Yuki sealed the loose sides together overhead. The snoring never stopped.' },
        ],
      },
    ],
    ending: {
      bg: 'snow',
      left: 'yuki',
      setting: 'arch',
      lines: [
        { who: 'narrator', text: 'Under their new arch the vixen shook a red tassel out of her eye. A little blue bundle uncurled, sniffed her nose and wagged its tail.' },
        { who: 'yuki', face: 'blush', text: 'Off you go. Nori can put the hat on my account.' },
        { who: 'narrator', text: 'Two sets of prints climbed the pass. This time the small ones ran alongside the big ones.' },
      ],
    },
  };

  HF.STORIES.bao = {
    title: 'Bao Jumps Off the Menu',
    retry: 'Let the dough rise again.',
    epilogue: 'Top billing for a little bun.',
    intro: {
      bg: 'market',
      left: 'bao',
      lines: [
        { who: 'bao', face: 'shock', text: 'I signed up under ACROBATS. Somebody moved my name next to the soy sauce!' },
        { who: 'narrator', text: 'The ringmaster turned the programme over and drew an empty star. One audition in the market before the evening bill went up. The star could be Bao’s.' },
        { who: 'bao', face: 'focus', text: 'Right. What can I jump through that nobody can eat?' },
      ],
    },
    chapters: [
      {
        opp: 'nori',
        rank: 0,
        pre: [
          { who: 'bao', face: 'think', text: 'Got a hoop a bun could jump through?' },
          { who: 'nori', face: 'smug', text: 'Beat me and take your pick of the damaged hats. The crown comes right out of that straw one.' },
        ],
        post: [
          { who: 'nori', face: 'shock', text: 'Take the brim. I’ll put a price on the hole as soon as I work out where to stick the label.' },
        ],
      },
      {
        opp: 'sumi',
        rank: 1,
        stage: 'market',
        pre: [
          { who: 'sumi', face: 'think', text: 'From the cheap seats your hoop looks like a noodle. May I paint it gold?' },
          { who: 'bao', face: 'worried', text: 'With what? There’s a sign on that gilding pot. “Portraits of champions only.”' },
          { who: 'sumi', face: 'wink', text: 'Then beat the artist and sit for your portrait. You may wear a hoop.' },
        ],
        post: [
          { who: 'sumi', face: 'proud', text: 'There’s a gold portrait of you on the rim. And a very thick gold frame. Visible from the back row!' },
        ],
      },
      {
        opp: 'sensei',
        rank: 2,
        pre: [
          { who: 'sensei', face: 'calm', text: 'Soft landing first. Aim for my eyebrows.' },
          { who: 'narrator', text: 'Bao missed by the length of a bun. A magnificent white beard caught him.' },
          { who: 'sensei', face: 'smug', text: 'Now you know why I grew it. Practice bout. Win the landing cushion and it’s yours for the show.' },
        ],
        post: [
          { who: 'sensei', face: 'think', text: 'When do you plan to land? Oh. You’re on the cushion already.' },
        ],
      },
      {
        opp: 'poko',
        rank: 3,
        pre: [
          { who: 'bao', face: 'worried', text: 'My hoop’s gold and my landing’s soft. Trouble is, once I tuck up, I can’t see when to open out.' },
          { who: 'poko', face: 'focus', sfx: 'wallChime', text: 'DONG! Take off at the strike. Untuck when the echo reaches you. Give me a bout to rehearse the timing.' },
        ],
        post: [
          { who: 'bao', face: 'happy', text: 'Right on the echo! Will you ring for me tonight?' },
          { who: 'poko', face: 'happy', text: 'Look for the bell in the cheap seats. I’ll be under it.' },
        ],
      },
      {
        opp: 'kenji',
        rank: 4,
        stage: 'market',
        setting: 'circus',
        pre: [
          { who: 'kenji', face: 'happy', text: 'Last light! The ringmaster left one slot after our exhibition bout. Winner gets a solo.' },
          { who: 'bao', face: 'focus', text: 'That’ll do. Gold ring up high, cushion in the steamer. Nobody light the stove!' },
        ],
        post: [],
      },
    ],
    ending: {
      bg: 'market',
      left: 'bao',
      setting: 'circus',
      lines: [
        { who: 'kenji', face: 'happy', text: 'Market champion, you’re on. Clear the ring for Bao!' },
        { who: 'narrator', sfx: 'wallChime', text: 'From the cheap seats came one DONG. Bao leapt. On the echo he opened out, sailed through the gold and settled in his steamer. The lid didn’t rattle.' },
        { who: 'narrator', text: 'The ringmaster crossed Bao off the menu. In the star above the acrobats he wrote BAO. The back row wanted an encore.' },
        { who: 'bao', face: 'proud', text: 'For my encore I shall disappear before anyone finds the soy sauce.' },
      ],
    },
  };

  HF.STORIES.nori = {
    title: 'Nori’s First Hat Regatta',
    retry: 'A good brim stays afloat.',
    epilogue: 'Every hat came home by river.',
    intro: {
      bg: 'hatshop',
      left: 'nori',
      setting: 'bare',
      lines: [
        { who: 'narrator', text: 'Forty festival hats, paid for and ready to collect. Then the stream burst its banks. By breakfast the shop held forty bare pegs and one soup bowl.' },
        { who: 'nori', face: 'think', text: 'Before anybody says “refund”, would the owners kindly follow their boats downstream? First annual hat regatta!' },
      ],
    },
    chapters: [
      {
        opp: 'bao',
        rank: 0,
        stage: 'bridge',
        setting: 'regatta',
        pre: [
          { who: 'bao', face: 'worried', text: 'That straw brim is leaking. I’ve got some sticky dough left. Bet it’ll hold better than your soup bowl.' },
          { who: 'nori', face: 'smug', text: 'My bowl is the rescue boat! Bout on the bank. I win, you patch the brim. You win, you can christen the bowl.' },
        ],
        post: [
          { who: 'bao', face: 'proud', text: 'There. Patch pressed on tight. May I still call your boat the Gravy Queen?' },
        ],
      },
      {
        opp: 'sumi',
        rank: 2,
        stage: 'bridge',
        setting: 'regatta',
        pre: [
          { who: 'sumi', face: 'think', text: 'Gorgeous ribbons. But when a hat tips up, all its owner sees is the wet underside of a brim.' },
          { who: 'nori', face: 'focus', text: 'Big racing numbers underneath, then. Paint while I fish them out in the Gravy Queen?' },
          { who: 'sumi', face: 'wink', text: 'I charge a sitting fee. One good bout with the artist.' },
        ],
        post: [
          { who: 'sumi', face: 'happy', text: 'Forty’s dry. Listen to the banks now! Number six has its own song. They’ll reach the old sluice next.' },
        ],
      },
      {
        opp: 'gonta',
        rank: 3,
        stage: 'bridge',
        setting: 'sluice',
        pre: [
          { who: 'gonta', face: 'worried', text: 'COUNT THIRTY-NINE PAST SLUICE. WHERE NUMBER FORTY? GONTA PICKED LEAF HAT.' },
          { who: 'nori', face: 'shock', text: 'Wedged under the watergate! Give it one shake when I get my bowl underneath.' },
          { who: 'gonta', face: 'focus', text: 'GONTA GUARD SLUICE. ONLY CHAMPION PAST RAIL. WIN AND GONTA LIFT RAIL FOR YOU.' },
        ],
        post: [
          { who: 'gonta', face: 'happy', text: 'FORTY FLOAT AGAIN. LITTLE LEAF IN LAST PLACE. GONTA CHEER LOUDER.' },
        ],
      },
      {
        opp: 'momo',
        rank: 4,
        stage: 'bridge',
        setting: 'numbered',
        pre: [
          { who: 'momo', face: 'smug', text: 'One finish ribbon. I can stretch it between the bridge posts before they arrive. Call the finish, too, for a price.' },
          { who: 'nori', face: 'worried', text: 'I’m a little short of cash. Unless you take soup bowls?' },
          { who: 'momo', face: 'happy', text: 'Give me a bout while the boats round that last bend. I’ve been dying to try a spring hat all morning.' },
        ],
        post: [],
      },
    ],
    ending: {
      bg: 'bridge',
      left: 'nori',
      right: 'momo',
      setting: 'finish',
      lines: [
        { who: 'momo', face: 'happy', text: 'Ribbon’s up! Six takes it by a brim! And here comes forty... backwards!' },
        { who: 'gonta', face: 'happy', text: 'LAST PLACE ALL TO ITSELF. GONTA PROUD OF LEAF.' },
        { who: 'narrator', text: 'Each owner met a hat at the bank, tipped the river out and put it on. Nobody asked for a refund.' },
        { who: 'nori', face: 'smug', text: 'Next year the Gravy Queen gets a cabin. I know where to get another bowl.' },
      ],
    },
  };

  HF.STORIES.sumi = {
    title: 'Sumi and the Empty Wall',
    retry: 'There’s ink left in the pot.',
    epilogue: 'The wall grew wings.',
    intro: {
      bg: 'bridge',
      left: 'sumi',
      setting: 'wall',
      lines: [
        { who: 'narrator', text: 'The gallery offered Sumi its wall overlooking the bridge. Enough fresh plaster for a hundred portraits. She made one dot.' },
        { who: 'sumi', face: 'think', text: 'I spent my whole life in the margins of a decree. The day I hopped off the paper, somebody should have drawn THAT.' },
        { who: 'sumi', face: 'focus', text: 'A still head is easy. How do you draw where it’s going?' },
      ],
    },
    chapters: [
      {
        opp: 'momo',
        rank: 0,
        stage: 'bridge',
        setting: 'wall',
        pre: [
          { who: 'momo', face: 'happy', text: 'Draw me! I promise to sit still. For about half a blink.' },
          { who: 'sumi', face: 'wink', text: 'If I can beat you in a bout, will you give me a whole blink?' },
        ],
        post: [
          { who: 'narrator', text: 'Momo skidded past the wet brush. A curved black stroke splashed across Sumi’s cheek. It looked like a feather.' },
          { who: 'momo', face: 'shock', text: 'There’s my portrait! How are you going to hang up your cheek?' },
        ],
      },
      {
        opp: 'kenji',
        rank: 1,
        pre: [
          { who: 'kenji', face: 'think', text: 'That mark on your cheek! Swallows turn like that under our eaves.' },
          { who: 'sumi', face: 'focus', text: 'Let me try one. Beak, belly, round little tail. Hmm. Yours are much quicker than mine.' },
          { who: 'kenji', face: 'happy', text: 'Win a bout and I’ll give you my bounce up to the nest. You can get a proper look.' },
        ],
        post: [
          { who: 'sumi', face: 'happy', text: 'Forked tails! No wonder mine looked like a sparrow in a hurry. Poko’s rebound makes just the arc I need for a wing.' },
        ],
      },
      {
        opp: 'poko',
        rank: 2,
        pre: [
          { who: 'poko', face: 'think', text: 'My wall bounce? Nobody’s wanted to draw that before. Shall I turn right or left?' },
          { who: 'sumi', face: 'happy', text: 'Both, please. I need a pair of wings. Give me a bout from the left. If I win, pose from the right.' },
        ],
        post: [
          { who: 'poko', face: 'happy', text: 'One arc from each wall. Why does the bird look pinned to the page?' },
        ],
      },
      {
        opp: 'sensei',
        rank: 4,
        stage: 'bridge',
        setting: 'sketch',
        pre: [
          { who: 'sensei', face: 'calm', text: 'About to fill that gap between the strokes? Would you grant me one bout on your clean patch first?' },
          { who: 'sumi', face: 'think', text: 'One. But if I win, you have to tell me why my swallow won’t fly.' },
        ],
        post: [
          { who: 'narrator', text: 'Sensei glided through the gap between the two black arcs. Sumi lifted her brush. For the first time she could see air under both wings.' },
        ],
      },
    ],
    ending: {
      bg: 'bridge',
      left: 'sumi',
      setting: 'swallows',
      lines: [
        { who: 'narrator', text: 'By closing time the wall above the bridge was all swallows. Momo’s dash in every tail, Poko’s arcs for wings, clean plaster between.' },
        { who: 'sumi', face: 'wink', text: 'The one that flew off the edge? Look at its cheek. That one’s me. I still like the margins.' },
      ],
    },
  };

  HF.STORIES.poko = {
    title: 'Poko’s Silent Watch',
    retry: 'One more signal.',
    epilogue: 'One last wink from the valley.',
    intro: {
      bg: 'bridge',
      left: 'poko',
      setting: 'fog',
      lines: [
        { who: 'narrator', sfx: 'wallChime', text: 'At the fork below Courier Bridge, a cart turned left towards the millpond. From the fog came Poko’s bell. Then the same note came from the water.' },
        { who: 'poko', face: 'shock', text: 'That driver can hear me twice and see me neither time. Whoa! Back a wheel!' },
        { who: 'narrator', text: 'A wheel stopped at the water’s edge. Poko caught the wink of a lantern in the driver’s teeth.' },
        { who: 'poko', face: 'think', text: 'Keep that lit. I’ll find you a light to answer.' },
      ],
    },
    chapters: [
      {
        opp: 'bao',
        rank: 0,
        setting: 'fog',
        pre: [
          { who: 'bao', face: 'worried', text: 'Every lantern up there is promised to the night market. What am I supposed to tell the stallholders?' },
          { who: 'poko', face: 'focus', text: 'Their customers are about to drive into a pond. Put the market lanterns up as the prize for our opening bout. I’ll enter.' },
        ],
        post: [
          { who: 'bao', face: 'happy', text: 'Prize is yours. Down they come! I’ll keep one burning here. Look, the drivers are already lining up behind it.' },
          { who: 'poko', face: 'focus', text: 'A steady light means keep going. At the fork we need something different.' },
        ],
      },
      {
        opp: 'sumi',
        rank: 1,
        stage: 'market',
        setting: 'fog',
        pre: [
          { who: 'sumi', face: 'think', text: 'Two lanterns next to each other look like one fat moon in this soup. Here. Put my black ink board in front of one.' },
          { who: 'poko', face: 'happy', text: 'A shutter! I’ll hang it. Try to keep me busy in a bout. If I can read it while dodging you, the drivers have a chance.' },
        ],
        post: [
          { who: 'sumi', face: 'wink', text: 'Watch. Flash, flash. Then dark. I can work the shutter with my chin.' },
          { who: 'poko', face: 'focus', text: 'Two short flashes mean turn. Bao, tell every driver before they leave your steady light.' },
        ],
      },
      {
        opp: 'yuki',
        rank: 2,
        setting: 'fog',
        pre: [
          { who: 'yuki', face: 'focus', text: 'I can see Bao’s lamp from the pass. Who takes the second shutter to the gate?' },
          { who: 'poko', face: 'happy', text: 'Winner goes on. Loser keeps the pass light till the carts are through. My watch is longer than my bounce.' },
        ],
        post: [
          { who: 'yuki', face: 'happy', text: 'I saw Sumi’s two flashes and the first cart turned. Go. I’ll keep this stretch steady.' },
        ],
      },
      {
        opp: 'gonta',
        rank: 4,
        setting: 'fog',
        pre: [
          { who: 'gonta', face: 'worried', text: 'GONTA SEE GATE LAMP. DRIVER IN LOW CART SEE WALL.' },
          { who: 'poko', face: 'think', text: 'Help me rehearse the lift. If I can beat the gate guard up here, will you trust me with his gatepost?' },
          { who: 'gonta', face: 'focus', text: 'WIN POST. GONTA TEST FROM TURNIP CART. LOWEST TURNIPS IN VALLEY.' },
        ],
        post: [
          { who: 'narrator', setting: 'gateSignal', text: 'Poko raised the lamp above the wall and worked the shutter twice. Two short flashes lit the turnip cart.' },
          { who: 'gonta', face: 'happy', text: 'GONTA SEE BOTH! GONTA KEEP POST. GO WATCH FROM TOWER.' },
        ],
      },
    ],
    ending: {
      bg: 'belfry',
      left: 'poko',
      setting: 'fog',
      lines: [
        { who: 'narrator', text: 'From the belfry Poko followed the last cart. Past Bao’s steady lamp, round Sumi’s bend, down past Yuki. At the gate Gonta flashed twice.' },
        { who: 'narrator', bg: 'gate', setting: 'homeSignal', text: 'The driver swung round the gatepost onto the home road and tipped his little lamp twice in thanks.' },
        { who: 'poko', face: 'happy', text: 'Twenty years on watch. That’s the first time a cart’s wished me good night.' },
      ],
    },
  };

  HF.STORIES.emperor = {
    title: 'Megadome’s Day Off',
    retry: 'Royal holidays may be extended.',
    epilogue: 'Tea for one ordinary head.',
    intro: {
      bg: 'throne',
      left: 'emperor',
      lines: [
        { who: 'emperor', face: 'worried', text: 'I ordered a day off. It arrived with six speeches and a parade.' },
        { who: 'narrator', text: 'Megadome gave the speeches to the throne and slipped out for an ordinary cup of tea. His tiny crown went with him.' },
      ],
    },
    chapters: [
      {
        opp: 'gonta',
        rank: 0,
        pre: [
          { who: 'gonta', face: 'focus', text: 'GATE RULE. ANNOUNCE EMPEROR. ALL NINETEEN TITLES.' },
          { who: 'emperor', face: 'think', text: 'Must it be aloud? A quiet bout. If I win, announce me to yourself.' },
          { who: 'gonta', face: 'think', text: 'GONTA ACCEPT. ALREADY THINKING THIRD TITLE.' },
        ],
        post: [
          { who: 'narrator', text: 'Gonta silently mouthed the last title, swallowed it with an impressive gulp and opened the gate. Nobody came running.' },
        ],
      },
      {
        opp: 'nori',
        rank: 1,
        pre: [
          { who: 'nori', face: 'smug', text: 'It’s the royal bounce that gives you away. My customers dodge the bill. You wait for the bill to bow.' },
          { who: 'emperor', face: 'proud', text: 'Fit me for a common bounce. I shall pay my milliner as soon as... ah. Yes. Like that?' },
          { who: 'nori', face: 'wink', text: 'Exactly. Try it in a bout. If you can beat me, I’ll let you walk out owing nothing.' },
        ],
        post: [
          { who: 'narrator', text: 'A customer squeezed past the crown without a bow. “Excuse me, you’re blocking the mirror.” Megadome beamed.' },
        ],
      },
      {
        opp: 'momo',
        rank: 3,
        pre: [
          { who: 'momo', face: 'smug', text: 'Anyone for a bridge bout? I usually give the Emperor the first bounce. Would the gentleman like one too?' },
          { who: 'emperor', face: 'blush', text: 'What a bore he sounds. Your fastest dash, please. I can wait my turn.' },
        ],
        post: [
          { who: 'momo', face: 'happy', text: 'Fair and square. You’re out of puff, but you’re grinning. Tea stall’s on the left.' },
        ],
      },
      {
        opp: 'bao',
        rank: 4,
        pre: [
          { who: 'bao', face: 'happy', text: 'One cushion, one cup, same price for everyone. Fancy a second? Beat the stallholder and the refill’s on me.' },
          { who: 'emperor', face: 'happy', text: 'Finally. A rule somebody else wrote. Put my coin by the first cup.' },
        ],
        post: [],
      },
    ],
    ending: {
      bg: 'market',
      left: 'emperor',
      right: 'bao',
      lines: [
        { who: 'bao', face: 'wink', text: 'Earned your refill, Your Majesty. Careful, the steam’s fogging up your crown.' },
        { who: 'emperor', face: 'think', text: 'The whole time? The guard, the hatter... even the courier?' },
        { who: 'momo', face: 'happy', text: 'Best bout you ever gave me. Same time next week, ordinary customer?' },
        { who: 'narrator', text: 'Bao poured the second cup. For once, nobody made a speech.' },
      ],
    },
  };

  HF.STORIES.granny = {
    title: 'Granny and the Blanket Bout',
    retry: 'I’ve come back from worse tangles.',
    epilogue: 'Kenji kept the crooked stitch.',
    intro: {
      bg: 'workroom', left: 'granny', right: 'kenji',
      lines: [
        { who: 'kenji', face: 'worried', text: 'Gran? I washed the dojo blanket. The blue corner went one way and the pink corner went the other.' },
        { who: 'granny', face: 'think', text: 'Oh, that seam. I sewed it the night before my first Blanket Bout. My teeth were chattering. See how the stitches wobble?' },
        { who: 'kenji', face: 'shock', text: 'YOU fought for the winter trophy? I thought you just made it!' },
        { who: 'granny', face: 'smug', text: 'Won it, too. Fetch the old blue square. I’ll round up the other corners. We’ve got time for a rematch before it snows.' },
      ],
    },
    chapters: [
      {
        opp: 'nori', rank: 0,
        pre: [
          { who: 'nori', face: 'proud', text: 'This pink square landed on my hat rack. Excellent drape. I’ve already had two offers.' },
          { who: 'granny', face: 'focus', text: 'Feel those four little knots? Your mum tied one for every time she put me on the floor.' },
          { who: 'nori', face: 'smug', text: 'Mum never told me that. What do you say I try for five?' },
          { who: 'granny', face: 'wink', text: 'Mind the wool, dear. It comes back off the wall.' },
        ],
        post: [
          { who: 'nori', face: 'stun', text: 'But I jumped over the yarn! What caught me from behind?' },
          { who: 'granny', face: 'happy', text: 'Same ball on the way back, dear. Now, which way did the green square go?' },
          { who: 'nori', face: 'think', text: 'Last I saw, it was stuck to a very dignified eyebrow.' },
        ],
      },
      {
        opp: 'sensei', rank: 1.5,
        pre: [
          { who: 'sensei', face: 'proud', text: 'I caught your corner. I believe I also hold the valley record for keeping it in the air.' },
          { who: 'granny', face: 'wink', text: 'Still showing off for me, Fuzz? First one to touch the floor puts the kettle on.' },
          { who: 'sensei', face: 'blush', text: 'In that case I’m rather hoping to lose.' },
        ],
        post: [
          { who: 'sensei', face: 'happy', text: 'Jasmine, then. And look up the pass. Something blue is flapping on Yuki’s course.' },
        ],
      },
      {
        opp: 'yuki', rank: 3,
        pre: [
          { who: 'yuki', face: 'focus', text: 'Kenji left the blue square here to dry. I put it at the end of the beginners’ run. They like landing on it.' },
          { who: 'granny', face: 'think', text: 'I used to land on that bit. It used to be twice as thick, too.' },
          { who: 'yuki', face: 'smug', text: 'Come show the class how a champion lands. I’ll give you a good hard bout first.' },
        ],
        post: [
          { who: 'granny', face: 'stun', text: 'Flat on her face, apparently. Hear that? The little ones stopped being afraid to fall.' },
          { who: 'yuki', face: 'happy', text: 'They want another go. When you’ve mended it, could they use the whole blanket?' },
        ],
      },
      {
        opp: 'kenji', rank: 4, stage: 'workroom',
        pre: [
          { who: 'kenji', face: 'happy', text: 'Got the blue square home! I left a space in the trophy case for the whole thing.' },
          { who: 'granny', face: 'focus', text: 'I’d rather it had another winter of dents in it. Blanket Bout rules. Winner chooses where it goes.' },
          { who: 'kenji', face: 'smug', text: 'You know I’ve been practising that second jump?' },
          { who: 'granny', face: 'proud', text: 'Who do you think taught you the first one?' },
        ],
        post: [],
      },
    ],
    ending: {
      bg: 'workroom', left: 'granny', right: 'kenji',
      lines: [
        { who: 'narrator', text: 'Granny joined the old squares with a red seam. Kenji shut the empty trophy case and tucked the last loop through with his teeth.' },
        { who: 'kenji', face: 'worried', text: 'Mine’s crooked. Shall I pull it out?' },
        { who: 'granny', face: 'happy', text: 'Leave it. In forty winters you can point to it and say you fought me.' },
        { who: 'narrator', bg: 'snow', right: 'yuki', text: 'By morning the blanket lay below the beginners’ jump. The first little head landed on the blue corner. The second missed the blanket and bounced off Granny.' },
        { who: 'granny', face: 'wink', text: 'Good landing, love. The blanket’s softer. Try that next.' },
      ],
    },
  };
})();
