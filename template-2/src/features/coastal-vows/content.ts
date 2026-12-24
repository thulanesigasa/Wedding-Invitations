import type { CelebrationDate } from '@/lib/calendar';
export const celebration:CelebrationDate={
 uid:'coastal-vows-20271211@wedding-invitations.invalid',
 startUtc:'20271211T133000Z',endUtc:'20271211T200000Z',
 summary:'Nia and Luca wedding',location:'The Tide House - Hermanus',
};
export const schedule=[
 {time:'15:30',title:'Welcome by the water',description:'Arrive for a drink and take your seat overlooking the ocean.'},
 {time:'16:30',title:'Exchange of vows',description:'Join us on the terrace as we say our promises.'},
 {time:'17:15',title:'Coastal cocktails',description:'Raise a glass, enjoy the views and take photographs.'},
 {time:'18:30',title:'Dinner and dancing',description:'Share a meal with us and stay for a night of dancing.'},
];
export const questions=[
 ['Can I bring a guest?','Please refer to your invitation. Only guests included on your invitation can attend.'],
 ['What should I wear?','Coastal semi-formal attire. Comfortable shoes and a warm layer are recommended.'],
 ['Is the venue accessible?','The celebration is planned on a level terrace with accessible facilities. Include any accessibility needs in your RSVP for the hosts.'],
 ['What if the weather changes?','We have a covered celebration space ready, so the day will go ahead whatever the weather.'],
 ['How will I send my RSVP?','Use the form to prepare your response, copy it, and share it directly with your hosts.'],
] as const;
