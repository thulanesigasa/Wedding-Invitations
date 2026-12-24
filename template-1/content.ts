import type { CelebrationDate } from '@/lib/calendar';
export const celebration:CelebrationDate = {
 uid:'garden-letter-20271016@wedding-invitations.invalid',
 startUtc:'20271016T123000Z',endUtc:'20271016T210000Z',
 summary:'Amara and Daniel wedding',location:'The Olive Garden Estate - Cape Town'
};
export const schedule=[
 {time:'14:30',title:'Arrival & welcome',description:'Find your seat and enjoy a welcome drink.'},
 {time:'15:30',title:'The ceremony',description:'Join us in the garden as we exchange our vows.'},
 {time:'16:30',title:'Garden cocktails',description:'Canapés, conversation and photographs.'},
 {time:'18:00',title:'Dinner & dancing',description:'A family-style meal, speeches and the dance floor.'}
];
export const questions=[
 ['Can I bring a guest?','Please refer to your invitation. If your invitation includes a guest, select two attendees in your RSVP.'],
 ['What if it rains?','The wedding will go ahead with a covered celebration area. Bring a layer and enjoy the day with us.'],
 ['When is the RSVP deadline?','Kindly respond by 18 September 2027 to help us finalise arrangements.'],
 ['Can I take photographs?','We would love an unplugged ceremony. Please take as many photographs as you wish afterwards.']
] as const;
