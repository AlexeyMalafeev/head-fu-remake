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
        { who: 'momo', face: 'proud', text: 'Six deliveries in eight minutes! New record!' },
        { who: 'narrator', text: 'A letter lay wedged between two stones under Courier Bridge. Mud covered the address.' },
        { who: 'momo', face: 'think', text: 'Oh, come on. You weren’t in my bag. You don’t count.' },
        { who: 'momo', face: 'focus', text: '…Somebody’s waiting for you, aren’t they? All right. Clock’s still running.' },
      ],
    },
    chapters: [
      {
        opp: 'sumi',
        rank: 0,
        pre: [
          { who: 'momo', face: 'worried', text: 'Sumi, can you read mud? If I wash this letter, the address will come off with it.' },
          { who: 'sumi', face: 'calm', text: 'Let it dry. I’ll brush the mud off.' },
          { who: 'momo', face: 'sparkle', text: 'Dry yet?' },
          { who: 'sumi', face: 'think', text: 'Momo, it’s still dripping off your nose.' },
          { who: 'momo', face: 'happy', text: 'Right. Quick bout while we wait? Before I poke a hole in it.' },
        ],
        post: [
          { who: 'sumi', face: 'think', text: 'No address left. That leaf stamp means someone forwarded it. And the postmark’s thirty springs old.' },
          { who: 'momo', face: 'shock', text: 'Thirty?! I’ll ask the sender who it’s for. Those are bun teeth on the seal. Bao might know whose!' },
        ],
      },
      {
        opp: 'bao',
        rank: 1,
        pre: [
          { who: 'momo', face: 'think', text: 'Three tiny tooth marks. Recognize the bun, Bao?' },
          { who: 'bao', face: 'happy', text: 'We all nibbled those seals for the rice paste. Could’ve been me.' },
          { who: 'momo', face: 'focus', text: 'Even this square dent between the bites?' },
          { who: 'bao', face: 'smug', text: 'I’ve seen that dent. Beat me and we’ll check my tin of old seals on the prize shelf.' },
          { who: 'momo', face: 'shock', text: 'You give out old seals as prizes?' },
          { who: 'bao', face: 'proud', text: 'It’s a very good tin.' },
        ],
        post: [
          { who: 'bao', face: 'focus', text: 'Same dent! The old postmaster chipped his personal stamp on my stove. Right there.' },
          { who: 'momo', face: 'sparkle', text: 'So he sealed my letter! Where can I find him?' },
          { who: 'bao', face: 'happy', text: 'Ask Nori. When the postmaster retired, Nori sent his mail on to his new address.' },
        ],
      },
      {
        opp: 'nori',
        rank: 2,
        pre: [
          { who: 'momo', face: 'focus', text: 'Nori! I’m looking for the old postmaster. Is this little leaf yours?' },
          { who: 'nori', face: 'shock', text: 'My stamp! His address is in the bottom hat. Thirty spring-loaded hats on top. Stand back.' },
          { who: 'momo', face: 'smug', text: 'I can dodge a spring hat. Try one on me. If I beat you, let me lift the stack.' },
          { who: 'nori', face: 'worried', text: 'One bout. Let me move the good mirror. I’ve only just had the ceiling fixed.' },
        ],
        post: [
          { who: 'nori', face: 'think', text: 'One hat on the ceiling. That’s quite good, actually.' },
          { who: 'momo', face: 'sparkle', text: 'And the address is stuck to the brim! Box seven, Palace Gate.' },
        ],
      },
      {
        opp: 'gonta',
        rank: 3,
        pre: [
          { who: 'momo', face: 'focus', text: 'Gonta! Where do you send the mail for box seven now?' },
          { who: 'gonta', face: 'worried', text: 'ADDRESS INSIDE LID. LID STUCK. LAST SHAKE PUT SEED CATALOGUES IN PUDDLE.' },
          { who: 'momo', face: 'smug', text: 'I’ll catch them. Test me first. If I’m quick enough to beat you, shake it.' },
        ],
        post: [
          { who: 'narrator', text: 'Gonta shook the lid. Momo came up with a mouthful of seed catalogues. All dry.' },
          { who: 'gonta', face: 'proud', text: 'BAMBOO GROVE. HOUSE WITH EYEBROW ON DOORBELL. THAT LAST PART UNDERLINED.' },
        ],
      },
      {
        opp: 'sensei',
        rank: 4,
        pre: [
          { who: 'momo', face: 'shock', text: 'Sensei Fuzz? YOU were the postmaster?' },
          { who: 'sensei', face: 'calm', text: 'And that’s the last letter I ever posted. There should be a cherry petal under the flap.' },
          { who: 'momo', face: 'sparkle', text: 'I can feel it! Quick, who did you send it to?' },
          { who: 'sensei', face: 'blush', text: 'Myself. I retired that day. By the time they emptied the postbox, I’d moved.' },
          { who: 'momo', face: 'happy', text: 'So I found the sender AND the recipient. Do I get two stamps?' },
          { who: 'sensei', face: 'smug', text: 'You can earn one. Do couriers still fight the postmaster for the right to stamp a letter delivered?' },
          { who: 'momo', face: 'focus', text: 'I thought that went out with rice paste. Put up your eyebrows!' },
        ],
        post: [
          { who: 'sensei', face: 'happy', text: 'You’ve earned the stamp. Go on.' },
          { who: 'momo', face: 'proud', text: 'Delivered! Seven deliveries in thirty years and eight minutes.' },
          { who: 'sensei', face: 'wink', text: 'A record, surely. Shall we open it where you found it?' },
        ],
      },
    ],
    ending: {
      bg: 'bridge',
      left: 'momo',
      right: 'sensei',
      setting: 'cherries',
      lines: [
        { who: 'narrator', text: 'Under the cherry tree by the bridge, Sensei broke the seal. A pressed petal fell onto his beard.' },
        { who: 'sensei', face: 'calm', text: '“Dear me. You rush past this tree every spring. When you retire, stay till the blossoms fall. Just once.”' },
        { who: 'sensei', face: 'happy', text: 'Are you due anywhere, Momo?' },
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
        { who: 'narrator', text: 'All thirty sparrows veered left. Sensei flew straight into a bush. A leaf stuck in his beard.' },
        { who: 'sensei', face: 'think', text: 'Ah. We’ve moved on to turns.' },
      ],
    },
    chapters: [
      {
        opp: 'kenji',
        rank: 0,
        pre: [
          { who: 'sensei', face: 'think', text: 'Kenji, I’m trying to fly with the sparrows. Kindly watch my eyebrows and tell me what goes wrong.' },
          { who: 'kenji', face: 'shock', text: 'Ow! Your left eyebrow went up first. I know because the right one’s still in my eye.' },
          { who: 'sensei', face: 'calm', text: 'Then teach me to lift them together. We’ll trade places. I’ll even take your exam.' },
          { who: 'kenji', face: 'smug', text: 'To pass, you have to beat the teacher. Hang on. That’s me!' },
        ],
        post: [
          { who: 'kenji', face: 'happy', text: 'You pass. But I still hear flap-flap. We want one big FLAP. Go see Poko. He’ll give you a beat.' },
        ],
      },
      {
        opp: 'poko',
        rank: 2,
        pre: [
          { who: 'poko', face: 'focus', sfx: 'wallChime', text: 'DONG! Both brows up on the bell. Can you keep that beat while we spar?' },
          { who: 'sensei', face: 'think', text: 'On the first ring or the second?' },
          { who: 'poko', face: 'worried', text: 'I only rang once.' },
          { who: 'sensei', face: 'smug', text: 'Ah. At my age things echo even when nobody rings.' },
        ],
        post: [
          { who: 'sensei', face: 'happy', text: 'Both together and up I go. Now, if the right one goes up a whisker early…' },
          { who: 'poko', face: 'sparkle', text: 'You tilt left! Try following Momo. She’s never gone straight across that bridge in her life.' },
        ],
      },
      {
        opp: 'momo',
        rank: 3,
        pre: [
          { who: 'momo', face: 'happy', text: 'Sensei! You’ve got a leaf in your beard.' },
          { who: 'sensei', face: 'proud', text: 'That, young lady, is my weather vane.' },
          { who: 'momo', face: 'think', text: 'It just pointed at me.' },
          { who: 'sensei', face: 'focus', text: 'An excellent choice. One bout to warm up, then let me try to follow your sharpest left turn.' },
        ],
        post: [
          { who: 'momo', face: 'shock', text: 'You made the turn! Your weather vane’s on my nose. Try that in the crosswind at Frosty Pass!' },
        ],
      },
      {
        opp: 'yuki',
        rank: 4,
        pre: [
          { who: 'yuki', face: 'focus', text: 'See that red shrine gate? The wind blows the snow sideways. You’ll have to lean into it.' },
          { who: 'yuki', face: 'smug', text: 'Show me how you steer in a bout first. Then follow my snowflake through.' },
          { who: 'sensei', face: 'happy', text: 'A private lesson! I brought my best eyebrows.' },
        ],
        post: [
          { who: 'yuki', face: 'happy', text: 'You turned into the gust and landed right on the crossbar. The gate’s still standing. You’re ready.' },
        ],
      },
    ],
    ending: {
      bg: 'bamboo',
      left: 'sensei',
      lines: [
        { who: 'narrator', text: 'At dawn the smallest sparrow dipped a wing. Sensei dipped a brow and followed her round the bamboo.' },
        { who: 'narrator', text: 'She landed on a twig. Sensei hovered beside her, sizing it up.' },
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
        { who: 'narrator', text: 'A tiny pawprint sat inside a big one. Beside the next big print, Yuki found a fox cub, shivering.' },
        { who: 'yuki', face: 'think', text: 'You were trying to put your paws right where Mum put hers, weren’t you?' },
        { who: 'yuki', face: 'calm', text: 'Shh. Hear her calling? Come on, into my spare blue scarf. We’ll find her.' },
      ],
    },
    chapters: [
      {
        opp: 'momo',
        rank: 0,
        pre: [
          { who: 'momo', face: 'worried', text: 'Stop! A fox just crossed my bridge looking for her cub. Is that a tail sticking out of your scarf?' },
          { who: 'yuki', face: 'think', text: 'Remember the cub who chased you yesterday? I’m taking him back to his mother.' },
          { who: 'momo', face: 'worried', text: 'He was right behind me. I looked back and… Oh, let me take him. I can still catch her!' },
          { who: 'yuki', face: 'calm', text: 'He’s only just stopped shaking, Momo. I’m going slowly.' },
          { who: 'momo', face: 'focus', text: 'I lost him once. Let him rest here while we have a bout. Winner takes him across.' },
        ],
        post: [
          { who: 'momo', face: 'happy', text: 'I give. All right, little one. Who’s taking you across? Oh. Straight back into her scarf.' },
          { who: 'momo', face: 'focus', text: 'His prints stop here. Hers go under that awning. See it? Nori’s hat shop.' },
        ],
      },
      {
        opp: 'nori',
        rank: 1,
        pre: [
          { who: 'nori', face: 'worried', text: 'Your fox is behind my hat rack. Watch out for the spring hats on the floor. Jump when I jump.' },
          { who: 'yuki', face: 'focus', text: 'One slip and the cub goes flying. You mind him. I’ll set the hats off one at a time.' },
          { who: 'nori', face: 'smug', text: 'Only if you can dodge the hatter first. Come on, this aisle’s clear.' },
        ],
        post: [
          { who: 'narrator', text: 'The cub watched from a nest of blue wool on Nori’s brim. Yuki set off the hats one by one. Pop. Pop.' },
          { who: 'nori', face: 'shock', text: 'There she goes, into the bamboo! Hey, that red tassel behind her ear was on my best hat!' },
        ],
      },
      {
        opp: 'sensei',
        rank: 3,
        pre: [
          { who: 'yuki', face: 'worried', text: 'Back in the scarf, little one. I’ve lost her tracks under all these leaves.' },
          { who: 'yuki', face: 'think', text: 'Sensei, could you hold your beard still? I’m trying to hear a fox.' },
          { who: 'sensei', face: 'happy', text: 'My beard is excellent for beginners. Spar with me. Every time the rustling stops, listen.' },
        ],
        post: [
          { who: 'yuki', face: 'focus', text: 'There! Two barks. Up where the ice blocks the pass. I hear you now.' },
        ],
      },
      {
        opp: 'gonta',
        rank: 4,
        stage: 'snow',
        setting: 'iceBlock',
        pre: [
          { who: 'gonta', face: 'worried', text: 'MOTHER FOX BEHIND ICE. GONTA CAN BREAK ICE. LITTLE FOX SCARED OF BOOM.' },
          { who: 'yuki', face: 'calm', text: 'He’s in that hollow log. I wrapped the scarf round his ears. Listen.' },
          { who: 'gonta', face: 'think', text: 'LITTLE FOX SNORE.' },
          { who: 'yuki', face: 'focus', text: 'You break the ice. I’ll freeze the loose pieces together before they fall.' },
          { who: 'gonta', face: 'focus', text: 'MUST BE QUICK. SPAR WITH GONTA FIRST. AWAY FROM ICE.' },
        ],
        post: [
          { who: 'gonta', face: 'proud', text: 'QUICK ENOUGH. GONTA TAKE MIDDLE. YOU WATCH SIDES.' },
          { who: 'narrator', text: 'Gonta split the ice. Yuki froze the falling slabs into an arch overhead. The snoring never stopped.' },
        ],
      },
    ],
    ending: {
      bg: 'snow',
      left: 'yuki',
      setting: 'arch',
      lines: [
        { who: 'narrator', text: 'The mother fox came through the arch, shaking a red tassel out of her eyes.' },
        { who: 'narrator', text: 'The blue bundle stirred. A small nose touched a big one. Both tails began to wag.' },
        { who: 'yuki', face: 'blush', text: 'Go on. The tassel suits you. I’ll settle up with Nori.' },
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
        { who: 'bao', face: 'shock', text: 'I signed up under ACROBATS. Who moved my name next to the soy sauce?!' },
        { who: 'narrator', text: 'The ringmaster drew an empty star above the acrobats. One solo left, for the winner of the sunset bout.' },
        { who: 'bao', face: 'focus', text: 'Just once I’d like to hear a crowd yell “BAO!” and know they’ve already eaten.' },
      ],
    },
    chapters: [
      {
        opp: 'nori',
        rank: 0,
        pre: [
          { who: 'bao', face: 'focus', text: 'Nori, I need a hoop for my circus audition. Big enough for a flying bun.' },
          { who: 'nori', face: 'smug', text: 'Try this straw hat. The top fell out.' },
          { who: 'bao', face: 'sparkle', text: 'That hole’s perfect! How much for just the hole?' },
          { who: 'nori', face: 'wink', text: 'Tell you what. Beat me and take your pick of the damaged hats.' },
        ],
        post: [
          { who: 'nori', face: 'smug', text: 'The brim’s yours. Holes are free until I work out where to stick the price tag.' },
        ],
      },
      {
        opp: 'sumi',
        rank: 1,
        stage: 'market',
        pre: [
          { who: 'sumi', face: 'think', text: 'Bao? From the back row it looks like you’re jumping through a noodle. Let me paint that hoop gold.' },
          { who: 'bao', face: 'worried', text: 'But the gold paint says “For portraits of champions only.”' },
          { who: 'sumi', face: 'wink', text: 'Well, beat me and you’re a champion. I’ll paint your portrait right here on the rim.' },
          { who: 'bao', face: 'think', text: 'What about the rest of the hoop?' },
          { who: 'sumi', face: 'smug', text: 'That’s the frame.' },
        ],
        post: [
          { who: 'sumi', face: 'proud', text: 'One tiny gold bun. One enormous gold frame. How’s the view back there?' },
          { who: 'bao', face: 'happy', text: 'I can see my face! Now I’ve got to stop landing on it.' },
        ],
      },
      {
        opp: 'sensei',
        rank: 2,
        pre: [
          { who: 'sensei', face: 'calm', text: 'A soft landing, you say? Aim for my eyebrows.' },
          { who: 'narrator', text: 'Bao missed by the length of a bun. A magnificent white beard caught him.' },
          { who: 'bao', face: 'sparkle', text: 'Are you free tonight?' },
          { who: 'sensei', face: 'smug', text: 'My beard has plans. Let’s practise. Beat me and you can borrow the landing cushion for your act.' },
        ],
        post: [
          { who: 'sensei', face: 'think', text: 'Whenever you’re ready, try landing on the cushion so quietly that I… Oh. How long have you been there?' },
        ],
      },
      {
        opp: 'poko',
        rank: 3,
        pre: [
          { who: 'bao', face: 'worried', text: 'Poko, I can land softly now. But when I curl up for the flip, I can’t see the hoop. When do I open up?' },
          { who: 'poko', face: 'focus', sfx: 'wallChime', text: 'DONG! Hear it coming back?' },
          { who: 'bao', face: 'think', text: 'Oh! So I jump when you ring it and open up on the echo?' },
          { who: 'poko', face: 'happy', text: 'Let’s try it after a bout. I want you to hear that echo even with your heart pounding.' },
        ],
        post: [
          { who: 'bao', face: 'happy', text: 'Right through the middle! Poko, will you ring for me tonight?' },
          { who: 'poko', face: 'wink', text: 'Look for the bell in the back row. I’ll be under it.' },
        ],
      },
      {
        opp: 'kenji',
        rank: 4,
        stage: 'market',
        setting: 'circus',
        pre: [
          { who: 'kenji', face: 'happy', text: 'Sun’s going down. Whoever wins our bout gets to show the ringmaster their act. Ready, Bao?' },
          { who: 'bao', face: 'focus', text: 'Hoop’s up. Cushion’s in the steamer. Heart’s going like mad. I’m ready! NOBODY LIGHT THE STOVE!' },
        ],
        post: [],
      },
    ],
    ending: {
      bg: 'market',
      left: 'bao',
      setting: 'circus',
      lines: [
        { who: 'kenji', face: 'happy', text: 'Make way for tonight’s star! The one, the only… BAO!' },
        { who: 'narrator', sfx: 'wallChime', text: 'Over the thump of his own heart, Bao heard Poko’s bell in the back row. DONG! He leapt.' },
        { who: 'narrator', text: 'On the echo he opened up, sailed through the gold hoop and landed in the steamer. The lid didn’t rattle.' },
        { who: 'narrator', text: 'The ringmaster crossed Bao off the menu and wrote his name in the star above the acrobats.' },
        { who: 'narrator', text: '“BAO! BAO!” shouted the back row. “ENCORE!”' },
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
        { who: 'narrator', text: 'The stream flooded Nori’s shop overnight. Out went forty festival hats, all paid for.' },
        { who: 'narrator', text: 'By opening time Nori had forty bare pegs, a soup bowl and a queue of customers.' },
        { who: 'nori', face: 'happy', text: 'Good news! I can see all your hats from here. If you hurry, you can too.' },
        { who: 'nori', face: 'smug', text: 'Now, before anyone says “refund”… The hats are racing! Welcome to the first annual hat regatta!' },
      ],
    },
    chapters: [
      {
        opp: 'bao',
        rank: 0,
        stage: 'bridge',
        setting: 'regatta',
        pre: [
          { who: 'bao', face: 'worried', text: 'Nori! One of your festival hats is sinking! The straw one! What’s that bowl for?' },
          { who: 'nori', face: 'proud', text: 'That’s my rescue boat.' },
          { who: 'bao', face: 'happy', text: 'Let me name the boat and I’ll patch the hat with sticky dough. How about the Gravy Queen?' },
          { who: 'nori', face: 'focus', text: 'A bout on the bank, then! You win, you name her. I win, you patch it for free.' },
        ],
        post: [
          { who: 'bao', face: 'happy', text: 'There. Good as new. So, Captain, what are you calling her?' },
          { who: 'nori', face: 'blush', text: '…The Gravy Queen.' },
        ],
      },
      {
        opp: 'sumi',
        rank: 2,
        stage: 'bridge',
        setting: 'regatta',
        pre: [
          { who: 'sumi', face: 'think', text: 'See those three cheering for the same hat? They all think it’s theirs. You can’t see the ribbons.' },
          { who: 'nori', face: 'focus', text: 'Every order has a number! I’ll fish the hats out in the Gravy Queen. Paint the numbers on the brims?' },
          { who: 'sumi', face: 'wink', text: 'Big enough to read from either bank. My fee for forty hats is one good bout.' },
        ],
        post: [
          { who: 'sumi', face: 'happy', text: 'Last number’s dry. Listen! They’ve made up a song for number six.' },
          { who: 'nori', face: 'think', text: 'And there’s the old sluice. I’ll count them as they go through.' },
        ],
      },
      {
        opp: 'gonta',
        rank: 3,
        stage: 'bridge',
        setting: 'sluice',
        pre: [
          { who: 'gonta', face: 'worried', text: 'THIRTY-NINE PAST SLUICE. WHERE NUMBER FORTY? GONTA CHEERING FOR HAT WITH LITTLE LEAF.' },
          { who: 'nori', face: 'shock', text: 'There! The leaf’s caught under the gate. Give it a shake once I’m underneath with the bowl.' },
          { who: 'gonta', face: 'focus', text: 'STRONG CURRENT. ONLY CHAMPION PAST RAIL. BEAT GONTA AND GONTA LET YOU THROUGH.' },
          { who: 'nori', face: 'focus', text: 'Hang on, little leaf. I promised forty hats.' },
        ],
        post: [
          { who: 'narrator', text: 'Gonta rattled the gate. The leaf hat dropped into Nori’s bowl. He tipped it back into the race.' },
          { who: 'gonta', face: 'happy', text: 'FORTY FLOAT AGAIN! LITTLE LEAF IN LAST PLACE. GONTA CHEER LOUDER.' },
        ],
      },
      {
        opp: 'momo',
        rank: 4,
        stage: 'bridge',
        setting: 'numbered',
        pre: [
          { who: 'momo', face: 'smug', text: 'Last bend coming up! I can get a ribbon across the river and call the finish. What’ll you pay me?' },
          { who: 'nori', face: 'worried', text: 'You wouldn’t take a slightly used soup bowl?' },
          { who: 'momo', face: 'happy', text: 'One bout. I’ve been watching hats bounce all morning. Let me try one of your spring hats!' },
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
        { who: 'momo', face: 'happy', text: 'Ribbon’s up! Six wins by a brim!' },
        { who: 'nori', face: 'worried', text: 'Leave the ribbon up, Momo. We’re still one short.' },
        { who: 'momo', face: 'sparkle', text: 'And here comes forty… BACKWARDS!' },
        { who: 'gonta', face: 'happy', text: 'LAST PLACE ALL TO ITSELF. GONTA PROUD OF LEAF.' },
        { who: 'narrator', text: 'Each customer tipped the river out of a hat and put it on. Nobody asked for a refund.' },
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
        { who: 'narrator', text: 'The gallery gave Sumi a whole wall overlooking the bridge. Room for a hundred portraits. She made one dot.' },
        { who: 'sumi', face: 'happy', text: 'I was a doodle in the margin of the decree banning hats. Then I jumped off the page.' },
        { who: 'sumi', face: 'think', text: 'See that dot? That’s me just before I jumped. Now how do I draw the jump?' },
      ],
    },
    chapters: [
      {
        opp: 'momo',
        rank: 0,
        stage: 'bridge',
        setting: 'wall',
        pre: [
          { who: 'momo', face: 'happy', text: 'Draw me on your wall! I can sit still for half a blink.' },
          { who: 'sumi', face: 'think', text: 'I’m trying to paint a jump. How fast can you get from here to…' },
          { who: 'momo', face: 'smug', text: 'That post and back? Done.' },
          { who: 'sumi', face: 'sparkle', text: 'Oh, do that again! Let’s have a bout. I want to see how you turn.' },
        ],
        post: [
          { who: 'narrator', text: 'Momo skidded past the wet brush. A streak of ink curled across Sumi’s cheek like a feather.' },
          { who: 'momo', face: 'shock', text: 'That’s my turn! You got it! How are you going to hang up your cheek?' },
        ],
      },
      {
        opp: 'kenji',
        rank: 1,
        pre: [
          { who: 'kenji', face: 'think', text: 'That swoop on your cheek! Look up. The swallows under our roof turn just like that.' },
          { who: 'sumi', face: 'focus', text: 'Let me try one. Beak, belly, round little tail… Kenji, do yours ever slow down?' },
          { who: 'kenji', face: 'happy', text: 'Only at the nest. Beat me and I’ll bounce you up there for a closer look.' },
        ],
        post: [
          { who: 'sumi', face: 'sparkle', text: 'Oh, the tail splits in two! No wonder mine looked like a sparrow in a hurry.' },
          { who: 'sumi', face: 'think', text: 'Now the wing. I’ve seen that curve before… Poko, when he bounces off the bell tower wall!' },
        ],
      },
      {
        opp: 'poko',
        rank: 2,
        pre: [
          { who: 'poko', face: 'think', text: 'You want to draw my wall bounce? Which wall?' },
          { who: 'sumi', face: 'happy', text: 'Both. I’m short two wings.' },
          { who: 'poko', face: 'worried', text: 'Could we warm up with a bout? When I’m nervous I hit the wall nose first.' },
          { who: 'sumi', face: 'wink', text: 'Deal. Then one bounce off each wall while I sketch.' },
        ],
        post: [
          { who: 'poko', face: 'think', text: 'That’s me off the left wall. That’s me off the right. So why does your swallow look pinned to the page?' },
        ],
      },
      {
        opp: 'sensei',
        rank: 4,
        stage: 'bridge',
        setting: 'sketch',
        pre: [
          { who: 'sumi', face: 'worried', text: 'I put her on the wall and she still won’t fly. Maybe if I fill in this gap between the wings…' },
          { who: 'sensei', face: 'calm', text: 'May I borrow that bit of wall for one bout first?' },
          { who: 'sumi', face: 'focus', text: 'One. But if I win, you have to tell me why my swallow won’t fly.' },
        ],
        post: [
          { who: 'narrator', text: 'Sensei glided between the two black strokes. Sumi stopped with her brush just shy of the wall.' },
          { who: 'sumi', face: 'sparkle', text: 'Oh. I nearly painted over the sky.' },
        ],
      },
    ],
    ending: {
      bg: 'bridge',
      left: 'sumi',
      setting: 'swallows',
      lines: [
        { who: 'narrator', text: 'By closing time a flock of swallows swept across the wall. Momo’s dash in every tail, Poko’s curves for wings.' },
        { who: 'sumi', face: 'wink', text: 'See that pink cheek just over the edge? That’s me. I still like the margins.' },
        { who: 'sumi', face: 'happy', text: 'This time I caught the jump.' },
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
        { who: 'narrator', sfx: 'wallChime', text: 'At the fork below Courier Bridge, Poko rang his bell to guide a cart through the fog.' },
        { who: 'narrator', text: 'The same note rang out across the millpond. The cart turned left, straight towards the water.' },
        { who: 'poko', face: 'shock', text: 'Whoa! You’re following my echo!' },
        { who: 'narrator', text: 'A wheel stopped at the water’s edge. A little lantern trembled in the driver’s teeth.' },
        { who: 'poko', face: 'focus', text: 'I can see your light. Let’s get you back to the market. I’ll find you a light to answer.' },
      ],
    },
    chapters: [
      {
        opp: 'bao',
        rank: 0,
        setting: 'fog',
        pre: [
          { who: 'poko', face: 'worried', text: 'Bao, lend me your lanterns. A driver followed my bell’s echo straight towards the pond.' },
          { who: 'bao', face: 'worried', text: 'I promised them to the night market. The stallholders will steam me if I give them away!' },
          { who: 'poko', face: 'focus', text: 'Then make them the prize for tonight’s opening bout. You and me, Bao.' },
        ],
        post: [
          { who: 'bao', face: 'happy', text: 'You win the lanterns! I’ll keep one lit here. Look, the carts are lining up behind it already.' },
          { who: 'poko', face: 'think', text: 'Good. A steady light means keep going. But how do I tell them where to turn?' },
        ],
      },
      {
        opp: 'sumi',
        rank: 1,
        stage: 'market',
        setting: 'fog',
        pre: [
          { who: 'sumi', face: 'think', text: 'Two lanterns for a turn? Put them side by side in this fog and you get one fat moon.' },
          { who: 'poko', face: 'happy', text: 'If I could make the light blink, I could give a signal. Like ringing twice.' },
          { who: 'sumi', face: 'wink', text: 'Try my black ink board. See? It covers the whole lantern.' },
          { who: 'poko', face: 'focus', text: 'A shutter! Let’s spar. If I can count the flashes while my head’s spinning, a driver can do it in fog.' },
        ],
        post: [
          { who: 'sumi', face: 'wink', text: 'See both? I just flip the board with my chin. Once, twice, then dark.' },
          { who: 'poko', face: 'focus', text: 'Sumi, take the fork. Bao, tell the drivers. Two short flashes mean turn towards the light.' },
        ],
      },
      {
        opp: 'yuki',
        rank: 2,
        setting: 'fog',
        pre: [
          { who: 'yuki', face: 'focus', text: 'I can see Bao’s light from here. Shall I take the spare shutter to the gate?' },
          { who: 'poko', face: 'think', text: 'There’s one more turn at the gate. One of us has to stay here and keep the pass lit.' },
          { who: 'yuki', face: 'smug', text: 'One bout to keep warm? Winner goes on. Loser stays till the last cart.' },
        ],
        post: [
          { who: 'yuki', face: 'happy', text: 'Two flashes! The first cart’s turned safely past the pond. Go. I’ll keep this light steady.' },
        ],
      },
      {
        opp: 'gonta',
        rank: 4,
        setting: 'fog',
        pre: [
          { who: 'gonta', face: 'worried', text: 'GONTA SEE GATE LAMP. DRIVER IN LOW CART SEE WALL.' },
          { who: 'poko', face: 'focus', text: 'Then the lamp goes up on that gatepost.' },
          { who: 'gonta', face: 'think', text: 'LONG WAY UP. LONG WAY DOWN FOR LAMP.' },
          { who: 'poko', face: 'smug', text: 'Let me try without it. If I beat you in a bout, will you trust me to make the jump?' },
          { who: 'gonta', face: 'proud', text: 'DEAL. GONTA TEST FROM TURNIP CART. LOWEST TURNIPS IN VALLEY.' },
        ],
        post: [
          { who: 'narrator', setting: 'gateSignal', text: 'Poko raised the lamp above the wall and worked the shutter. Two short flashes lit the turnip cart.' },
          { who: 'gonta', face: 'happy', text: 'GONTA SEE BOTH! GONTA TAKE GATE. YOU WATCH FROM TOWER.' },
        ],
      },
    ],
    ending: {
      bg: 'belfry',
      left: 'poko',
      setting: 'fog',
      lines: [
        { who: 'narrator', text: 'From the belfry Poko spotted a familiar little lantern at the very end of the line.' },
        { who: 'narrator', text: 'Past Bao’s light. Two flashes from Sumi. A safe turn. Yuki’s steady glow on the pass.' },
        { who: 'narrator', bg: 'gate', setting: 'homeSignal', text: 'Gonta flashed twice. The driver turned for home. His little lamp blinked twice in reply.' },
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
        { who: 'emperor', face: 'think', text: 'Just once I’d like to finish a cup of tea before somebody proposes a toast to my health.' },
        { who: 'narrator', text: 'Megadome left the speeches on the throne and slipped out for tea. His tiny crown went with him.' },
      ],
    },
    chapters: [
      {
        opp: 'gonta',
        rank: 0,
        pre: [
          { who: 'gonta', face: 'proud', text: 'HIS IMPERIAL MAJES—' },
          { who: 'emperor', face: 'worried', text: 'Shh! I only want a cup of tea. You’ll have the whole palace following me.' },
          { who: 'gonta', face: 'focus', text: 'GATE RULE. ANNOUNCE EMPEROR. ALL NINETEEN TITLES.' },
          { who: 'emperor', face: 'smug', text: 'Did I specify “aloud”? One quiet bout, Gonta. If I win, announce me to yourself.' },
          { who: 'gonta', face: 'think', text: 'GONTA ACCEPT. ALREADY THINKING THIRD TITLE.' },
        ],
        post: [
          { who: 'narrator', text: 'Gonta mouthed the last title, swallowed it with an impressive gulp and opened the gate. Nobody came running.' },
        ],
      },
      {
        opp: 'nori',
        rank: 1,
        pre: [
          { who: 'emperor', face: 'proud', text: 'Hatter, I wish to pass for an ordinary customer. What would you change?' },
          { who: 'nori', face: 'smug', text: 'That royal bounce. My customers dodge the bill. You wait for the bill to bow.' },
          { who: 'emperor', face: 'think', text: 'I see. How much for a lesson in dodging?' },
          { who: 'nori', face: 'wink', text: 'Let’s try a bout. Beat me and you’ve dodged your first bill.' },
        ],
        post: [
          { who: 'narrator', text: 'A customer squeezed past the crown without a bow. “Excuse me, you’re blocking the mirror.” Megadome beamed.' },
        ],
      },
      {
        opp: 'momo',
        rank: 3,
        pre: [
          { who: 'momo', face: 'happy', text: 'Who’s next for a bridge bout? Oh! I usually let the Emperor go first. Shall I let you skip the queue too?' },
          { who: 'emperor', face: 'smug', text: 'What a bore he sounds. I shall wait my turn.' },
          { who: 'momo', face: 'wink', text: 'He likes me to go easy on him, too.' },
          { who: 'emperor', face: 'blush', text: 'He most certainly does n— I mean, your fastest dash, please.' },
        ],
        post: [
          { who: 'momo', face: 'happy', text: 'Fair and square. You’re out of puff, but you’re grinning. Tea stall’s on the left.' },
        ],
      },
      {
        opp: 'bao',
        rank: 4,
        pre: [
          { who: 'emperor', face: 'happy', text: 'I’ll have what that fellow’s having, please.' },
          { who: 'bao', face: 'happy', text: 'One cushion, one cup, one coin. Same for everyone. Beat me in a bout and the refill’s on me.' },
          { who: 'emperor', face: 'proud', text: 'Finally. A rule somebody else wrote. Here’s my coin.' },
        ],
        post: [],
      },
    ],
    ending: {
      bg: 'market',
      left: 'emperor',
      right: 'bao',
      lines: [
        { who: 'bao', face: 'wink', text: 'You’ve earned your refill, Your Majesty. Careful, the steam’s fogging up your crown.' },
        { who: 'emperor', face: 'shock', text: 'You knew? Well, the guard and the hatter, of course. But surely the courier…' },
        { who: 'momo', face: 'smug', text: 'I can read an address at full speed, sir. I think I can spot a crown.' },
        { who: 'emperor', face: 'think', text: 'You knew it was me and you still went that fast?' },
        { who: 'momo', face: 'happy', text: 'You asked me to. I’ve been waiting YEARS for you to ask. Same time next week?' },
        { who: 'emperor', face: 'happy', text: 'Gladly. I’ll leave the parade at home.' },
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
        { who: 'kenji', face: 'worried', text: 'Gran, I washed the dojo blanket and the wind blew it apart! Pink square over the roof, blue… I’m sorry.' },
        { who: 'granny', face: 'think', text: 'My fault, love. See that crooked seam? I sewed it before my first Blanket Bout. My teeth were chattering.' },
        { who: 'kenji', face: 'shock', text: 'YOU fought for the winter prize? I thought you just made it!' },
        { who: 'granny', face: 'smug', text: 'Won it, too. Go after the blue square. I’ll find the others. Time for another Blanket Bout.' },
      ],
    },
    chapters: [
      {
        opp: 'nori', rank: 0,
        pre: [
          { who: 'nori', face: 'proud', text: 'That pink square on my hat rack? It blew in ten minutes ago. I’ve already had two offers.' },
          { who: 'granny', face: 'focus', text: 'That’s a piece of the old prize blanket. Feel those four knots along the edge?' },
          { who: 'nori', face: 'think', text: 'I was about to untie those.' },
          { who: 'granny', face: 'happy', text: 'Your mum tied one every time she knocked me flat.' },
          { who: 'nori', face: 'smug', text: 'Mum did that? To YOU? Think I could make it five?' },
          { who: 'granny', face: 'wink', text: 'Be my guest. Mind the ball of yarn, dear. It bounces off the wall.' },
        ],
        post: [
          { who: 'nori', face: 'stun', text: 'Four it is. Here’s your pink square.' },
          { who: 'granny', face: 'happy', text: 'Thank you, dear. Did you see a green one go by?' },
          { who: 'nori', face: 'think', text: 'I did. A very distinguished eyebrow was wearing it.' },
        ],
      },
      {
        opp: 'sensei', rank: 1.5,
        pre: [
          { who: 'sensei', face: 'proud', text: 'I caught your green square. Still in the air, as you see. Surely a valley record.' },
          { who: 'granny', face: 'wink', text: 'Still showing off for me, Fuzz?' },
          { who: 'sensei', face: 'blush', text: 'Is it working?' },
          { who: 'granny', face: 'happy', text: 'A little. One bout for old times’ sake? Loser puts the kettle on.' },
          { who: 'sensei', face: 'smug', text: 'Then I’m rather hoping to lose. I’ve been saving the good jasmine for you.' },
        ],
        post: [
          { who: 'sensei', face: 'happy', text: 'Two cups, then. While it brews, look up at Yuki’s slope. Is that blue square yours too?' },
        ],
      },
      {
        opp: 'yuki', rank: 3,
        pre: [
          { who: 'yuki', face: 'focus', text: 'Kenji left the blue square here to dry. I put it below the beginners’ jump.' },
          { who: 'granny', face: 'think', text: 'I learnt to land on that bit. It was twice as thick when I started.' },
          { who: 'yuki', face: 'worried', text: 'See that little one at the top? He’s afraid he’ll land on his nose.' },
          { who: 'yuki', face: 'smug', text: 'Give me a bout, then show the class how a champion lands.' },
        ],
        post: [
          { who: 'narrator', text: 'After the bout, Granny tried the beginners’ jump. She landed square on her nose.' },
          { who: 'granny', face: 'stun', text: 'See, love? Still got all my teeth.' },
          { who: 'yuki', face: 'happy', text: 'He jumped! Now he wants another go. When you mend it, could we have the whole blanket here?' },
        ],
      },
      {
        opp: 'kenji', rank: 4, stage: 'workroom',
        pre: [
          { who: 'kenji', face: 'happy', text: 'Blue square’s home, Gran! I cleared a shelf in the trophy case. The blanket’ll be safe in there.' },
          { who: 'granny', face: 'think', text: 'What a shame. Think of all the dents Yuki’s little ones could put in it by spring.' },
          { who: 'kenji', face: 'worried', text: 'What if it comes apart again?' },
          { who: 'granny', face: 'focus', text: 'Then you’ll help me sew it up. Blanket Bout rules, Kenji. Winner decides where it goes.' },
          { who: 'kenji', face: 'smug', text: 'You know I’ve been practising that second jump?' },
          { who: 'granny', face: 'proud', text: 'Who do you think taught you the first one?' },
        ],
        post: [],
      },
    ],
    ending: {
      bg: 'workroom', left: 'granny', right: 'kenji',
      lines: [
        { who: 'narrator', text: 'Granny joined the squares with red wool. Kenji shut the empty trophy case.' },
        { who: 'kenji', face: 'focus', text: 'Save me the last stitch, Gran.' },
        { who: 'narrator', text: 'Kenji pulled the last loop through with his teeth.' },
        { who: 'kenji', face: 'worried', text: 'Mine’s crooked too. Shall I pull it out?' },
        { who: 'granny', face: 'happy', text: 'Leave it. In forty winters you can point to it and say you fought me.' },
        { who: 'narrator', bg: 'snow', right: 'yuki', text: 'By morning the blanket was under the jump. One head hit the blue corner. The next bounced off Granny.' },
        { who: 'granny', face: 'wink', text: 'Good landing, love. The blanket’s softer. Try that next.' },
      ],
    },
  };
})();
