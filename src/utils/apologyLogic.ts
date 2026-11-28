/**
 * Pure apology logic, message sequencing, and emotional journey state machines
 * for "A Little Sorry, My Nisha ♡"
 */

export type AngerLevel = 'fuming' | 'grumpy' | 'softening' | 'smiling' | 'melted';

export interface AngerResponse {
  level: number;
  mood: AngerLevel;
  title: string;
  message: string;
  emoji: string;
  monkeyExpression: string;
}

export interface BandarMessageItem {
  id: number;
  text: string;
  subtext: string;
  animationTrigger: 'ear-wiggle' | 'blush' | 'heart-jump' | 'flower-offer' | 'head-tilt';
}

export const BANDAR_MESSAGES: BandarMessageItem[] = [
  {
    id: 1,
    text: "BANDAR reporting for apology duty 🐒",
    subtext: "Ears held tight, head bowed down in maximum repentance!",
    animationTrigger: 'ear-wiggle',
  },
  {
    id: 2,
    text: "This BANDAR misses his favourite girl so much.",
    subtext: "The days feel so incomplete when I don't get to hear your voice.",
    animationTrigger: 'head-tilt',
  },
  {
    id: 3,
    text: "Gussa thoda kam kar do, meri jaan? 🥺",
    subtext: "Look at this face... can you stay angry at this face for too long?",
    animationTrigger: 'blush',
  },
  {
    id: 4,
    text: "Your BANDAR promises to do better.",
    subtext: "No more disappearing into work without telling my princess.",
    animationTrigger: 'heart-jump',
  },
  {
    id: 5,
    text: "Can this little monkey get one tiny smile? ♡",
    subtext: "Just a 1% corner smile is enough to give me hope!",
    animationTrigger: 'flower-offer',
  },
  {
    id: 6,
    text: "कान पकड़ के सॉरी निशा जी... दिल से सॉरी! 🙏🥺",
    subtext: "Both ears firmly held until you say 'chalo maaf kiya'!",
    animationTrigger: 'ear-wiggle',
  },
  {
    id: 7,
    text: "No deadline is more important than your feelings.",
    subtext: "Work will always come and go, but you are irreplaceable to me.",
    animationTrigger: 'heart-jump',
  },
  {
    id: 8,
    text: "Special 'Sorry Hug' coupon activated 🎟️",
    subtext: "Redeemable anytime for infinite cuddles & your favourite ice cream.",
    animationTrigger: 'flower-offer',
  },
];

export function getNextBandarMessage(currentIndex: number): { message: BandarMessageItem; nextIndex: number } {
  const nextIdx = (currentIndex + 1) % BANDAR_MESSAGES.length;
  return {
    message: BANDAR_MESSAGES[nextIdx],
    nextIndex: nextIdx,
  };
}

export function getAngerResponse(level: number): AngerResponse {
  const clamped = Math.max(0, Math.min(100, Math.round(level)));

  if (clamped < 25) {
    return {
      level: clamped,
      mood: 'fuming',
      title: "Gussa Level: Extreme Danger Zone! 🔥",
      message: "I know you're super upset with me, Nisha, and you have every right to be. Bandar is holding his ears double tight!",
      emoji: "😤",
      monkeyExpression: "Trembling with remorse & holding ears extra tight",
    };
  } else if (clamped < 50) {
    return {
      level: clamped,
      mood: 'grumpy',
      title: "Gussa Level: Still Grumpy but Listening... 🌧️",
      message: "Still pouty, and I don't blame you. I'm quietly sitting here waiting to listen to everything you want to say.",
      emoji: "😒",
      monkeyExpression: "Sheepish look with puppy eyes",
    };
  } else if (clamped < 75) {
    return {
      level: clamped,
      mood: 'softening',
      title: "Gussa Level: Softening Up A Little ⛅",
      message: "A little crack in the wall! Did I see a tiny corner of your lip twitch into a smile just now?",
      emoji: "🥺",
      monkeyExpression: "Peeking playfully from behind hands",
    };
  } else if (clamped < 95) {
    return {
      level: clamped,
      mood: 'smiling',
      title: "Gussa Level: Almost Forgiven! 🌸",
      message: "There's that gorgeous smile that makes my entire day worth living. Bandar is feeling so relieved!",
      emoji: "😊",
      monkeyExpression: "Waving happily with a blooming rose",
    };
  } else {
    return {
      level: clamped,
      mood: 'melted',
      title: "Gussa Level: 100% Melted Heart ♡",
      message: "You have the kindest, most generous heart in the world. Thank you for loving your clumsy Bandar, my Nisha!",
      emoji: "🥰",
      monkeyExpression: "Doing a joyous victory flip with heart sparkles",
    };
  }
}

export type ResponseChoice = 'forgiven' | 'still_angry' | 'make_it_up';

export interface ResponseFeedback {
  choice: ResponseChoice;
  badge: string;
  headline: string;
  body: string;
  celebrationType: 'confetti' | 'hearts' | 'flowers';
  actionPrompt: string;
}

export function getResponseFeedback(choice: ResponseChoice): ResponseFeedback {
  switch (choice) {
    case 'forgiven':
      return {
        choice,
        badge: "Deep Breath of Relief ♡",
        headline: "Your love has made this BANDAR's day!",
        body: "Thank you for being so understanding, my sweetest Nisha. You don't know how heavy my chest felt knowing I made you feel unheard. I promise to cherish you and this chance with everything I have.",
        celebrationType: 'confetti',
        actionPrompt: "Bandar is sending 10,000 flying kisses your way right now!",
      };
    case 'still_angry':
      return {
        choice,
        badge: "Sincere Patience 🕊️",
        headline: "I completely understand, my love.",
        body: "Please take all the time you need. Your feelings matter to me, and you never have to pretend you're fine when you're hurt. This Bandar will be right here, holding ears and waiting until your heart feels warm again.",
        celebrationType: 'hearts',
        actionPrompt: "No rush, no pressure. Your feelings are always valid.",
      };
    case 'make_it_up':
      return {
        choice,
        badge: "Apology Mission Accepted 🏃‍♂️💐",
        headline: "Bandar is on mission make-it-up!",
        body: "Order received, my princess! Name the date, the place, your favourite dessert, and every single story you wanted to tell me. I am 100% yours and taking full responsibility to pamper you properly.",
        celebrationType: 'flowers',
        actionPrompt: "Ready with chocolates, snacks, and endless hugs on call!",
      };
  }
}

export interface PromiseItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullCommitment: string;
  iconName: 'clock' | 'message' | 'ear' | 'heart';
}

export const PROMISES: PromiseItem[] = [
  {
    id: 'promise-time',
    number: '01',
    title: 'Make time for you',
    shortDesc: "Even on busy days, I'll make time for us.",
    fullCommitment: "No matter how packed my calendar gets, you are my priority. I will carve out dedicated, uninterrupted time every single day just to check on you, hear how you're feeling, and be present with you.",
    iconName: 'clock',
  },
  {
    id: 'promise-communicate',
    number: '02',
    title: 'Communicate better',
    shortDesc: "I'll let you know when work gets hectic instead of disappearing.",
    fullCommitment: "Silence breeds doubt, and you never deserve to wonder where I am. If a crazy day is ahead, I will drop you a note beforehand so you always feel secure and kept in the loop.",
    iconName: 'message',
  },
  {
    id: 'promise-listen',
    number: '03',
    title: 'Listen to your little stories',
    shortDesc: "Because even the smallest things about your day matter to me.",
    fullCommitment: "What made you laugh, what annoyed you, what song you had on loop, or what you ate for lunch. Every tiny detail of your day is precious to me, and I want to hear it all.",
    iconName: 'ear',
  },
  {
    id: 'promise-actions',
    number: '04',
    title: 'Show you that you are loved',
    shortDesc: "Not only through words, but through my actions.",
    fullCommitment: "Apologies without change are empty. I want to prove my love by showing up consistently, respecting your time, planning sweet surprises, and treating you like the queen you are.",
    iconName: 'heart',
  },
];

export function togglePromiseSeal(sealedIds: string[], id: string): string[] {
  if (sealedIds.includes(id)) {
    return sealedIds.filter((item) => item !== id);
  }
  return [...sealedIds, id];
}

export function areAllPromisesSealed(sealedIds: string[]): boolean {
  return PROMISES.every((p) => sealedIds.includes(p.id));
}

export function formatShareableNote(choice: ResponseChoice, customNote?: string): string {
  const choiceText =
    choice === 'forgiven'
      ? "I forgive you, my silly Bandar ♡"
      : choice === 'still_angry'
      ? "Still a little angry 😤 but I saw your apology"
      : "Come make it up to me right now 🥺";

  let message = `Hey Bandar 🐒,\n\nI just went through the little website you made for me.\n\nMy response: ${choiceText}\n`;
  if (customNote && customNote.trim().length > 0) {
    message += `\nPersonal note from Nisha:\n"${customNote.trim()}"\n`;
  }
  message += `\n— Sent from "A Little Sorry, My Nisha ♡"`;
  return message;
}
