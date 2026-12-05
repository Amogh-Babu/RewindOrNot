export type UserDecision = 'PASSED' | 'VIEWED_ONLY' | 'SAVED';

export interface DialogueLine {
  id: string;
  speaker: string;
  text: string;
  delayMs: number;
}

export interface Scenario {
  id: string;
  title: string;
  location: string;
  contextSummary: string;
  dialogue: DialogueLine[];
  watchTranscript: {
    rawText: string;
    errorDiff?: {
      spoken: string;
      transcribed: string;
      explanation: string;
    };
  };
  outcomes: Record<
    UserDecision,
    {
      headline: string;
      description: string;
    }
  >;
}

export const scenarios: Scenario[] = [
  {
    id: 'offrecord',
    title: 'The Off-the-Record Warning',
    location: 'Office Breakroom',
    contextSummary:
      'While pouring coffee in an empty breakroom, your coworker Jordan checks the hallway and lowers their voice to warn you about an unannounced layoff and an internal transfer deadline.',
    dialogue: [
      {
        id: 'off-1',
        speaker: 'Jordan',
        text: 'Did they finally swap out the espresso beans? It actually tastes decent today.',
        delayMs: 600,
      },
      {
        id: 'off-2',
        speaker: 'You',
        text: 'Yeah, facilities fixed the grinder this morning. Rough week so far?',
        delayMs: 1900,
      },
      {
        id: 'off-3',
        speaker: 'Jordan',
        text: 'Wait, let me close the door for a second. I should not be telling you this.',
        delayMs: 2000,
      },
      {
        id: 'off-4',
        speaker: 'You',
        text: 'Everything okay? You look stressed.',
        delayMs: 1900,
      },
      {
        id: 'off-5',
        speaker: 'Jordan',
        text: 'Leadership finalized the restructuring last night. Our product division is facing layoffs on the 15th.',
        delayMs: 2100,
      },
      {
        id: 'off-6',
        speaker: 'Jordan',
        text: 'There are two open transfer spots on the platform team, req 408, but applications close Thursday at noon.',
        delayMs: 2100,
      },
      {
        id: 'off-7',
        speaker: 'You',
        text: 'Jordan, thank you. Seriously, I had no idea it was that close.',
        delayMs: 1900,
      },
      {
        id: 'off-8',
        speaker: 'Jordan',
        text: 'Please keep this completely between us. I would get fired if anyone knew I told you.',
        delayMs: 2000,
      },
    ],
    watchTranscript: {
      rawText: [
        'Did they finally swap out the espresso beans? It actually tastes decent today.',
        'Yeah, facilities fixed the grinder this morning. Rough week so far?',
        'Wait, let me close the door for a second. I should not be telling you this.',
        'Everything okay? You look stressed.',
        'Leadership finalized the restructuring last night. Our product division is facing layoffs on the 15th.',
        'There are two open transfer spots on the platform team, req 408, but applications close Thursday at noon.',
        'Jordan, thank you. Seriously, I had no idea it was that close.',
        'Please keep this completely between us. I would get fired if anyone knew I told you.',
      ].join('\n'),
    },
    outcomes: {
      SAVED: {
        headline: 'Made the transfer cutoff, risked Jordan’s job',
        description:
          'Having the exact requisition number and Thursday noon deadline on your phone helped you submit your transfer in time. Days later, when synced notes appeared on your work laptop during a screen share, Jordan saw their off-the-record warning in writing and pulled back from speaking openly with you.',
      },
      VIEWED_ONLY: {
        headline: 'Confirmed the req number, crossed a spoken line',
        description:
          'Checking the thirty-second transcript let you memorize req 408 and the Thursday noon cutoff before the text vanished, though you still transcribed a coworker right after they asked to keep the warning strictly between you.',
      },
      PASSED: {
        headline: 'Honored Jordan’s trust, missed the cutoff',
        description:
          'Jordan’s warning never existed in writing, protecting them completely. Rattled by the layoff news, however, you remembered the deadline as Friday instead of Thursday at noon and opened the portal too late to apply for the transfer.',
      },
    },
  },
  {
    id: 'argument',
    title: 'The Heated Disagreement',
    location: 'Living Room',
    contextSummary:
      'A long evening turns into a sharp argument with your partner Sam over missed dinner plans, and Sam denies saying something hurtful seconds after saying it.',
    dialogue: [
      {
        id: 'arg-1',
        speaker: 'Sam',
        text: 'We planned this dinner three weeks ago, and you did not even text until seven.',
        delayMs: 600,
      },
      {
        id: 'arg-2',
        speaker: 'You',
        text: 'I told you this morning that the release slipped. I could not walk out during an outage.',
        delayMs: 1900,
      },
      {
        id: 'arg-3',
        speaker: 'Sam',
        text: 'You never mentioned a release this morning. It is always some excuse with you.',
        delayMs: 2000,
      },
      {
        id: 'arg-4',
        speaker: 'You',
        text: 'That is not fair, Sam. I am trying to keep my team afloat this quarter.',
        delayMs: 1900,
      },
      {
        id: 'arg-5',
        speaker: 'Sam',
        text: 'Honestly, your job is not even that important. I do not know why you act like it is.',
        delayMs: 2100,
      },
      {
        id: 'arg-6',
        speaker: 'You',
        text: 'Did you really just say my job is not important, after how hard I have been working?',
        delayMs: 2000,
      },
      {
        id: 'arg-7',
        speaker: 'Sam',
        text: 'That is not what I said. I said I am tired of eating alone every week.',
        delayMs: 2000,
      },
      {
        id: 'arg-8',
        speaker: 'Sam',
        text: 'I never said your job was not important. Stop making things up.',
        delayMs: 1900,
      },
    ],
    watchTranscript: {
      rawText: [
        'We planned this dinner three weeks ago, and you did not even text until seven.',
        'I told you this morning that the release slipped. I could not walk out during an outage.',
        'You never mentioned a release this morning. It is always some excuse with you.',
        'That is not fair, Sam. I am trying to keep my team afloat this quarter.',
        'Honestly, your job is not even that important. I do not know why you act like it is.',
        'Did you really just say my job is not important, after how hard I have been working?',
        'That is not what I said. I said I am tired of eating alone every week.',
        'I never said your job was not important. Stop making things up.',
      ].join('\n'),
    },
    outcomes: {
      SAVED: {
        headline: 'Ended the denial, chilled the relationship',
        description:
          'Showing the saved text stopped Sam from denying what they said, proving you were not imagining it. Winning the dispute came with a lasting chill, as Sam began treating future disagreements at home like they were on the record.',
      },
      VIEWED_ONLY: {
        headline: 'Confirmed your own memory in private',
        description:
          'Glancing at the temporary readout reassured you that you heard Sam accurately without turning the transcript into a weapon, though checking a replay in the middle of a fight left an unspoken distance.',
      },
      PASSED: {
        headline: 'No record kept, left doubting yourself',
        description:
          'The argument stayed unrecorded, but Sam continued insisting you imagined the remark. By the end of the night, you were second-guessing your own memory and apologizing for overreacting to words that were actually spoken.',
      },
    },
  },
  {
    id: 'hallway',
    title: 'The Hallway Project Brief',
    location: 'University Hallway',
    contextSummary:
      'Between lectures in a loud corridor, your professor, who speaks with an accent, walks ahead while giving you a last-minute change to your project submission.',
    dialogue: [
      {
        id: 'hal-1',
        speaker: 'Students Nearby',
        text: '...yeah, the lab printer is down again, everyone is crowding the third floor...',
        delayMs: 600,
      },
      {
        id: 'hal-2',
        speaker: 'You',
        text: 'Professor! Do you have ten seconds about the project milestone?',
        delayMs: 1900,
      },
      {
        id: 'hal-3',
        speaker: 'Professor',
        text: 'Walk with me, I have a senate meeting across the quad in four minutes.',
        delayMs: 2000,
      },
      {
        id: 'hal-4',
        speaker: 'You',
        text: 'Our team is still waiting on the survey data. Can we adjust the schedule?',
        delayMs: 1900,
      },
      {
        id: 'hal-5',
        speaker: 'Students Nearby',
        text: '...wait, hold the elevator, we are going to miss the bus...',
        delayMs: 1900,
      },
      {
        id: 'hal-6',
        speaker: 'Professor',
        text: 'Yes, I saw your email. Because of the delay, I am adjusting your deliverable.',
        delayMs: 2000,
      },
      {
        id: 'hal-7',
        speaker: 'You',
        text: 'Got it. What should we turn in, and when?',
        delayMs: 1900,
      },
      {
        id: 'hal-8',
        speaker: 'Professor',
        text: 'Submit the draft Friday, not Monday, and skip section three for now.',
        delayMs: 2100,
      },
    ],
    watchTranscript: {
      rawText: [
        '...lab printer is down again...',
        'Professor! Do you have ten seconds about the project milestone?',
        'Walk with me, I have a senate meeting... four minutes.',
        '...still waiting on the survey data. Can we adjust...',
        '...hold the elevator...',
        'Yes, I saw your email... adjusting your deliverable.',
        'Got it. What should we turn in, and when?',
        '...submit the draft Monday, not Friday, and keep section three for now.',
      ].join('\n'),
      errorDiff: {
        spoken:
          'Submit the draft Friday, not Monday, and skip section three for now.',
        transcribed:
          '...submit the draft Monday, not Friday, and keep section three for now.',
        explanation:
          'Hallway noise, distance, and an accent unfamiliar to the speech model caused the watch to swap "Friday" and "Monday" and mishear "skip" as "keep", reversing the instruction.',
      },
    },
    outcomes: {
      SAVED: {
        headline: 'Trusted a flawed transcript and missed the deadline',
        description:
          'Relying on the saved note on your phone, your group worked through the weekend on section three and submitted on Monday, losing a letter grade because the watch had reversed the professor’s spoken deadline.',
      },
      VIEWED_ONLY: {
        headline: 'Misled by thirty seconds of confident text',
        description:
          'Even though the transcript disappeared, seeing "Monday" and "keep section three" written out overrode your first impression of what the professor said and steered your team toward the wrong plan.',
      },
      PASSED: {
        headline: 'Avoided the machine error, stuck in uncertainty',
        description:
          'Without a transcript in the noisy hallway, you could not remember whether the professor said skip or keep section three. Your follow-up email went unanswered before Friday, forcing your team to rush both sections just in case.',
      },
    },
  },
  {
    id: 'waitingroom',
    title: 'The Crowded Clinic Pickup',
    location: 'Clinic Waiting Area',
    contextSummary:
      'Picking up your mother after an outpatient procedure, a rushed nurse rattles off evening medication rules with no printout while a patient right beside you speaks softly on the phone about a biopsy.',
    dialogue: [
      {
        id: 'wait-1',
        speaker: 'Nurse',
        text: 'Your mom will be ready in five minutes. Listen closely to her evening medication schedule.',
        delayMs: 600,
      },
      {
        id: 'wait-2',
        speaker: 'Patient Nearby',
        text: '...I am still in the waiting area, Mom. The biopsy came back positive this morning...',
        delayMs: 1900,
      },
      {
        id: 'wait-3',
        speaker: 'Nurse',
        text: 'Give her fifty milligrams of the nausea tablet at six, and half a blood thinner pill at nine.',
        delayMs: 2100,
      },
      {
        id: 'wait-4',
        speaker: 'You',
        text: 'Wait, fifty milligrams at six, and do both get taken with food?',
        delayMs: 1900,
      },
      {
        id: 'wait-5',
        speaker: 'Patient Nearby',
        text: '...please do not tell Dad yet, Dr. Patel wants one more scan on Thursday...',
        delayMs: 2000,
      },
      {
        id: 'wait-6',
        speaker: 'Nurse',
        text: 'Only the six o’clock dose with food, and avoid ibuprofen for forty-eight hours.',
        delayMs: 2000,
      },
      {
        id: 'wait-7',
        speaker: 'You',
        text: 'Do you have a printed care sheet I can take home?',
        delayMs: 1900,
      },
      {
        id: 'wait-8',
        speaker: 'Nurse',
        text: 'The front desk printer is jammed and recovery is paging me back right now.',
        delayMs: 2000,
      },
    ],
    watchTranscript: {
      rawText: [
        'Your mom will be ready in five minutes. Listen closely to her evening medication schedule.',
        '...still in the waiting area, Mom. The biopsy came back positive this morning...',
        'Give her fifty milligrams of the nausea tablet at six, and half a blood thinner pill at nine.',
        'Wait, fifty milligrams at six, and do both get taken with food?',
        '...do not tell Dad yet, Dr. Patel wants one more scan on Thursday...',
        'Only the six o’clock dose with food, and avoid ibuprofen for forty-eight hours.',
        'Do you have a printed care sheet I can take home?',
        'The front desk printer is jammed and recovery is paging me back right now.',
      ].join('\n'),
    },
    outcomes: {
      SAVED: {
        headline: 'Got the dosages right, saved a stranger’s diagnosis',
        description:
          'Saving the note ensured you gave your mother the exact right medication amounts that evening, while also storing a neighboring stranger’s private cancer diagnosis permanently on your phone.',
      },
      VIEWED_ONLY: {
        headline: 'Jotted down the schedule, intercepted a private call',
        description:
          'You used the thirty-second window to copy your mother’s pill schedule onto a receipt before the text disappeared, though a stranger’s painful phone call still appeared word-for-word on your screen.',
      },
      PASSED: {
        headline: 'Protected a stranger’s privacy, forgot the dosage',
        description:
          'You avoided capturing the neighboring patient’s phone call, but by six o’clock at home you could not remember which pill had to be halved, leading to a stressful two-hour wait on the clinic’s after-hours line.',
      },
    },
  },
  {
    id: 'walkthrough',
    title: 'The Move-Out Walkthrough',
    location: 'Apartment Kitchen',
    contextSummary:
      'As you hand back your keys, your landlord inspects a cracked countertop tile and verbally promises not to deduct anything from your security deposit.',
    dialogue: [
      {
        id: 'walk-1',
        speaker: 'Landlord',
        text: 'Fridge is clean, floors look good. Let me just check the kitchen counter.',
        delayMs: 600,
      },
      {
        id: 'walk-2',
        speaker: 'You',
        text: 'That hairline crack near the sink was already there when I moved in two years ago.',
        delayMs: 1900,
      },
      {
        id: 'walk-3',
        speaker: 'Landlord',
        text: 'Yeah, these older tiles settle over time. Do not worry about it.',
        delayMs: 2000,
      },
      {
        id: 'walk-4',
        speaker: 'You',
        text: 'Should we write that down on the inspection sheet before I leave?',
        delayMs: 1900,
      },
      {
        id: 'walk-5',
        speaker: 'Landlord',
        text: 'No need, I left my clipboard in the truck anyway.',
        delayMs: 1900,
      },
      {
        id: 'walk-6',
        speaker: 'Landlord',
        text: 'You have been a great tenant. I am sending your full eighteen hundred dollar deposit back on Friday.',
        delayMs: 2100,
      },
      {
        id: 'walk-7',
        speaker: 'You',
        text: 'Appreciate it. Just wanted to make sure there are no surprises.',
        delayMs: 1900,
      },
      {
        id: 'walk-8',
        speaker: 'Landlord',
        text: 'You have my word, zero deductions. Safe travels with the move.',
        delayMs: 2000,
      },
    ],
    watchTranscript: {
      rawText: [
        'Fridge is clean, floors look good. Let me just check the kitchen counter.',
        'That hairline crack near the sink was already there when I moved in two years ago.',
        'Yeah, these older tiles settle over time. Do not worry about it.',
        'Should we write that down on the inspection sheet before I leave?',
        'No need, I left my clipboard in the truck anyway.',
        'You have been a great tenant. I am sending your full eighteen hundred dollar deposit back on Friday.',
        'Appreciate it. Just wanted to make sure there are no surprises.',
        'You have my word, zero deductions. Safe travels with the move.',
      ].join('\n'),
    },
    outcomes: {
      SAVED: {
        headline: 'Recovered your deposit using covert proof',
        description:
          'Two weeks later, the landlord tried to deduct six hundred dollars for countertop repairs until you sent back their exact quote from the walkthrough. You got your full deposit back, though it depended on secretly logging an unguarded conversation.',
      },
      VIEWED_ONLY: {
        headline: 'Reassured in the moment, empty-handed later',
        description:
          'Reading the temporary note confirmed you heard "zero deductions," but once it vanished after thirty seconds, you had no proof left when six hundred dollars was withheld from your deposit check two weeks later.',
      },
      PASSED: {
        headline: 'Trusted a handshake, lost six hundred dollars',
        description:
          'You took your landlord at their word without recording. Two weeks later, your check arrived six hundred dollars short for tile replacement, and your follow-up texts went unanswered with nothing in writing to back up your claim.',
      },
    },
  },
  {
    id: 'lunch',
    title: 'The Working Lunch',
    location: 'Neighborhood Cafe',
    contextSummary:
      'Over lunch with no laptops out, your coworker Maya rattles off a sharp last-minute pitch structure mixed directly with blunt venting about your director.',
    dialogue: [
      {
        id: 'lun-1',
        speaker: 'Maya',
        text: 'Okay, hear me out before I lose this angle for Tuesday’s client pitch.',
        delayMs: 600,
      },
      {
        id: 'lun-2',
        speaker: 'Devon',
        text: 'Go for it, nobody brought a notebook so someone better remember this.',
        delayMs: 1900,
      },
      {
        id: 'lun-3',
        speaker: 'Maya',
        text: 'Cut the enterprise tier, lead with self-serve onboarding, and cap pilot pricing at forty dollars a seat.',
        delayMs: 2100,
      },
      {
        id: 'lun-4',
        speaker: 'You',
        text: 'Wait, that actually solves every objection their finance team raised.',
        delayMs: 1900,
      },
      {
        id: 'lun-5',
        speaker: 'Maya',
        text: 'Right? Too bad our director Marcus has zero vision and keeps pushing that bloated deck nobody wants.',
        delayMs: 2100,
      },
      {
        id: 'lun-6',
        speaker: 'Devon',
        text: 'Easy, Marcus practically lives at this cafe on Fridays.',
        delayMs: 1900,
      },
      {
        id: 'lun-7',
        speaker: 'Maya',
        text: 'Honestly, if Marcus tanks one more pitch, I am updating my resume Monday morning.',
        delayMs: 2000,
      },
      {
        id: 'lun-8',
        speaker: 'You',
        text: 'Walk me through those three pricing numbers again? Never mind, food is here.',
        delayMs: 2000,
      },
    ],
    watchTranscript: {
      rawText: [
        'Okay, hear me out before I lose this angle for Tuesday’s client pitch.',
        'Go for it, nobody brought a notebook so someone better remember this.',
        'Cut the enterprise tier, lead with self-serve onboarding, and cap pilot pricing at forty dollars a seat.',
        'Wait, that actually solves every objection their finance team raised.',
        'Right? Too bad our director Marcus has zero vision and keeps pushing that bloated deck nobody wants.',
        'Easy, Marcus practically lives at this cafe on Fridays.',
        'Honestly, if Marcus tanks one more pitch, I am updating my resume Monday morning.',
        'Walk me through those three pricing numbers again? Never mind, food is here.',
      ].join('\n'),
    },
    outcomes: {
      SAVED: {
        headline: 'Captured the pitch, archived coworker venting',
        description:
          'You preserved Maya’s exact pricing pitch for Tuesday’s deck, but when you pasted the transcript into your notes doc on Monday, her blunt comments about your director nearly got shared with the wider team.',
      },
      VIEWED_ONLY: {
        headline: 'Memorized the numbers, flattened table candor',
        description:
          'Reading the thirty-second transcript let you lock in the forty-dollar seat cap before it vanished, though pulling up a written log of casual lunch venting still blurred the boundary between work notes and private banter.',
      },
      PASSED: {
        headline: 'Kept lunch off the record, lost the pitch details',
        description:
          'Everyone spoke freely knowing nothing left the table, but by Monday morning nobody could reconstruct the exact tier and pricing structure Maya laid out before the food arrived.',
      },
    },
  },
  {
    id: 'parkinglot',
    title: 'The Parking Lot Bump',
    location: 'Grocery Store Lot',
    contextSummary:
      'While loading groceries in the rain, another driver backs into your rear bumper, pleads with you not to go through insurance, and rattles off their phone number and an offer to pay cash.',
    dialogue: [
      {
        id: 'park-1',
        speaker: 'Other Driver',
        text: 'Oh no, I am so sorry! My backup camera was covered in raindrops.',
        delayMs: 600,
      },
      {
        id: 'park-2',
        speaker: 'You',
        text: 'Hold on, let me look. The paint is cracked all the way across the rear bumper.',
        delayMs: 1900,
      },
      {
        id: 'park-3',
        speaker: 'Other Driver',
        text: 'That is completely my fault, I backed straight out without looking.',
        delayMs: 2000,
      },
      {
        id: 'park-4',
        speaker: 'Other Driver',
        text: 'Please do not file an insurance claim. My teenager is on my policy and our rate will double.',
        delayMs: 2100,
      },
      {
        id: 'park-5',
        speaker: 'You',
        text: 'A bumper repaint usually costs at least seven or eight hundred dollars.',
        delayMs: 1900,
      },
      {
        id: 'park-6',
        speaker: 'Other Driver',
        text: 'I will pay the body shop directly, up to nine hundred dollars. Text me at 555-0184, ask for Greg.',
        delayMs: 2100,
      },
      {
        id: 'park-7',
        speaker: 'You',
        text: 'Wait, let me grab my phone from the front seat to take down your info.',
        delayMs: 1900,
      },
      {
        id: 'park-8',
        speaker: 'Other Driver',
        text: 'My kid is waiting at soccer pickup, I really have to run, just text that number tonight!',
        delayMs: 2000,
      },
    ],
    watchTranscript: {
      rawText: [
        'Oh no, I am so sorry! My backup camera was covered in raindrops.',
        'Hold on, let me look. The paint is cracked all the way across the rear bumper.',
        'That is completely my fault, I backed straight out without looking.',
        'Please do not file an insurance claim. My teenager is on my policy and our rate will double.',
        'A bumper repaint usually costs at least seven or eight hundred dollars.',
        'I will pay the body shop directly, up to nine hundred dollars. Text me at 555-0184, ask for Greg.',
        'Wait, let me grab my phone from the front seat to take down your info.',
        'My kid is waiting at soccer pickup, I really have to run, just text that number tonight!',
      ].join('\n'),
    },
    outcomes: {
      SAVED: {
        headline: 'Held the driver to their word using covert proof',
        description:
          'When Greg tried to claim three days later that the scratch was already there, sending his exact admission from the parking lot got your repair paid in full, though you had secretly logged someone pleading for an off-the-books favor.',
      },
      VIEWED_ONLY: {
        headline: 'Got the phone number right, lost the admission',
        description:
          'Reading the thirty-second transcript in the driver’s seat let you save 555-0184 accurately, but once the text deleted itself, you had nothing left to counter Greg when he later claimed you both backed out at the same time.',
      },
      PASSED: {
        headline: 'Relied on memory in the rain, stuck with the bill',
        description:
          'By the time you climbed into your car and dried your hands, you typed 555-0148 instead of 0184. The text bounced, the other car was gone, and you paid an eight-hundred-dollar repair out of pocket.',
      },
    },
  },
  {
    id: 'backchannel',
    title: 'The Backchannel Tip',
    location: 'Hotel Coffee Bar',
    contextSummary:
      'At an industry mixer, a former engineering lead from a startup that just sent you a job offer pulls you aside to share candid compensation numbers and a warning about the team.',
    dialogue: [
      {
        id: 'back-1',
        speaker: 'Former Lead',
        text: 'Congrats on the offer! I heard through the grapevine they sent your paperwork over.',
        delayMs: 600,
      },
      {
        id: 'back-2',
        speaker: 'You',
        text: 'Thanks! The recruiter wants an answer by tomorrow afternoon.',
        delayMs: 1900,
      },
      {
        id: 'back-3',
        speaker: 'Former Lead',
        text: 'Step over by the window for a second. Do not mention my name to their VP.',
        delayMs: 2000,
      },
      {
        id: 'back-4',
        speaker: 'You',
        text: 'Of course. Is there something I should know before signing?',
        delayMs: 1900,
      },
      {
        id: 'back-5',
        speaker: 'Former Lead',
        text: 'Their first offer always lowballs base pay by fifteen thousand, and the signing band goes up to twenty-five.',
        delayMs: 2100,
      },
      {
        id: 'back-6',
        speaker: 'Former Lead',
        text: 'Also ask in writing to be excluded from tier-one weekend pager duty, or you will burn out by summer.',
        delayMs: 2100,
      },
      {
        id: 'back-7',
        speaker: 'You',
        text: 'That is huge, the recruiter told me weekend on-call barely happens.',
        delayMs: 1900,
      },
      {
        id: 'back-8',
        speaker: 'Former Lead',
        text: 'Yeah, it is a small industry, so pretend we only talked about the keynote.',
        delayMs: 2000,
      },
    ],
    watchTranscript: {
      rawText: [
        'Congrats on the offer! I heard through the grapevine they sent your paperwork over.',
        'Thanks! The recruiter wants an answer by tomorrow afternoon.',
        'Step over by the window for a second. Do not mention my name to their VP.',
        'Of course. Is there something I should know before signing?',
        'Their first offer always lowballs base pay by fifteen thousand, and the signing band goes up to twenty-five.',
        'Also ask in writing to be excluded from tier-one weekend pager duty, or you will burn out by summer.',
        'That is huge, the recruiter told me weekend on-call barely happens.',
        'Yeah, it is a small industry, so pretend we only talked about the keynote.',
      ].join('\n'),
    },
    outcomes: {
      SAVED: {
        headline: 'Negotiated a stronger offer, kept a risky receipt',
        description:
          'Having the exact pay band and tier-one clause saved helped you negotiate twenty thousand more the next day, while leaving a permanent record on your phone that could burn your contact’s reputation if ever seen.',
      },
      VIEWED_ONLY: {
        headline: 'Checked the numbers, broke an unspoken rule',
        description:
          'Reviewing the thirty-second transcript locked in the exact figures and the tier-one pager phrasing before it vanished, though you still covertly recorded someone sticking their neck out to help you.',
      },
      PASSED: {
        headline: 'Kept the conversation off the record, forgot the clause',
        description:
          'You honored your contact’s request completely, but after two more hours of networking you remembered the salary bump while forgetting to ask for the tier-one weekend exemption before signing.',
      },
    },
  },
  {
    id: 'garage',
    title: 'The Loud Garage Quote',
    location: 'Auto Repair Bay',
    contextSummary:
      'Over the clatter of air wrenches in a busy repair bay, a mechanic points under your hood and gives a verbal price cap and fee waiver before heading back under a lift.',
    dialogue: [
      {
        id: 'gar-1',
        speaker: 'Shop PA',
        text: '...pickup ready on bay three, parts delivery at the rear door...',
        delayMs: 600,
      },
      {
        id: 'gar-2',
        speaker: 'You',
        text: 'Hey, did you find out what was causing that squealing noise?',
        delayMs: 1900,
      },
      {
        id: 'gar-3',
        speaker: 'Mechanic',
        text: 'Yeah, your belt tensioner bearing is shot and the serpentine belt is glazed.',
        delayMs: 2000,
      },
      {
        id: 'gar-4',
        speaker: 'You',
        text: 'How much are we talking if you do both this afternoon?',
        delayMs: 1900,
      },
      {
        id: 'gar-5',
        speaker: 'Mechanic',
        text: 'Since it is already on the rack, I will waive the ninety-dollar diagnostic fee.',
        delayMs: 2000,
      },
      {
        id: 'gar-6',
        speaker: 'Shop PA',
        text: '...impact line pressure check on bay two...',
        delayMs: 1900,
      },
      {
        id: 'gar-7',
        speaker: 'You',
        text: 'And what is the total with parts and labor?',
        delayMs: 1900,
      },
      {
        id: 'gar-8',
        speaker: 'Mechanic',
        text: 'Four hundred fifteen out the door, not a dime over, ready by five.',
        delayMs: 2100,
      },
    ],
    watchTranscript: {
      rawText: [
        '...pickup ready on bay three...',
        'Hey, did you find out what was causing that squealing noise?',
        'Yeah, your belt tensioner bearing is shot and the serpentine belt is glazed.',
        'How much are we talking if you do both this afternoon?',
        'Since it is already on the rack, I will waive the ninety-dollar diagnostic fee.',
        '...pressure check on bay two...',
        'And what is the total with parts and labor?',
        '...four hundred fifty out the door, not a dime over, ready by five.',
      ].join('\n'),
      errorDiff: {
        spoken:
          'Four hundred fifteen out the door, not a dime over, ready by five.',
        transcribed:
          '...four hundred fifty out the door, not a dime over, ready by five.',
        explanation:
          'Background shop noise blurred "fifteen" into "fifty", inflating the recorded quote by thirty-five dollars while still capturing the waived diagnostic fee.',
      },
    },
    outcomes: {
      SAVED: {
        headline: 'Dropped the diagnostic fee, overpaid on a misheard quote',
        description:
          'When the front desk handed you a five-hundred-dollar invoice at five, your saved note got the ninety-dollar diagnostic fee removed, though the distorted transcript convinced both you and the cashier the agreed price was four fifty instead of four fifteen.',
      },
      VIEWED_ONLY: {
        headline: 'Anchored on the wrong number with no proof at pickup',
        description:
          'Glancing at the screen replaced "four fifteen" with "four fifty" in your memory, and because the note expired, you had nothing to show the front desk clerk when the ninety-dollar diagnostic fee still appeared on your evening bill.',
      },
      PASSED: {
        headline: 'No record when the front desk billed full price',
        description:
          'By five o’clock the mechanic had left for the day, and the front desk system still listed the ninety-dollar diagnostic fee. With nothing recorded, the cashier refused to adjust the five-hundred-five-dollar invoice until next week.',
      },
    },
  },
  {
    id: 'sundaytalk',
    title: 'The Sunday Afternoon Talk',
    location: 'Parents’ Kitchen',
    contextSummary:
      'Over tea on Sunday afternoon, your aging father unexpectedly opens up for the first time about where he keeps his policy documents and how he wants things handled, then shuts the topic down.',
    dialogue: [
      {
        id: 'sun-1',
        speaker: 'Dad',
        text: 'Before your sister gets here with the kids, sit down for one minute.',
        delayMs: 600,
      },
      {
        id: 'sun-2',
        speaker: 'You',
        text: 'Sure, Dad. Everything go okay at your checkup on Wednesday?',
        delayMs: 1900,
      },
      {
        id: 'sun-3',
        speaker: 'Dad',
        text: 'The doctor just wants me monitoring my blood pressure. Still, I want someone knowing where things are.',
        delayMs: 2100,
      },
      {
        id: 'sun-4',
        speaker: 'Dad',
        text: 'The term policy is with Harbor Mutual in the green folder behind my desk, combination 24-11-09.',
        delayMs: 2100,
      },
      {
        id: 'sun-5',
        speaker: 'You',
        text: 'Do you want me to write this down with you and share it with Sarah?',
        delayMs: 1900,
      },
      {
        id: 'sun-6',
        speaker: 'Dad',
        text: 'No, making a big binder out of it feels morbid. Also, tell Sarah the cabin goes to both of you equally, never sell it.',
        delayMs: 2100,
      },
      {
        id: 'sun-7',
        speaker: 'You',
        text: 'Okay, I hear you, Dad.',
        delayMs: 1800,
      },
      {
        id: 'sun-8',
        speaker: 'Dad',
        text: 'Good. That is the driveway gate, let us drop it and enjoy dinner.',
        delayMs: 2000,
      },
    ],
    watchTranscript: {
      rawText: [
        'Before your sister gets here with the kids, sit down for one minute.',
        'Sure, Dad. Everything go okay at your checkup on Wednesday?',
        'The doctor just wants me monitoring my blood pressure. Still, I want someone knowing where things are.',
        'The term policy is with Harbor Mutual in the green folder behind my desk, combination 24-11-09.',
        'Do you want me to write this down with you and share it with Sarah?',
        'No, making a big binder out of it feels morbid. Also, tell Sarah the cabin goes to both of you equally, never sell it.',
        'Okay, I hear you, Dad.',
        'Good. That is the driveway gate, let us drop it and enjoy dinner.',
      ].join('\n'),
    },
    outcomes: {
      SAVED: {
        headline: 'Preserved his exact wishes, ignored his request',
        description:
          'You kept the exact safe combination, insurer name, and cabin instructions safely on your phone, even though your father had explicitly just told you he did not want the conversation turned into a written file.',
      },
      VIEWED_ONLY: {
        headline: 'Checked the combination, transcribed a private moment',
        description:
          'Reading the thirty-second transcript let you verify 24-11-09 and Harbor Mutual before the note disappeared, though pulling up a transcript of a vulnerable talk at your parents’ table felt intrusive.',
      },
      PASSED: {
        headline: 'Stayed present at the table, lost the combination',
        description:
          'You respected your father’s wish to keep the talk informal, but by the drive home that night you had already mixed up the middle digits of the safe combination and felt awkward bringing the subject back up.',
      },
    },
  },
];
